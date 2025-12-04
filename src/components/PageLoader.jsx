import React from 'react';
import { motion } from 'framer-motion';

const PageLoader = () => {
  return (
    <div className="fixed inset-0 z-9999 flex items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-6">
        {/* Logo with animation */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="relative"
        >
          <img 
            src="/Ekart.png" 
            alt="Ekart" 
            className="w-32 h-auto"
          />
        </motion.div>

        {/* Loading spinner */}
        <div className="relative w-16 h-16">
          <motion.div
            className="absolute inset-0 border-4 border-accent/20 rounded-full"
          />
          <motion.div
            className="absolute inset-0 border-4 border-accent border-t-transparent rounded-full"
            animate={{ rotate: 360 }}
            transition={{
              duration: 1,
              repeat: Infinity,
              ease: "linear"
            }}
          />
        </div>

        {/* Loading text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-muted-foreground font-medium"
        >
          Loading...
        </motion.p>
      </div>
    </div>
  );
};

export default PageLoader;
