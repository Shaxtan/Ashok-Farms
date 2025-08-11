import React from "react";
import { motion } from "framer-motion";
import Title from "../components/Title";
import { assets } from "../assets/assets";
import NewsletterBox from "../components/NewsletterBox";

const About = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <div className="text-2xl text-center pt-8 border-t">
        <Title text1={"ABOUT"} text2={"US"} />

        <motion.div
          className="my-10 flex flex-col md:flex-row gap-16"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.img
            className="w-full md:max-w-[450px]"
            src={assets.about_img}
            alt=""
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          />
          <motion.div
            className="flex flex-col justify-center gap-6 md:w-2/4 text-gray-600"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <p className="prata-regular" style={{ fontSize: "18px" }}>
              Forever was born out of passion for innovation and a desire to
              revolutionize the way people shop online. Our journey began with a
              simple idea: to provide a platform where customers can easily
              discover, explore, and purchase a wide range of products from the
              comforts of their homes.
            </p>

            <p className="prata-regular" style={{ fontSize: "18px" }}>
              Since our inception, we've worked tirelessly to curate a diverse
              selection of high-quality products that cater to every taste and
              preference. From fashion and beauty to electronics and home
              essentials, we offer an extensive collection sourced from trusted
              brands and suppliers.
            </p>
            <b className="prata-regular text-gray-800">Our Mission</b>
            <p className="prata-regular" style={{ fontSize: "18px" }}>
              Our mission at Forever is to empower customers with choice,
              convenience, and confidence. We're dedicated to providing a
              seamless shopping experience that exceeds expectations, from
              browsing and ordering to delivery and beyond.
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          className="text-1xl py-4"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Title text1={"WHY"} text2={"CHOOSE US"} />
        </motion.div>

        <motion.div
          className="flex flex-col md:flex-row text-sm mb-20"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0, y: 50 },
            visible: { opacity: 1, y: 0, transition: { staggerChildren: 0.2 } },
          }}
        >
          {[
            {
              title: "Quality Assurance:",
              description:
                "We meticulously select and vet each product to ensure it meets our stringent quality standards.",
            },
            {
              title: "Convenience:",
              description:
                "With our user-friendly interface and hassle-free ordering process, shopping has never been easier.",
            },
            {
              title: "Exceptional Customer Service",
              description:
                "Our team of dedicated professionals is here to assist you the way, ensuring your satisfaction is our top priority.",
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              className="border border-gray-300 px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5"
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 },
              }}
            >
              <b>{item.title}</b>
              <p className="text-gray-600">{item.description}</p>
            </motion.div>
          ))}
        </motion.div>

        <NewsletterBox />
      </div>
    </motion.div>
  );
};

export default About;
