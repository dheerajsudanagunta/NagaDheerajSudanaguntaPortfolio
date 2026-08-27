import React from 'react';
import { motion } from 'framer-motion';

const ThreeDIcon = ({ children, color = "text-red-500", size = "text-4xl", className = "" }) => {
  return (
    <motion.div
      className={`relative inline-flex items-center justify-center ${color} ${size} ${className}`}
      whileHover={{ 
        rotateX: [0, -20, 20, -10, 10, 0], 
        rotateY: [0, 20, -20, 10, -10, 0],
        scale: 1.2,
        z: 30
      }}
      transition={{ duration: 1, ease: "easeInOut" }}
      style={{ transformStyle: "preserve-3d", perspective: 1000 }}
    >
      <div className="absolute inset-0 blur-lg bg-current opacity-30 mix-blend-screen scale-150 rounded-full"></div>
      <div 
        style={{ transform: "translateZ(20px)", transformStyle: "preserve-3d" }}
        className="relative z-10 drop-shadow-[0_10px_10px_rgba(0,0,0,0.8)]"
      >
        {children}
      </div>
      {/* 3D Depth layers */}
      <div className="absolute inset-0 opacity-50 drop-shadow-[0_2px_1px_rgba(255,255,255,0.4)]" style={{ transform: "translateZ(10px)" }}>
        {children}
      </div>
      <div className="absolute inset-0 opacity-20 drop-shadow-[0_5px_5px_rgba(0,0,0,1)]" style={{ transform: "translateZ(-10px)" }}>
        {children}
      </div>
    </motion.div>
  );
};

export default ThreeDIcon;
