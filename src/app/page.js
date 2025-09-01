"use client";
import { motion } from 'framer-motion';

export default function Home() {
  
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 10
      }
    },
  };

  const fadeIn = {
    hidden: { opacity: 0 },
    show: { 
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: 'easeOut'
      }
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div 
          className="text-center"
          initial="hidden"
          animate="show"
          variants={container}
        >
          <motion.h1 
            className="text-5xl font-extrabold text-gray-900 mb-6"
            variants={item}
          >
            Welcome to <span className="text-blue-600">School</span> Management
          </motion.h1>
          <motion.p 
            className="mt-3 text-xl text-gray-600 max-w-3xl mx-auto"
            variants={item}
          >
            Streamline your school administration with our powerful management system. 
            Add new schools and manage existing ones with ease.
          </motion.p>
        </motion.div>

        <motion.div 
          className="mt-16 max-w-4xl mx-auto"
          initial="hidden"
          animate="show"
          variants={container}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.a
              href="/addschool"
              className="group relative overflow-hidden bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-gray-100"
              variants={item}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-blue-600 opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
              <div className="relative z-10">
                <motion.div 
                  className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center mb-6"
                  whileHover={{ rotate: 10, scale: 1.1 }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                </motion.div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Add New School</h2>
                <p className="text-gray-600">Register a new school to the system with all necessary details.</p>
                <div className="mt-6 text-blue-600 font-medium flex items-center group-hover:translate-x-1 transition-transform duration-200">
                  Get started
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            </motion.a>

            <motion.a
              href="/showschool"
              className="group relative overflow-hidden bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-gray-100"
              variants={item}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-green-500 to-green-600 opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
              <div className="relative z-10">
                <motion.div 
                  className="w-16 h-16 bg-green-100 rounded-xl flex items-center justify-center mb-6"
                  whileHover={{ rotate: 10, scale: 1.1 }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </motion.div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">View Schools</h2>
                <p className="text-gray-600">Browse and manage all registered schools in the system.</p>
                <div className="mt-6 text-green-600 font-medium flex items-center group-hover:translate-x-1 transition-transform duration-200">
                  View all schools
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            </motion.a>
          </div>

          <motion.div 
            className="mt-16 bg-white/50 backdrop-blur-sm p-8 rounded-2xl border border-gray-100 shadow-sm"
            variants={item}
            whileHover={{ 
              y: -5,
              transition: { type: 'spring', stiffness: 300, damping: 10 }
            }}
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-4">School Management System</h2>
            <p className="text-gray-600 mb-6">
              Our platform helps you efficiently manage school information, from registration to daily operations.
              Get started by adding a new school or browse existing ones.
            </p>
            <motion.div className="flex flex-wrap gap-4">
              {[
                { text: 'Secure', color: 'blue', icon: 'M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z' },
                { text: 'Easy to Use', color: 'green', icon: 'M4 4a2 2 0 012-2h8a2 2 0 110 4H6a2 2 0 01-2-2zm2-1a1 1 0 100 2h8a1 1 0 100-2H6z' },
                { text: 'Fast Performance', color: 'purple', icon: 'M5 4a1 1 0 00-2 0v3.586L1.707 9.293a1 1 0 101.414 1.414L5 9.414V12a1 1 0 102 0V4z M15 16a1 1 0 01-1 1h-2v-1a1 1 0 00-1-1H9a1 1 0 00-1 1v1H6a1 1 0 01-1-1v-4a1 1 0 012 0v3h6v-3a1 1 0 112 0v4z M15 12a1 1 0 100-2h-2.5a1 1 0 00-1 1v1a1 1 0 001 1h1.5a1 1 0 001-1v-1z' }
              ].map((feature, index) => (
                <motion.span
                  key={index}
                  className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-${feature.color}-100 text-${feature.color}-800`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  variants={item}
                >
                  <svg className="w-4 h-4 mr-1.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d={feature.icon} clipRule="evenodd" />
                  </svg>
                  {feature.text}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
