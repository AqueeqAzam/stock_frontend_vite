// api.js
import axios from 'axios';

// ------------------------------
// Environment configuration
// ------------------------------
const IS_DEV = import.meta.env.DEV;
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8001';

// Django URL structure:
// /api/auth/         → Auth endpoints (accounts app)
// /api/predictions/  → Prediction endpoints (stock_predictor app)
// /api/analyze/      → Analysis endpoints

const AUTH_BASE = `${API_BASE_URL}/accounts`;        // Changed from /auth
const PREDICTIONS_BASE = `${API_BASE_URL}/predictions`; // Removed /api/
const ANALYZE_BASE = `${API_BASE_URL}/analysis`;     // Already correct ✅

// ------------------------------
// Helper: safe log only in development
// ------------------------------
const devLog = (...args) => {
  if (IS_DEV) console.log(...args);
};

// ------------------------------
// Create axios instances
// ------------------------------
const PublicAPI = axios.create({
  baseURL: AUTH_BASE,
  timeout: 15000,
});

const AuthAPI = axios.create({
  baseURL: AUTH_BASE,
  timeout: 15000,
});

const PredictionsAPI = axios.create({
  baseURL: PREDICTIONS_BASE,
  timeout: 30000,
});

const AnalysisAPI = axios.create({
  baseURL: ANALYZE_BASE,
  headers: { 'Content-Type': 'application/json' },
  timeout: 30000,
});

// ------------------------------
// Retry logic for idempotent methods (GET, PUT, DELETE)
// ------------------------------
const retryConfig = {
  retries: 2,
  retryDelay: 1000,
  retryMethods: ['get', 'put', 'delete'],
};

const addRetryInterceptor = (api) => {
  api.interceptors.response.use(null, async (error) => {
    const config = error.config;
    if (!config || !config.retry) config.retry = 0;
    const method = (config.method || '').toLowerCase();
    if (
      config.retry < retryConfig.retries &&
      retryConfig.retryMethods.includes(method) &&
      (!error.response || error.response.status >= 500)
    ) {
      config.retry += 1;
      devLog(`Retrying ${config.url} (${config.retry}/${retryConfig.retries})`);
      await new Promise((resolve) => setTimeout(resolve, retryConfig.retryDelay * config.retry));
      return api(config);
    }
    return Promise.reject(error);
  });
};

// ------------------------------
// Token refresh interceptor (for AuthAPI, PredictionsAPI, AnalysisAPI)
// ------------------------------
let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach((prom) => {
    if (error) prom.reject(error);
    else prom.resolve(token);
  });
  failedQueue = [];
};

const addAuthInterceptor = (api) => {
  api.interceptors.response.use(
    (response) => response,
    async (error) => {
      const originalRequest = error.config;
      if (!originalRequest) return Promise.reject(error);

      // Prevent infinite loop if refresh endpoint itself fails
      if (originalRequest.url?.includes('/token/refresh/')) {
        return Promise.reject(error);
      }

      const status = error.response?.status;
      if (status === 401 && !originalRequest._retry) {
        if (isRefreshing) {
          // Queue this request until refresh finishes
          return new Promise((resolve, reject) => {
            failedQueue.push({ resolve, reject });
          })
            .then((token) => {
              originalRequest.headers.Authorization = `Bearer ${token}`;
              return api(originalRequest);
            })
            .catch((err) => Promise.reject(err));
        }

        originalRequest._retry = true;
        isRefreshing = true;

        const refreshToken = localStorage.getItem('refresh_token');
        if (!refreshToken) {
          // No refresh token, force logout
          isRefreshing = false;
          logoutUser();
          return Promise.reject(error);
        }

        try {
          // Use SimpleJWT token refresh endpoint
          const refreshResponse = await axios.post(`${AUTH_BASE}/token/refresh/`, {
            refresh: refreshToken
          });
          
          const newAccessToken = refreshResponse.data.access;
          localStorage.setItem('access_token', newAccessToken);
          // Update default Authorization header for future requests
          api.defaults.headers.common['Authorization'] = `Bearer ${newAccessToken}`;
          processQueue(null, newAccessToken);
          originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
          return api(originalRequest);
        } catch (refreshError) {
          processQueue(refreshError, null);
          logoutUser(); // clear tokens and redirect to login
          return Promise.reject(refreshError);
        } finally {
          isRefreshing = false;
        }
      }
      return Promise.reject(error);
    }
  );
};

