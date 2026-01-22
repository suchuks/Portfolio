import React, { useEffect } from "react";
import { FaLaptop, FaLaptopCode, FaUserSecret } from "react-icons/fa";
import { motion } from "framer-motion";
import { GiHoodedFigure } from "react-icons/gi";

const Loader = () => {
  
  useEffect(() => {
    const audio = new Audio("/sounds/loader-sound.wav");
    audio.volume = 0.7;        // soft, not loud
    audio.play().catch(() => {}); // ignore browser auto-play restrictions
  }, []);

  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-gray-900">
      
      {/* Outer rotating ring */}
      <motion.div
        className="absolute w-52 h-52 border-4 border-t-transparent animate-spin border-blue-500 rounded-full"        
        transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
      />

      {/* Inner floating glass card */}
      <motion.div
        className="w-28 h-28 rounded-full mt-[6em] lg:mt-[6.5em] bg-white/10 backdrop-blur-lg shadow-2xl flex items-center justify-center border border-white/20"
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
      >

      <FaLaptop className="text-3xl text-blue-500" /> 
      
      </motion.div>

      {/* Pulsing text */}
      <motion.p
        className="text-white mt-[4em] text-lg font-semibold animate-pulse tracking-wide"
        transition={{ duration: 1.6, repeat: Infinity }}
      >
        Building your experience…
      </motion.p>
    </div>
  );
};

export default Loader;
