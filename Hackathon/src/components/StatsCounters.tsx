import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { TrendingUp, Shield, Globe } from 'lucide-react';

const StatsCounters = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  
  const [counts, setCounts] = useState({
    tvl: 0,
    vaults: 0,
    chains: 0
  });

  const [hasAnimated, setHasAnimated] = useState(false);

  const stats = [
    {
      key: 'tvl',
      label: 'Total Value Locked',
      value: 284270000,
      prefix: '$',
      suffix: 'M',
      decimals: 2,
      icon: <TrendingUp className="w-8 h-8" />,
      color: 'from-cyan-400 to-cyan-600',
      description: 'Assets secured and optimized'
    },
    {
      key: 'vaults',
      label: 'Active Vaults',
      value: 850,
      prefix: '',
      suffix: '+',
      decimals: 0,
      icon: <Shield className="w-8 h-8" />,
      color: 'from-teal-400 to-teal-600',
      description: 'Yield strategies available'
    },
    {
      key: 'chains',
      label: 'Supported Chains',
      value: 36,
      prefix: '',
      suffix: '',
      decimals: 0,
      icon: <Globe className="w-8 h-8" />,
      color: 'from-emerald-400 to-emerald-600',
      description: 'Blockchain networks integrated'
    }
  ];

  useEffect(() => {
    if (!isInView || hasAnimated) return;

    setHasAnimated(true);
    const duration = 2500;
    const steps = 60;
    const stepDuration = duration / steps;

    stats.forEach((stat) => {
      let currentStep = 0;
      const increment = stat.value / steps;

      const timer = setInterval(() => {
        currentStep++;
        const currentValue = Math.min(increment * currentStep, stat.value);
        
        setCounts(prev => ({
          ...prev,
          [stat.key]: currentValue
        }));

        if (currentStep >= steps) {
          clearInterval(timer);
        }
      }, stepDuration);
    });
  }, [isInView, hasAnimated]);

  const formatNumber = (num: number, decimals: number, prefix: string, suffix: string) => {
    if (prefix === '$' && suffix === 'M') {
      return `${prefix}${(num / 1000000).toFixed(decimals)}${suffix}`;
    }
    return `${prefix}${Math.floor(num).toLocaleString()}${suffix}`;
  };

  return (
    <section ref={ref} className="py-32 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-900/5 to-transparent" />
      
      <div className="container mx-auto px-6">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-cyan-400/10 to-teal-400/10 border border-cyan-400/20 rounded-full mb-6">
            <span className="text-cyan-400 font-medium text-sm">Live Statistics</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-white mb-8 leading-tight">
            Ecosystem <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">Stats</span>
          </h2>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto font-light">
            Real-time metrics showcasing our growth and impact across the DeFi ecosystem
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.key}
              className="relative text-center p-10 bg-gradient-to-br from-slate-800/60 to-slate-900/60 backdrop-blur-sm border border-slate-700/50 rounded-3xl hover:border-cyan-400/50 hover:shadow-2xl hover:shadow-cyan-400/20 transform hover:-translate-y-3 hover:scale-105 transition-all duration-500 group overflow-hidden"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Icon */}
              <div className={`w-16 h-16 bg-gradient-to-r ${stat.color} rounded-2xl flex items-center justify-center mx-auto mb-6 text-white shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110`}>
                {stat.icon}
              </div>
              
              {/* Counter */}
              <div className="text-5xl md:text-4xl font-black bg-gradient-to-r from-cyan-400 via-teal-400 to-emerald-400 bg-clip-text text-transparent mb-4 leading-none">
                {formatNumber(counts[stat.key as keyof typeof counts], stat.decimals, stat.prefix, stat.suffix)}
              </div>
              
              {/* Label */}
              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors duration-300">
                {stat.label}
              </h3>
              
              {/* Description */}
              <p className="text-sm text-slate-400 font-light">
                {stat.description}
              </p>
              
              {/* Progress bar */}
              <div className="mt-6 w-full bg-slate-700/50 rounded-full h-1">
                <motion.div 
                  className={`h-1 bg-gradient-to-r ${stat.color} rounded-full`}
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 1.5, delay: index * 0.3 + 1 }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsCounters;