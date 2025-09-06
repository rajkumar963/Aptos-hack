import { Ear } from 'lucide-react';
import React, { useState, useEffect } from 'react';

const tabs = [
  { id: 'single-asset', label: 'Single Asset', active: true },
  { id: 'liquidity-pools', label: 'Liquidity Pools', active: false },
  { id: 'earning-pools', label: 'Earning Pools', active: false },
  { id: 'zap', label: 'ZAP', active: false },
];

const tabContent = {
  'single-asset': {
    steps: [
      {
        id: 1,
        title: 'Stake',
        description: 'Invest your token in a Beefy single asset Vault.',
      },
      {
        id: 2,
        title: 'Earn',
        description: 'Beefy stakes the token on an external, interest-bearing platform.',
      },
      {
        id: 3,
        title: 'Reinvest',
        description: 'Your interest is used to purchase more of the asset and reinvested.',
      },
      {
        id: 4,
        title: 'Autocompound',
        description: 'Beefy regularly and automatically repeats the process, saving you time and fees.',
      },
    ]
  },
  'liquidity-pools': {
    steps: [
      {
        id: 1,
        title: 'Provide Liquidity',
        description: 'Add two tokens to a liquidity pool and receive LP tokens in return.',
      },
      {
        id: 2,
        title: 'Stake LP Tokens',
        description: 'Deposit your LP tokens into a Beefy Vault to start earning rewards.',
      },
      {
        id: 3,
        title: 'Earn Trading Fees',
        description: 'Collect trading fees from the DEX plus additional farming rewards.',
      },
      {
        id: 4,
        title: 'Auto-Harvest',
        description: 'Beefy automatically harvests and compounds your rewards for maximum yield.',
      },
    ]
  },
  'earning-pools': {
    steps: [
      {
        id: 1,
        title: 'Select Pool',
        description: 'Choose from various earning pools with different risk and reward profiles.',
      },
      {
        id: 2,
        title: 'Deposit Assets',
        description: 'Stake your tokens in the selected earning pool to start generating yield.',
      },
      {
        id: 3,
        title: 'Earn Rewards',
        description: 'Receive multiple reward tokens from protocol incentives and fees.',
      },
      {
        id: 4,
        title: 'Claim & Compound',
        description: 'Automatically claim rewards and reinvest them for exponential growth.',
      },
    ]
  },
  'zap': {
    steps: [
      {
        id: 1,
        title: 'Single Token Entry',
        description: 'Enter any vault with just one token - no need to manually create LP pairs.',
      },
      {
        id: 2,
        title: 'Auto-Split & Swap',
        description: 'Beefy automatically splits your token and swaps to create the required pair.',
      },
      {
        id: 3,
        title: 'Instant Deposit',
        description: 'Your tokens are instantly deposited into the vault and start earning.',
      },
      {
        id: 4,
        title: 'Simplified Exit',
        description: 'Exit positions easily by converting back to your preferred token.',
      },
    ]
  }
};

function EarnSteps() {
  const [activeTab, setActiveTab] = useState('single-asset');
  const [isVisible, setIsVisible] = useState(false);
  const [contentKey, setContentKey] = useState(0);

  useEffect(() => {
    // Trigger animations on mount
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    setContentKey(prev => prev + 1); // Force re-animation
  };

  const currentSteps = tabContent[activeTab as keyof typeof tabContent].steps;
  return (
    <div className="min-h-screen bg-slate-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      {/* <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_70%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(139,92,246,0.1),transparent_50%)]" /> */}
      
      <div className="relative z-10 container mx-auto px-4 py-20">
        {/* Main Title */}
        <div 
          className={`text-center mb-16 transform transition-all duration-1000 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 bg-gradient-to-r from-white via-blue-100 to-indigo-200 bg-clip-text text-transparent">
            Earn with Beefy
          </h1>
        </div>

        {/* Tab Navigation */}
        <div 
          className={`flex flex-wrap justify-center gap-2 mb-16 transform transition-all duration-1000 delay-200 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {tabs.map((tab, index) => (
            <button
              key={tab.id}
              onClick={() => handleTabChange(tab.id)}
              className={`
                px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ease-out
                transform hover:scale-105 hover:shadow-lg
                ${
                  activeTab === tab.id
                    ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/25'
                    : 'bg-slate-700/50 text-slate-300 hover:bg-slate-600/60 hover:text-white'
                }
                backdrop-blur-sm border border-slate-600/20
              `}
              style={{
                animationDelay: `${index * 100}ms`,
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Steps Grid */}
        <div key={contentKey} className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {currentSteps.map((step, index) => (
            <div
              key={step.id}
              className={`
                group relative bg-slate-800/60 backdrop-blur-sm rounded-2xl p-8 
                border border-slate-700/50 hover:border-slate-600/60
                transform transition-all duration-700 ease-out hover:scale-105
                hover:shadow-2xl hover:shadow-blue-500/10
                ${
                  isVisible 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 translate-y-12'
                }
              `}
              style={{
                transitionDelay: `${400 + index * 150}ms`,
              }}
            >
              {/* Background Gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-slate-700/20 via-transparent to-indigo-900/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Step Number */}
              <div className="relative z-10 mb-6">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white font-bold text-lg shadow-lg group-hover:shadow-blue-500/25 transition-shadow duration-300">
                  {step.id}
                </div>
              </div>

              {/* Content */}
              <div className="relative z-10">
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-blue-100 transition-colors duration-300">
                  {step.title}
                </h3>
                <p className="text-slate-400 leading-relaxed group-hover:text-slate-300 transition-colors duration-300">
                  {step.description}
                </p>
              </div>

              {/* Hover Effect Lines */}
              <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-indigo-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          ))}
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-indigo-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
        
        {/* Connection Lines (Desktop) */}
        <div className="hidden lg:block absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full max-w-6xl pointer-events-none">
          <svg className="w-full h-32" viewBox="0 0 1000 128" fill="none">
            <defs>
              <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(59,130,246,0)" />
                <stop offset="25%" stopColor="rgba(59,130,246,0.3)" />
                <stop offset="75%" stopColor="rgba(139,92,246,0.3)" />
                <stop offset="100%" stopColor="rgba(139,92,246,0)" />
              </linearGradient>
            </defs>
            <path
              d="M 100 64 Q 300 32 500 64 Q 700 96 900 64"
              stroke="url(#lineGradient)"
              strokeWidth="2"
              fill="none"
              className={`transition-all duration-2000 ${
                isVisible ? 'opacity-50' : 'opacity-0'
              }`}
              style={{
                strokeDasharray: '1000',
                strokeDashoffset: isVisible ? '0' : '1000',
                transitionDelay: '1s',
              }}
            />
          </svg>
        </div>
      </div>
    </div>
  );
}

export default EarnSteps;