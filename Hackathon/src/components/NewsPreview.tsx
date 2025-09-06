import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, ArrowRight, FileText, TrendingUp } from 'lucide-react';

const NewsSection = () => {
  const newsData = [
    {
      id: 1,
      title: "Quarterly Report Q1 2025",
      description: "Explore the first quarter of 2025 — another step forward for the Beefy DAO.",
      date: "May 27, 2025",
      image: "https://images.unsplash.com/photo-1641932269869-46d52e20d8a1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8d2ViM3xlbnwwfHwwfHx8MA%3D%3D",
      category: "Report",
      bgGradient: "from-blue-600 to-purple-600",
      icon: <FileText className="w-6 h-6" />
    },
    {
      id: 2,
      title: "No Word Of A Lie (Drop The beS)",
      description: "Introducing the latest member of the beToken family: Beefy-escrowed Sonic!",
      date: "April 7, 2025",
      image: "https://images.unsplash.com/photo-1641580529558-a96cf6efbc72?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8Yml0Y29pbnxlbnwwfHwwfHx8MA%3D%3D",
      category: "Announcement",
      bgGradient: "from-orange-500 to-yellow-500",
      icon: <TrendingUp className="w-6 h-6" />
    },
    {
      id: 3,
      title: "Annual Report 2024",
      description: "Explore our full reporting on the project and DAO's financial performance throughout 2024.",
      date: "March 17, 2025",
      image: "https://images.unsplash.com/photo-1613919517761-0d9e719d3244?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGJpdGNvaW58ZW58MHx8MHx8fDA%3D",
      category: "Report",
      bgGradient: "from-purple-600 to-pink-600",
      icon: <FileText className="w-6 h-6" />
    },
    {
      id: 4,
      title: "SafeBoost with Beefy x Safe x Gnosis",
      description: "Announcing our launch partnership with GnosisDAO and Safe DAO, and a barrage of incentives for Safe users on Gnosis Chain.",
      date: "February 20, 2025",
      image: "https://images.unsplash.com/photo-1519162584292-56dfc9eb5db4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGJpdGNvaW58ZW58MHx8MHx8fDA%3D",
      category: "Partnership",
      bgGradient: "from-green-600 to-teal-600",
      icon: <TrendingUp className="w-6 h-6" />
    }
  ];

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
      y: 60,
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
      y: -30
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const buttonVariants = {
    hover: {
      scale: 1.05,
      boxShadow: "0 10px 25px rgba(34, 197, 94, 0.3)",
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    },
    tap: {
      scale: 0.98
    }
  };

  return (
    <section className="py-20 bg-slate-900 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.5, 0.3, 0.5],
          }}
          transition={{
            duration: 15,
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
            className="text-5xl md:text-6xl font-bold text-white mb-4"
          >
            News
          </motion.h2>
          <motion.p
            variants={titleVariants}
            className="text-xl text-slate-400"
          >
            Keep up to date with Beefy
          </motion.p>
        </motion.div>

        {/* News Cards Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {newsData.map((news) => (
            <motion.article
              key={news.id}
              variants={cardVariants}
              whileHover={{ 
                y: -10,
                transition: { duration: 0.3, ease: "easeOut" }
              }}
              className="group cursor-pointer"
            >
              <div className="bg-slate-800/60 backdrop-blur-sm rounded-2xl overflow-hidden border border-slate-700/50 hover:border-slate-600/80 transition-all duration-500 h-full flex flex-col shadow-xl hover:shadow-2xl">
                {/* Card Header with Image Background */}
                <div className="relative h-48 overflow-hidden">
                  {/* Background Image */}
                  <img 
                    src={news.image}
                    alt={news.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  
                  {/* Gradient Overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${news.bgGradient} opacity-10`} />
                  
                  {/* Dark overlay for better text readability */}
                  <div className="absolute inset-0 bg-black/30" />

                  {/* Content over image */}
                  <div className="relative z-10 p-6 flex flex-col justify-between h-full">
                    {/* Category Badge */}
                    <motion.div
                      className="inline-flex items-center gap-2 bg-black/30 backdrop-blur-sm px-3 py-1 rounded-full text-white text-sm font-medium w-fit"
                      whileHover={{ scale: 1.05 }}
                    >
                      {news.icon}
                      {news.category}
                    </motion.div>

                    {/* Decorative elements */}
                    <div className="absolute top-4 right-4 opacity-20">
                      <div className="w-20 h-20 border-2 border-white/30 rounded-full" />
                    </div>
                    <div className="absolute bottom-4 right-8 opacity-10">
                      <div className="w-16 h-16 bg-white/20 rounded-lg transform rotate-12" />
                    </div>

                    {/* Title */}
                    <div>
                      <h3 className="text-white font-bold text-lg leading-tight group-hover:scale-105 transition-transform duration-300 drop-shadow-lg">
                        {news.title}
                      </h3>
                    </div>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 flex-grow flex flex-col justify-between">
                  <p className="text-slate-400 leading-relaxed mb-4 group-hover:text-slate-300 transition-colors duration-300">
                    {news.description}
                  </p>

                  {/* Date and Arrow */}
                  <div className="flex items-center justify-between text-slate-500">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm">{news.date}</span>
                    </div>
                    <motion.div
                      className="text-slate-400 group-hover:text-white group-hover:translate-x-1 transition-all duration-300"
                      whileHover={{ scale: 1.1 }}
                    >
                      <ArrowRight className="w-4 h-4" />
                    </motion.div>
                  </div>
                </div>

                {/* Hover overlay effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-t from-slate-900/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
                  initial={false}
                />
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* View All Articles Button */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <motion.button
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
            className="inline-flex items-center gap-3 px-8 py-4 bg-green-600 text-white font-semibold rounded-xl hover:bg-green-500 transition-all duration-300 shadow-lg"
          >
            View all Articles
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        </motion.div>

        {/* Floating particles */}
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={`particle-${i}`}
            className="absolute w-1.5 h-1.5 bg-gradient-to-r from-blue-400/30 to-purple-400/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -150, 0],
              opacity: [0, 1, 0],
              scale: [0, 1.5, 0],
            }}
            transition={{
              duration: Math.random() * 20 + 15,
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

export default NewsSection;