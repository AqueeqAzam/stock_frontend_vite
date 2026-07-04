// pages/Analysis.jsx
import React, { useState } from 'react';
import BasicAnalysis from '../components/BasicAnalysis';
import IntermediateAnalysis from '../components/IntermediateAnalysis';
import AdvancedAnalysis from '../components/AdvancedAnalysis';

function Analysis() {
  const [activeTab, setActiveTab] = useState('basic');

  const tabs = [
    { id: 'basic', label: 'Basic', icon: '🆓', desc: 'Price vs Target', available: true },
    { id: 'intermediate', label: 'Intermediate', icon: '⭐', desc: 'RSI, SMA, Trends', available: true },
    { id: 'advanced', label: 'Advanced', icon: '🔒', desc: 'AI + Monte Carlo', available: false },
  ];

  return (
    <div className="app-container">
      <div className="header">
        <h1>📈 Alpha Quant Stock Analyzer</h1>
        <p className="subtitle">Advanced stock analysis powered by AI</p>
      </div>

      <div className="tabs-container">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`tab-button ${activeTab === tab.id ? 'active' : ''} ${!tab.available ? 'locked' : ''}`}
            onClick={() => tab.available && setActiveTab(tab.id)}
            disabled={!tab.available}
          >
            <span className="tab-icon">{tab.icon}</span>
            <div className="tab-content">
              <span className="tab-label">{tab.label}</span>
              <span className="tab-desc">{tab.desc}</span>
            </div>
          </button>
        ))}
      </div>

      <div className="tab-content-container">
        {activeTab === 'basic' && <BasicAnalysis />}
        {activeTab === 'intermediate' && <IntermediateAnalysis />}
        {activeTab === 'advanced' && (
          <div className="upgrade-required">
            <span className="lock-icon-large">🔒</span>
            <h2>Enterprise Feature</h2>
            <p>Upgrade to Premium for AI-powered Monte Carlo analysis</p>
            <button className="upgrade-btn">Upgrade Now</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Analysis;