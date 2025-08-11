import React from "react";
import { motion } from "framer-motion";
import { assets } from "../assets/assets";

const Hero = () => {
  return (
    <div className="w-full h-[340px] bg-[#fef5e5] flex items-stretch border border-gray-200 overflow-hidden relative">
      {/* Left: Bread in bag */}
      <div className="hidden sm:block w-1/3 relative">
        <img
          src={assets.bread_bag} // image of bread in bag from your assets
          alt="Bread bag"
          className="absolute left-0 bottom-0 h-full object-contain"
          style={{ maxWidth: '340px', zIndex: 10 }}
        />
      </div>

      {/* Center: Text Content */}
      <div className="flex-1 flex flex-col justify-center items-start px-6 md:px-16 z-20">
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-base md:text-lg font-light mb-1"
        >
          Welcome to ASHOK FARMS
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="font-bold text-3xl md:text-5xl leading-tight mb-3 text-black"
          style={{ letterSpacing: '-1px', lineHeight: '1.13' }}
        >
          Get Fresh<br />
          Organic Dairy<br />
          Products
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-lg font-semibold mb-5 text-black"
        >
          Experience the Difference
        </motion.p>
        <motion.button
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="bg-[#ee2323] text-white font-semibold text-xs px-5 py-2 rounded-full shadow hover:bg-[#c71d1d] transition"
        >
          Explore Products
        </motion.button>
      </div>

      {/* Right: Baked goods images */}
      <div className="flex-1 flex items-end justify-end relative">
        <img
          src={assets.baguette}
          alt="Baguette"
          className="h-44 md:h-52 lg:h-60 object-contain absolute right-36 bottom-0 z-10"
        />
        <img
          src={assets.croissant}
          alt="Croissant"
          className="h-24 md:h-32 object-contain absolute right-16 bottom-3 z-20"
        />
        <img
          src={assets.loaf}
          alt="Loaf"
          className="h-36 md:h-44 object-contain absolute right-0 bottom-0 z-10"
        />
      </div>
    </div>
  );
};

export default Hero;