// ------------------------------
// Token injection request interceptor
// ------------------------------
const addTokenInterceptor = (api) => {
  api.interceptors.request.use((config) => {
    const token = localStorage.getItem('access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    // Optional: add CSRF token if your Django backend requires it for session auth
    const csrfToken = document.cookie.split('; ').find(row => row.startsWith('csrftoken='))?.split('=')[1];
    if (csrfToken) {
      config.headers['X-CSRFToken'] = csrfToken;
    }
    devLog(`Request: ${config.method.toUpperCase()} ${config.url}`);
    return config;
  }, (error) => Promise.reject(error));
};

// ------------------------------
// Global error handler (dispatch to toast/notification system)
// ------------------------------
const addGlobalErrorHandler = (api) => {
  api.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response) {
        const msg = error.response.data?.error || error.response.data?.detail || error.message;
        devLog(`API Error ${error.response.status}: ${msg}`);
      }
      // Dispatch a global event that your UI can listen to (e.g., show toast)
      const errorEvent = new CustomEvent('api-error', { detail: error });
      window.dispatchEvent(errorEvent);
      return Promise.reject(error);
    }
  );
};

// ------------------------------
// Logout helper
// ------------------------------
const logoutUser = () => {
  localStorage.removeItem('access_token');
  localStorage.removeItem('refresh_token');
  // Optionally redirect to login
  if (typeof window !== 'undefined') {
    window.location.href = '/login';
  }
};

// ------------------------------
// Apply all interceptors
// ------------------------------
[AuthAPI, PredictionsAPI, AnalysisAPI].forEach(api => {
  addTokenInterceptor(api);
  addAuthInterceptor(api);
  addRetryInterceptor(api);
  addGlobalErrorHandler(api);
});

// Also add global error handler to PublicAPI
addGlobalErrorHandler(PublicAPI);

// ====================== EXPORTED API FUNCTIONS ======================

// ------------------------------
// AUTH ENDPOINTS
// ------------------------------


// Auth endpoints - These all match your Django URLs ✅
export const register = (data) => PublicAPI.post('/register/', data);
export const login = (data) => PublicAPI.post('/login/', data);
export const logout = () => AuthAPI.post('/logout/');
export const logoutAll = () => AuthAPI.post('/logout-all/');  // ⚠️ Make sure Django has this!

// Token refresh
export const refreshToken = () => {
  const refresh = localStorage.getItem('refresh_token');
  if (!refresh) return Promise.reject(new Error('No refresh token'));
  return PublicAPI.post('/token/refresh/', { refresh });  // ✅ Now matches Django
};

// Email verification
export const verifyEmail = (token) => PublicAPI.post('/verify-email/', { token });
export const resendVerification = () => AuthAPI.post('/resend-verification/');

// Password management
export const changePassword = (data) => AuthAPI.post('/change-password/', data);
export const forgotPassword = (email) => PublicAPI.post('/forgot-password/', { email });
export const resetPassword = (data) => PublicAPI.post('/reset-password/', data);

// Profile endpoints
export const getDashboard = () => AuthAPI.get('/dashboard/');
export const getProfile = () => AuthAPI.get('/profile/');
export const updateProfile = (data) => AuthAPI.put('/profile/', data);
export const deleteAccount = (data) => AuthAPI.post('/delete-account/', data);

// Activity
export const getUserActivity = (params) => AuthAPI.get('/activity/', { params });

