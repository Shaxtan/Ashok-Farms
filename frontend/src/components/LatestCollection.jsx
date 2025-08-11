import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "./Title";
import ProductItem from "./ProductItem";
import { motion, useInView } from "framer-motion"; // Import useInView
import { useRef } from "react"; // Import useRef

const LatestCollection = () => { // Keep the component name as LatestCollection
    // Ref for triggering animation when this section comes into view
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

    // Hardcoded categories as per the image
    const categories = [
        { name: "Eggs & Dairy", image: "https://i.imgur.com/vHq03M3.png" }, // Placeholder: Replace with your actual image URLs
        { name: "Ghee & Butter", image: "https://i.imgur.com/zW3B8S1.png" }, // Placeholder: Replace with your actual image URLs
        { name: "Poultry", image: "https://i.imgur.com/q2Y0R3O.png" },     // Placeholder: Replace with your actual image URLs
        { name: "Milk & Cheese", image: "https://i.imgur.com/F0X6w4X.png" }, // Placeholder: Replace with your actual image URLs
        { name: "Organic Meats", image: "https://i.imgur.com/eB3R0Jc.png" }, // Placeholder: Replace with your actual image URLs
        { name: "Fresh Produce", image: "https://i.imgur.com/p7A5P1S.png" }, // Placeholder: Replace with your actual image URLs
        { name: "Healthy Snacks", image: "https://i.imgur.com/tHq8fXq.png" }, // Placeholder: Replace with your actual image URLs
        { name: "Custom Orders", image: "https://i.imgur.com/w9N0S0y.png" }, // Placeholder: Replace with your actual image URLs
    ];

    // These lines are kept as per your request, though they are not used in the new "Explore Our Range" logic.
    const { products } = useContext(ShopContext);
    const [latestProducts, setLatestProducts] = useState([]);

    useEffect(() => {
        setLatestProducts(products.slice(0, 10));
    }, [products]);
    // End of unused lines (kept as per request)

    return (
        <div ref={sectionRef} className="my-10 px-4">
            <h2 className="text-3xl font-bold mb-8 text-black">Explore Our Range</h2> {/* Title as in the image */}

            {/* Grid for categories */}
            <motion.div
                className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-4"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ staggerChildren: 0.1 }}
            >
                {categories.map((category, index) => (
                    <motion.div
                        key={index}
                        className="flex flex-col items-center p-4 bg-white rounded-lg shadow-sm border border-gray-200" // Added border for better separation
                        initial={{ opacity: 0, y: 50 }}
                        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                    >
                        <div className="relative w-full h-40 rounded-full overflow-hidden bg-orange-100 flex items-center justify-center mb-4">
                            {/* The circular background. The aspect ratio of the image is crucial here. */}
                            <img
                                src={category.image}
                                alt={category.name}
                                className="object-contain max-h-[80%] max-w-[80%] " // Adjust image to fit inside the circle
                            />
                        </div>
                        <p className="text-lg font-semibold text-center mt-2 text-gray-800">{category.name}</p>
                    </motion.div>
                ))}
            </motion.div>
        </div>
    );
};

export default LatestCollection;