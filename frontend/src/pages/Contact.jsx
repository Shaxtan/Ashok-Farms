import React from "react";
import { motion } from "framer-motion";
import Title from "../components/Title";
import { assets } from "../assets/assets";
import NewsletterBox from "../components/NewsletterBox";

const Contact = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <div className="text-center text-2xl pt-10 border-t">
        <Title text1={"CONTACT"} text2={"US"} />
      </div>

      <motion.div
        className="my-10 flex flex-col justify-center md:flex-row gap-10 mb-28"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0, y: 50 },
          visible: { opacity: 1, y: 0, transition: { staggerChildren: 0.3 } },
        }}
      >
        {/* Image Section with Hover Effect */}
        <motion.img
          className="w-full md:max-w-[480px]"
          src={assets.contact_img}
          alt=""
          variants={{
            hidden: { opacity: 0, x: -50 },
            visible: { opacity: 1, x: 0 },
          }}
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
        />

        {/* Contact Info Section */}
        <motion.div
          className="flex flex-col justify-center items-start gap-6"
          variants={{
            hidden: { opacity: 0, x: 50 },
            visible: { opacity: 1, x: 0 },
          }}
        >
          <p className="font-semibold text-xl text-gray-600">Our Store</p>
          <p className="text-gray-500">Suite 350, Washington, USA</p>
          <p className="text-gray-500">
            Tel: (514) 555-0132 <br />
            Email: admin@forever.com
          </p>
          <p className="font-semibold text-xl text-gray-500">
            Careers at Forever
          </p>
          <p className="text-gray-500">
            Learn more about teams and job openings.
          </p>

          {/* Button with Scale Hover Effect */}
          <motion.button
            className="border border-black px-8 py-4 text-sm hover:bg-black hover:text-white transition-all duration-500"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            Explore Jobs
          </motion.button>
        </motion.div>
      </motion.div>

      <NewsletterBox />
    </motion.div>
  );
};

export default Contact;