// Watchlist
export const getWatchlist = () => AuthAPI.get('/watchlist/');
export const addToWatchlist = (data) => AuthAPI.post('/watchlist/', data);
export const getWatchlistItem = (id) => AuthAPI.get(`/watchlist/${id}/`);
export const updateWatchlistItem = (id, data) => AuthAPI.put(`/watchlist/${id}/`, data);
export const removeFromWatchlist = (id) => AuthAPI.delete(`/watchlist/${id}/`);


// ------------------------------
// PREDICTION ENDPOINTS (stock_predictor)
// ------------------------------
export const submitTradeInput = (data) => PredictionsAPI.post('/trade-input/', data);
export const getTradeInputs = (params) => PredictionsAPI.get('/trade-inputs/', { params });
export const getPredictions = (params) => PredictionsAPI.get('/predictions/', { params });
export const getPredictionDetail = (id) => PredictionsAPI.get(`/predictions/${id}/`);

// ------------------------------
// TRADE ENDPOINTS
// ------------------------------
export const openTrade = (data) => PredictionsAPI.post('/trades/', data);
export const getTrades = (params) => PredictionsAPI.get('/trades/list/', { params });
export const getTradeDetail = (id) => PredictionsAPI.get(`/trades/${id}/`);
export const closeTrade = (id, data) => PredictionsAPI.post(`/trades/${id}/close/`, data);

// ------------------------------
// ANONYMOUS PREDICTION
// ------------------------------
export const anonymousPrediction = (data) => PredictionsAPI.post('/anonymous/predict/', data);

// ------------------------------
// SUBSCRIPTION & PAYMENT ENDPOINTS
// ------------------------------
export const getSubscriptionInfo = () => PredictionsAPI.get('/subscription-info/');
export const purchaseSubscription = (data) => PredictionsAPI.post('/subscription-purchase/', data);
export const verifyPayment = (data) => PredictionsAPI.post('/payment-verification/', data);

// ------------------------------
// ANALYSIS ENDPOINTS
// ------------------------------
export const analyzeBasic = (data) => AnalysisAPI.post('/basic/', data);
export const analyzeIntermediate = (data) => AnalysisAPI.post('/intermediate/', data);
export const analyzeAdvanced = (data) => AnalysisAPI.post('/advanced/', data);

// ------------------------------
// STOCK ANALYTICS (future)
// ------------------------------
// api.js - Use dedicated news API instance without auth
const NewsAPI = axios.create({
  baseURL: `${API_BASE_URL}/analysis`,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

// Only retry and error handlers (NO auth)
addRetryInterceptor(NewsAPI);
addGlobalErrorHandler(NewsAPI);

// Export
export const getStockNews = (ticker, params = {}) => NewsAPI.get(`/news/${ticker}/`, { params });


// ------------------------------
// EXPORT INSTANCES for advanced usage
// ------------------------------

// ====================== TRENDS ENDPOINTS (stock_predictor) ======================
// Public - no auth required
export const getTrendingStocks = (limit = 10) => 
  PredictionsAPI.get(`/trends/stocks/?limit=${limit}`);

export const getMarketMood = () => 
  PredictionsAPI.get('/trends/mood/');

export const getActivityTimeline = (hours = 24) => 
  PredictionsAPI.get(`/trends/activity/?hours=${hours}`);


// ====================== EXPLORE ENDPOINTS (stock_predictor) ======================
// Public
export const searchStocks = (query) => 
  PredictionsAPI.get(`/explore/search/?q=${encodeURIComponent(query)}`);

export const getSectors = () => 
  PredictionsAPI.get('/explore/sectors/');

export const getSectorStocks = (sectorName) => 
  PredictionsAPI.get(`/explore/sectors/${encodeURIComponent(sectorName)}/`);

export const getTopPerformers = (limit = 20) => 
  PredictionsAPI.get(`/explore/top-performers/?limit=${limit}`);

export const getStockProfile = (ticker) => 
  PredictionsAPI.get(`/explore/stock/${ticker}/`);

// Auth required
export const getRecommendations = () => 
  PredictionsAPI.get('/explore/recommendations/');


export { AuthAPI, PredictionsAPI, AnalysisAPI, PublicAPI };