import React from 'react';
import { motion } from 'framer-motion';

const PageLoader = () => {
  return (
    <div className="fixed inset-0 z-9999 flex items-center justify-center bg-gradient-to-br from-background via-background to-accent/5">
      <div className="flex flex-col items-center gap-8">
        {/* Logo with pulse and glow effect */}
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ 
            scale: [0.5, 1, 1, 1],
            opacity: [0, 1, 1, 1]
          }}
          transition={{ 
            duration: 0.8,
            times: [0, 0.4, 0.8, 1]
          }}
          className="relative"
        >
          {/* Glow effect */}
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.6, 0.3]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute inset-0 bg-accent/20 blur-2xl rounded-full"
          />
          
          <motion.h1 
            className="text-6xl sm:text-7xl font-bold tracking-tight relative z-10"
            animate={{
              scale: [1, 1.05, 1]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            E<span className="text-accent">KART</span>
          </motion.h1>
        </motion.div>

        {/* Animated text with typing effect */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-center"
        >
          <motion.p
            animate={{
              opacity: [0.5, 1, 0.5]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="text-xl sm:text-2xl font-semibold bg-gradient-to-r from-accent via-pink-500 to-accent bg-clip-text text-transparent"
          >
            Loading your experience
          </motion.p>
          
          {/* Animated dots */}
          <motion.span
            animate={{
              opacity: [0, 1, 0]
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="text-accent text-2xl"
          >
            ...
          </motion.span>
        </motion.div>
      </div>
    </div>
  );
};

export default PageLoader;
