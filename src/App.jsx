// src/App.jsx
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import toast, { Toaster } from 'react-hot-toast';
import 'react-toastify/dist/ReactToastify.css';
import Footer from './components/Footer';
import Home from './pages/Home';
import './App.css';
import PredictionForm from './pages/PredictionForm';
import Disclaimer from './components/Disclaimer';
import PrivacyPolicy from './components/PrivacyPolicy';
import Contact from './components/Contact';

import { AuthProvider } from "./auth/AuthContext";
import Register from './auth/Register';
import Login from './auth/Login';
import Dashboard from './auth/Dashboard';
import ResetPassword from './auth/ResetPassword';
import ForgotPassword from './auth/ForgetPassword';
import Navbar from './context/Navbar';
import Trends from './pages/Trends';
import Latest from './pages/Latest';
import About from './components/About';
import Explore from './pages/Explore';
import PredictionResult from './pages/PredictionResult';
import NewsFeed from './pages/NewsFeed';
import Analysis from './pages/Anaysis';
import VerifyEmail from './auth/VerifyEmail'

const PrivateRoute = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) return <p className="text-center mt-10">Loading...</p>;
  return isAuthenticated ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="app-container">
          <Navbar />
          <div className="wrapper">
            <Routes>
              <Route path="/" element={<Navigate to="/home" />} />
              <Route path="/home" element={<Home />} />
              <Route path="/trends" element={<Trends />} />
              <Route path="/latest" element={<Latest />} />
              <Route path="/explore" element={<Explore />} />
              <Route path="/news" element={<NewsFeed />} />
              <Route path="/analysis" element={<Analysis />} />
              <Route path="/predict" element={<PredictionForm />} /> 
              <Route path="/result" element={<PredictionResult />} />
              <Route path="/register" element={<Register />} />
              <Route path="/login" element={<Login />} />
              
              {/* ✅ ADD THIS ROUTE */}
              <Route path="/verify-email/:token" element={<VerifyEmail />} />
              
              <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
              <Route path="/reset-password" element={<ResetPassword />} />
              <Route path="/forget-password" element={<ForgotPassword />} />
              <Route path="/about" element={<About />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/disclaimer" element={<Disclaimer />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </div>
          <Toaster position="top-right" reverseOrder={false} />
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;