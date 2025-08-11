import React, { useRef } from "react";
import { assets } from "../assets/assets";
import { motion, useInView } from "framer-motion";

const policyItems = [
  {
    img: assets.free_delivery,
    title: "Free Delivery",
    desc: "To Your Door",
  },
  {
    img: assets.local_pickup,
    title: "Local Pickup",
    desc: <>
      Check Out <span className="underline cursor-pointer">Locations</span>
    </>,
  },
  {
    img: assets.online_support,
    title: "Available for You",
    desc: <>
      <span className="underline cursor-pointer">Online Support</span> 24/7
    </>,
  },
  {
    img: assets.order_on_go,
    title: "Order on the Go",
    desc: <>
      <span className="underline cursor-pointer">Download</span> Our App
    </>,
  },
];

const OurPolicy = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <div
      ref={sectionRef}
      className="flex flex-col sm:flex-row items-center justify-center px-4 sm:px-0 py-12 bg-white"
    >
      <div className="flex flex-col sm:flex-row w-full max-w-5xl border border-gray-200 rounded-md overflow-hidden shadow-sm bg-white">
        {policyItems.map((policy, idx) => (
          <React.Fragment key={idx}>
            <motion.div
              className="flex-1 flex flex-col items-center justify-center px-4 py-7"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.5, delay: idx * 0.2 }}
            >
              <img
                src={policy.img}
                alt={policy.title}
                className="w-8 h-8 mb-3 text-red-600"
                style={{ filter: "grayscale(0) brightness(0) saturate(100%) invert(15%) sepia(85%) saturate(7000%) hue-rotate(-4deg) brightness(104%) contrast(99%)" }} // makes icon red
              />
              <p className="font-semibold text-black mb-1">{policy.title}</p>
              <span className="text-xs text-gray-600">{policy.desc}</span>
            </motion.div>
            {idx < policyItems.length - 1 && (
              <div className="hidden sm:block w-px bg-gray-300 my-6" />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default OurPolicy;
