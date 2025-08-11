import React, { useContext, useEffect, useState, useRef } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "./Title";
import ProductItem from "./ProductItem";
import { motion, useInView } from "framer-motion"; // Import Framer Motion

const BestSeller = () => {
  const { products } = useContext(ShopContext);
  const [bestSeller, setBestSeller] = useState([]);

  // Ref to track when section comes into view
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  useEffect(() => {
    const bestProduct = products.filter((item) => item.bestseller);
    setBestSeller(bestProduct.slice(0, 5));
  }, [products]);

  return (
    <div ref={sectionRef} className="my-10">
      <div className="text-center text-3xl py-8">
        <Title text1={"BEST"} text2={"SELLERS"} />
        <p className="w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam adipisci corporis odit hic delectus!
        </p>
      </div>

      {/* Grid container with scroll-based animation */}
      <motion.div 
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : { opacity: 0 }} 
        transition={{ staggerChildren: 0.2 }} // Staggered appearance
      >
        {bestSeller.map((item, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, scale: 0.8, y: 30 }} 
            animate={isInView ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.8, y: 30 }} 
            transition={{ duration: 0.5, delay: index * 0.1 }} // Delay effect
          >
            <ProductItem id={item._id} name={item.name} image={item.image} price={item.price} />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default BestSeller;
