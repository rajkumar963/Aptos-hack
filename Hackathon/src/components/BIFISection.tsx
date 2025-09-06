import React from 'react';
import { motion } from 'framer-motion';

const BIFIToken = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 50,
      scale: 0.95
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const titleVariants = {
    hidden: { 
      opacity: 0, 
      y: -30,
      scale: 0.9
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const subtitleVariants = {
    hidden: { 
      opacity: 0, 
      y: 20
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay: 0.3,
        ease: "easeOut"
      }
    }
  };

  const buttonVariants = {
    hover: {
      scale: 1.05,
      transition: {
        duration: 0.2,
        ease: "easeOut"
      }
    },
    tap: {
      scale: 0.98
    }
  };

  return (
    <section className="py-20 bg-slate-900 relative overflow-hidden">
      {/* Subtle background effects */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-green-500/5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl"
          animate={{
            scale: [1.1, 1, 1.1],
            opacity: [0.5, 0.3, 0.5],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10 max-w-7xl">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.h2
            variants={titleVariants}
            className="text-5xl md:text-6xl font-bold text-white mb-6"
          >
            BIFI Token
          </motion.h2>
          <motion.p
            variants={subtitleVariants}
            className="text-xl text-slate-300 max-w-4xl mx-auto"
          >
            $BIFI is the native revenue-share & governance token for our protocol.
          </motion.p>
        </motion.div>

        {/* Cards Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* BIFI Maxi Card */}
          <motion.div
            variants={cardVariants}
            whileHover={{ y: -5, transition: { duration: 0.3 } }}
            className="group"
          >
            <div className="bg-slate-800/60 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 hover:border-slate-600/80 transition-all duration-300 h-full flex flex-col">
              <h3 className="text-2xl font-semibold text-white mb-4 group-hover:text-green-400 transition-colors duration-300">
                BIFI Maxi
              </h3>
              <p className="text-slate-400 leading-relaxed mb-8 flex-grow">
                BIFI holders share in our revenue by staking their BIFI in Beefy Maxi vaults.
              </p>
              <motion.button
                variants={buttonVariants}
                whileHover="hover"
                whileTap="tap"
                className="w-full py-3 px-6 bg-green-600 text-white font-semibold rounded-xl hover:bg-green-500 transition-colors duration-300 shadow-lg hover:shadow-green-500/25"
              >
                Earn BIFI
              </motion.button>
            </div>
          </motion.div>

          {/* BIFI Earnings Pools Card */}
          <motion.div
            variants={cardVariants}
            whileHover={{ y: -5, transition: { duration: 0.3 } }}
            className="group"
          >
            <div className="bg-slate-800/60 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 hover:border-slate-600/80 transition-all duration-300 h-full flex flex-col">
              <h3 className="text-2xl font-semibold text-white mb-4 group-hover:text-green-400 transition-colors duration-300">
                BIFI Earnings Pools
              </h3>
              <p className="text-slate-400 leading-relaxed mb-8 flex-grow">
                Staking BIFI in a BIFI Earnings Pool rewards you with native tokens with the platform's earnings.
              </p>
              <motion.button
                variants={buttonVariants}
                whileHover="hover"
                whileTap="tap"
                className="w-full py-3 px-6 bg-green-600 text-white font-semibold rounded-xl hover:bg-green-500 transition-colors duration-300 shadow-lg hover:shadow-green-500/25"
              >
                Earn Native
              </motion.button>
            </div>
          </motion.div>

          {/* Vote Card */}
          <motion.div
            variants={cardVariants}
            whileHover={{ y: -5, transition: { duration: 0.3 } }}
            className="group"
          >
            <div className="bg-slate-800/60 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 hover:border-slate-600/80 transition-all duration-300 h-full flex flex-col">
              <h3 className="text-2xl font-semibold text-white mb-4 group-hover:text-green-400 transition-colors duration-300">
                Vote
              </h3>
              <p className="text-slate-400 leading-relaxed mb-8 flex-grow">
                Our Snapshot governance mechanism gives your BIFI voting power in Beefy's DAO.
              </p>
              <motion.button
                variants={buttonVariants}
                whileHover="hover"
                whileTap="tap"
                className="w-full py-3 px-6 bg-green-600 text-white font-semibold rounded-xl hover:bg-green-500 transition-colors duration-300 shadow-lg hover:shadow-green-500/25"
              >
                Vote
              </motion.button>
            </div>
          </motion.div>

          {/* Fixed-Supply Card */}
          <motion.div
            variants={cardVariants}
            whileHover={{ y: -5, transition: { duration: 0.3 } }}
            className="group"
          >
            <div className="bg-slate-800/60 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 hover:border-slate-600/80 transition-all duration-300 h-full flex flex-col">
              <h3 className="text-2xl font-semibold text-white mb-4 group-hover:text-green-400 transition-colors duration-300">
                Fixed-Supply
              </h3>
              <p className="text-slate-400 leading-relaxed mb-8 flex-grow">
                A fixed supply of 80,000 BIFI acts as a control against token inflation.
              </p>
              <motion.button
                variants={buttonVariants}
                whileHover="hover"
                whileTap="tap"
                className="w-full py-3 px-6 bg-green-600 text-white font-semibold rounded-xl hover:bg-green-500 transition-colors duration-300 shadow-lg hover:shadow-green-500/25"
              >
                Learn More
              </motion.button>
            </div>
          </motion.div>
        </motion.div>

        {/* Floating elements for subtle animation */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={`float-${i}`}
            className="absolute w-1 h-1 bg-green-400/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -100, 0],
              opacity: [0, 1, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 15 + 10,
              repeat: Infinity,
              delay: Math.random() * 10,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>
    </section>
  );
};

export default BIFIToken;