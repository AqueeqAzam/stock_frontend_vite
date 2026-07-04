// components/SubscriptionCard.jsx
import { useEffect, useState } from 'react';
import { getSubscriptionInfo } from '../services/api'; // ✅ Correct export name
import './style/SubscriptionCard.css'


export default function SubscriptionCard({ onUpgradeClick }) {
  const [subscription, setSubscription] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSubscription = async () => {
      try {
        const res = await getSubscriptionInfo(); // ✅ Correct function name
        // ✅ Backend returns data directly, not nested under 'subscription'
        if (res.data.has_subscription) {
          setSubscription(res.data);
        } else {
          setSubscription(null);
        }
      } catch (err) {
        console.error('Failed to fetch subscription', err);
        setSubscription(null);
      } finally {
        setLoading(false);
      }
    };
    fetchSubscription();
  }, []);

  if (loading) return <p>Loading subscription…</p>;

  if (!subscription || !subscription.has_subscription) {
    return (
      <div className="subscription-card">
        <h3>No Active Subscription</h3>
        <p>Get AI-powered stock predictions starting at ₹299/month.</p>
        <button onClick={onUpgradeClick} className="upgrade-btn">
          View Plans
        </button>
      </div>
    );
  }

  const { plan_type, predictions, features, days_remaining, end_date } = subscription;
  const remaining = predictions?.remaining ?? 'N/A';

  return (
    <div className="subscription-card">
      <h3>Current Plan: {plan_type?.toUpperCase() || 'Free'}</h3>
      
      <div className="subscription-details">
        <p>
          <strong>Predictions:</strong> {predictions?.used || 0} / {predictions?.limit || '∞'} used
        </p>
        <p>
        </p>
        {days_remaining !== null && days_remaining !== undefined && (
          <p>
            <strong>Expires:</strong> {new Date(end_date).toLocaleDateString()} ({days_remaining} days)
          </p>
        )}
      </div>

      {features && features.length > 0 && (
        <div className="features-list">
          <strong>Active Features:</strong>
          <ul>
            {features.map((feature, index) => (
              <li key={index}>{feature}</li>
            ))}
          </ul>
        </div>
      )}

      {plan_type !== 'premium' && (
        <button onClick={onUpgradeClick} className="upgrade-btn">
          Upgrade to Premium
        </button>
      )}
    </div>
  );
}