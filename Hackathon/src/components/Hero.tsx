import React from 'react';
import { Coins, FileText, Zap } from 'lucide-react';

const CryptoLogo = ({ children, className = "", style = {} }) => (
  <div 
    className={`absolute rounded-full shadow-lg transform hover:scale-110 transition-transform duration-300 ${className}`}
    style={style}
  >
    {children}
  </div>
);

const GreenDot = ({ className = "", style = {} }) => (
  <div 
    className={`absolute w-1.5 h-1.5 bg-green-400 rounded-full ${className}`}
    style={style}
  />
);

function Hero() {
  return (
    <div className="min-h-screen bg-slate-900 text-white relative overflow-hidden py-[80px]">
      {/* Header */}
      

      {/* Floating Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Green dots */}
        <GreenDot style={{ top: '15%', left: '8%' }} />
        <GreenDot style={{ top: '25%', left: '15%' }} />
        <GreenDot style={{ top: '35%', left: '5%' }} />
        <GreenDot style={{ top: '45%', left: '12%' }} />
        <GreenDot style={{ top: '65%', left: '8%' }} />
        <GreenDot style={{ top: '75%', left: '18%' }} />
        <GreenDot style={{ top: '20%', right: '10%' }} />
        <GreenDot style={{ top: '30%', right: '15%' }} />
        <GreenDot style={{ top: '50%', right: '8%' }} />
        <GreenDot style={{ top: '70%', right: '12%' }} />
        <GreenDot style={{ top: '80%', right: '20%' }} />

        {/* Crypto Logos - Left Side */}
        <CryptoLogo 
          className="w-16 h-16 bg-gradient-to-br from-purple-600 to-purple-800 flex items-center justify-center"
          style={{ top: '20%', left: '8%' }}
        >
          <div className="w-8 h-8 bg-white rounded opacity-80"></div>
        </CryptoLogo>

        <CryptoLogo 
          className="w-14 h-14 bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center"
          style={{ top: '40%', left: '12%' }}
        >
          <Coins className="w-7 h-7 text-white" />
        </CryptoLogo>

        <CryptoLogo 
          className="w-18 h-18 bg-gradient-to-br from-gray-600 to-gray-800 flex items-center justify-center"
          style={{ top: '60%', left: '6%' }}
        >
          <div className="w-10 h-10 bg-white rounded-lg opacity-90"></div>
        </CryptoLogo>

        <CryptoLogo 
          className="w-16 h-16 bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center"
          style={{ top: '75%', left: '15%' }}
        >
          <div className="text-white font-bold text-lg">$</div>
        </CryptoLogo>

        <CryptoLogo 
          className="w-12 h-12 bg-gradient-to-br from-orange-500 to-yellow-500 flex items-center justify-center"
          style={{ top: '85%', left: '25%' }}
        >
          <div className="w-6 h-6 bg-white rounded-full"></div>
        </CryptoLogo>

        {/* Center Top */}
        <CryptoLogo 
          className="w-20 h-20 bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center"
          style={{ top: '10%', left: '45%' }}
        >
          <div className="w-10 h-4 bg-white rounded-full transform rotate-12"></div>
        </CryptoLogo>

        {/* Center Bottom */}
        <CryptoLogo 
          className="w-16 h-16 bg-gradient-to-br from-red-400 to-pink-500 flex items-center justify-center"
          style={{ top: '75%', left: '40%' }}
        >
          <div className="text-white font-bold text-xl">K</div>
        </CryptoLogo>

        <CryptoLogo 
          className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center"
          style={{ top: '85%', left: '50%' }}
        >
          <div className="w-6 h-6 bg-white rounded"></div>
        </CryptoLogo>

        <CryptoLogo 
          className="w-18 h-18 bg-gradient-to-br from-teal-400 to-cyan-500 flex items-center justify-center"
          style={{ top: '70%', left: '60%' }}
        >
          <div className="text-white font-bold text-2xl">$</div>
        </CryptoLogo>

        {/* Right Side */}
        <CryptoLogo 
          className="w-16 h-16 bg-gradient-to-br from-cyan-400 to-teal-500 flex items-center justify-center"
          style={{ top: '15%', right: '8%' }}
        >
          <div className="text-white font-bold text-lg">⟨⟩</div>
        </CryptoLogo>

        <CryptoLogo 
          className="w-14 h-14 bg-gradient-to-br from-slate-600 to-slate-700 flex items-center justify-center"
          style={{ top: '25%', right: '15%' }}
        >
          <div className="w-7 h-7 bg-blue-400 rounded-full"></div>
        </CryptoLogo>

        <CryptoLogo 
          className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center"
          style={{ top: '45%', right: '10%' }}
        >
          <div className="text-white font-bold text-xl">∞</div>
        </CryptoLogo>

        <CryptoLogo 
          className="w-18 h-18 bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center"
          style={{ top: '60%', right: '12%' }}
        >
          <Zap className="w-9 h-9 text-white" />
        </CryptoLogo>

        <CryptoLogo 
          className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center"
          style={{ top: '75%', right: '8%' }}
        >
          <div className="text-white font-bold text-xl">∈</div>
        </CryptoLogo>

        <CryptoLogo 
          className="w-14 h-14 bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center"
          style={{ top: '85%', right: '18%' }}
        >
          <div className="w-7 h-7 bg-white rounded-full"></div>
        </CryptoLogo>

        <CryptoLogo 
          className="w-16 h-16 bg-gradient-to-br from-pink-500 to-rose-600 flex items-center justify-center"
          style={{ top: '80%', right: '25%' }}
        >
          <div className="text-white font-bold text-xl">◆</div>
        </CryptoLogo>

        <CryptoLogo 
          className="w-12 h-12 bg-gradient-to-br from-lime-400 to-green-500 flex items-center justify-center"
          style={{ top: '90%', right: '35%' }}
        >
          <div className="w-6 h-6 bg-white rounded transform rotate-45"></div>
        </CryptoLogo>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[80vh] px-6">
        <div className="text-center max-w-4xl">
          <h1 className="text-6xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight">
            Multichain Yield<br />
            <span className="text-white">Optimizer</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-300 mb-12 leading-relaxed max-w-2xl mx-auto">
            Earn the highest APYs across 21 chains with<br />
            safety and efficiency in mind.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg">
              Launch App
            </button>
            <button className="bg-slate-700 hover:bg-slate-600 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center space-x-2">
              <FileText className="w-5 h-5" />
              <span>View Docs</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;