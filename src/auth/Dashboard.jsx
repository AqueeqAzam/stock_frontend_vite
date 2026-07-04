// src/auth/Dashboard.jsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getDashboard, getUserActivity } from "../services/api";
import toast, { Toaster } from 'react-hot-toast';
import "../auth/authStyle/dashboard.css";
import ChangePassword from "./ChangePassword";
import SubscriptionCard from "../subscription/SubscriptionCard";
import PricingModal from "../subscription/PricingModal";


export default function Dashboard() {
  const { username, logoutUser, isLoading } = useAuth();
  const [dashboard, setDashboard] = useState(null);
  const [activities, setActivities] = useState([]);
  const [error, setError] = useState("");
  const [showPricing, setShowPricing] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await getDashboard();
        console.log("Dashboard data:", res.data);
        setDashboard(res.data);
        
        // Also fetch recent activities
        try {
          const activityRes = await getUserActivity({ page: 1, per_page: 5 });
          setActivities(activityRes.data?.activities || []);
        } catch (activityErr) {
          console.log("Could not fetch activities:", activityErr);
        }
      } catch (err) {
        const message = err.response?.data?.detail || err.response?.data?.error || "Failed to load dashboard";
        setError(message);
        toast.error(message);
        if ([401, 403].includes(err.response?.status)) {
          localStorage.removeItem("access_token");
          localStorage.removeItem("refresh_token");
          logoutUser();
          navigate("/login");
        }
      }
    };
    fetchDashboard();
  }, [username, logoutUser, navigate]);

  const refreshSubscription = () => {
    window.location.reload();
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatDateTime = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (isLoading) return <p className="loading">Loading...</p>;

  return (
    <div className="dashboard">
      <div className="dashboard-container">
        {/* Header */}
        <div className="dashboard-header">
          <div>
            <h2>Dashboard</h2>
            {dashboard?.user?.name && (
              <p className="welcome-text">{dashboard.message}</p>
            )}
          </div>
          <button onClick={() => { logoutUser(); navigate("/login"); }} className="logout-button">
            Logout
          </button>
        </div>

        {error && <p className="error-message">{error}</p>}

        {dashboard && (
          <>
            {/* Stats Cards */}
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon">📊</div>
                <div className="stat-info">
                  <span className="stat-value">{dashboard.stats?.watchlist_count || 0}</span>
                  <span className="stat-label">Watchlist Items</span>
                </div>
              </div>
              
              <div className="stat-card">
                <div className="stat-icon">✅</div>
                <div className="stat-info">
                  <span className="stat-value">
                    {dashboard.user?.email_verified ? 'Verified' : 'Pending'}
                  </span>
                  <span className="stat-label">Email Status</span>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon">📅</div>
                <div className="stat-info">
                  <span className="stat-value">{formatDate(dashboard.user?.date_joined)}</span>
                  <span className="stat-label">Member Since</span>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon">🏷️</div>
                <div className="stat-info">
                  <span className="stat-value">
                    {dashboard.subscription?.plan || 'Free'}
                  </span>
                  <span className="stat-label">Current Plan</span>
                </div>
              </div>
            </div>

            {/* User Info Section */}
            <div className="user-info-section">
              <div className="user-avatar">
                {dashboard.user?.name?.charAt(0)?.toUpperCase() || 'U'}
              </div>
              <div className="user-details">
                <h3>{dashboard.user?.name}</h3>
                <p>@{dashboard.user?.username}</p>
                <p>{dashboard.user?.email}</p>
              </div>
            </div>

            {/* Subscription Section */}
            <div className="section">
              <h3 className="section-title">💳 Subscription</h3>
              {dashboard.subscription ? (
                <div className="subscription-info">
                  <p><strong>Plan:</strong> {dashboard.subscription.plan}</p>
                  <p><strong>Valid Until:</strong> {formatDate(dashboard.subscription.end_date)}</p>
                </div>
              ) : (
                <div className="no-subscription">
                  <p>You're on the Free plan</p>
                  <button onClick={() => setShowPricing(true)} className="upgrade-btn">
                    Upgrade Now
                  </button>
                </div>
              )}
            </div>

            {/* Tabs */}
            <div className="tabs">
              <button 
                className={`tab ${activeTab === 'overview' ? 'active' : ''}`}
                onClick={() => setActiveTab('overview')}
              >
                Overview
              </button>
              <button 
                className={`tab ${activeTab === 'activity' ? 'active' : ''}`}
                onClick={() => setActiveTab('activity')}
              >
                Recent Activity
              </button>
              <button 
                className={`tab ${activeTab === 'security' ? 'active' : ''}`}
                onClick={() => setActiveTab('security')}
              >
                Security
              </button>
            </div>

            {/* Tab Content */}
            <div className="tab-content">
              {activeTab === 'overview' && (
                <div className="overview-section">
                  <h4>Account Overview</h4>
                  <div className="detail-grid">
                    <div className="detail-item">
                      <span className="detail-label">User ID</span>
                      <span className="detail-value">{dashboard.user?.id}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">Username</span>
                      <span className="detail-value">@{dashboard.user?.username}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">Email</span>
                      <span className="detail-value">{dashboard.user?.email}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">Name</span>
                      <span className="detail-value">{dashboard.user?.name}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">Email Verified</span>
                      <span className={`detail-value ${dashboard.user?.email_verified ? 'text-success' : 'text-warning'}`}>
                        {dashboard.user?.email_verified ? '✅ Yes' : '⚠️ No'}
                      </span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">Member Since</span>
                      <span className="detail-value">{formatDateTime(dashboard.user?.date_joined)}</span>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'activity' && (
                <div className="activity-section">
                  <h4>Recent Activities</h4>
                  {activities.length > 0 ? (
                    <div className="activity-list">
                      {activities.map((activity, index) => (
                        <div key={index} className="activity-item">
                          <div className="activity-icon">
                            {activity.action === 'LOGIN' ? '🔑' : 
                             activity.action === 'REGISTER' ? '🎉' : 
                             activity.action === 'PASSWORD_CHANGE' ? '🔒' : 
                             activity.action === 'WATCHLIST_ADD' ? '⭐' : '📝'}
                          </div>
                          <div className="activity-info">
                            <span className="activity-action">{activity.action}</span>
                            <span className="activity-time">{formatDateTime(activity.created_at)}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="no-data">No recent activity</p>
                  )}
                </div>
              )}

              {activeTab === 'security' && (
                <div className="security-section">
                  <ChangePassword />
                </div>
              )}
            </div>

            {/* Subscription Card */}
            <SubscriptionCard onUpgradeClick={() => setShowPricing(true)} />
          </>
        )}
      </div>

      {showPricing && (
        <PricingModal
          onClose={() => setShowPricing(false)}
          onSuccess={refreshSubscription}
        />
      )}
      <Toaster position="top-right" />
    </div>
  );
}