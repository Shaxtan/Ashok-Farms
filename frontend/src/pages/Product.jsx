import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ShopContext } from "../context/ShopContext";
import { assets } from "../assets/assets";
import RelatedProduct from "../components/RelatedProduct";

const Product = () => {
  const { productId } = useParams();
  const { products, currency,addToCart } = useContext(ShopContext);
  const [productdata, setProductData] = useState(false);
  const [image, setImage] = useState([]);
  const [size, setSize] = useState('');

  const fetchProductData = async () => {
    products.map((item) => {
      if (item._id === productId) {
        setProductData(item);
        setImage(item.image[0]);
        return null;
      }
    });
  };

  useEffect(() => {
    fetchProductData();
  }, [productId, products]);

  return productdata ? (
    <motion.div 
      initial={{ opacity: 0, y: 30 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.6 }}
      className="border-t-2 pt-10"
    >
      {/* Product Data */}
      <div className="flex gap-12 sm:gap-12 flex-col sm:flex-row">
        {/* Product Images */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex-1 flex flex-col-reverse gap-3 sm:flex-row"
        >
          <div className="flex sm:flex-col overflow-x-auto sm:overflow-y-scroll sm:w-[18.7%] w-full">
            {productdata.image.map((item, index) => (
              <motion.img
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setImage(item)}
                src={item}
                key={index}
                className="w-[24%] sm:w-full sm:mb-3 flex-shrink-0 cursor-pointer"
                alt=""
              />
            ))}
          </div>
          <div className="w-full sm:w-[80%]">
            <motion.img
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              src={image}
              className="w-full h-auto"
              alt=""
            />
          </div>
        </motion.div>

        {/* Product Info */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex-1"
        >
          <h1 className="font-medium text-2xl mt-2">{productdata.name}</h1>
          <div className="flex items-center gap-1 mt-2">
            {[...Array(4)].map((_, i) => (
              <img key={i} src={assets.star_icon} className="w-3" alt="" />
            ))}
            <img src={assets.star_dull_icon} className="w-3" alt="" />
            <p className="pl-2">(122)</p>
          </div>
          <p className="mt-5 text-3xl font-medium">
            {currency}
            {productdata.price}
          </p>
          <p className="mt-5 text-gray-500 md:w-4/5">{productdata.description}</p>

          <div className="flex flex-col gap-4 my-8">
            <p>Select Size</p>
            <div className="flex gap-2">
              {productdata.sizes.map((item, index) => (
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setSize(item)}
                  className={`border py-2 px-4 rounded-md transition-all duration-300 
                           bg-gray-100 hover:bg-pink-100 focus:bg-pink-200 
                           text-gray-700 hover:text-pink-900 focus:text-pink-900 
                           ${
                             item === size
                               ? "border-pink-900 bg-pink-200 text-pink-900"
                               : "border-gray-300"
                           }`}
                  key={index}
                >
                  {item}
                </motion.button>
              ))}
            </div>
          </div>

          <motion.button
          onClick={()=>addToCart(productdata._id,size)}
            whileTap={{ scale: 0.9 }}
            className="bg-black text-white px-8 py-3 text-sm active:bg-gray-700"
          >
            ADD TO CART
          </motion.button>

          <hr className="mt-8 sm:w-4/5" />
          <div className="text-sm text-gray-500 mt-5 flex flex-col gap-1">
            <p>100% Original Product</p>
            <p>Cash on delivery is available on this product.</p>
            <p>Easy Return and Exchange Policy within 7 Days.</p>
          </div>
        </motion.div>
      </div>

      {/* Description and Review Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="mt-12"
      >
        <div className="flex border-b border-gray-300">
          <motion.button whileTap={{ scale: 0.95 }} className="px-6 py-3 text-sm font-medium text-gray-600 hover:text-black border-b-2 border-transparent hover:border-black transition-all">
            Description
          </motion.button>
          <motion.button whileTap={{ scale: 0.95 }} className="px-6 py-3 text-sm font-medium text-gray-600 hover:text-black border-b-2 border-transparent hover:border-black transition-all">
            Reviews (122)
          </motion.button>
        </div>
        <div className="p-6 bg-gray-50 rounded-lg shadow-md mt-4 text-gray-700">
          <p className="mb-4">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempore laboriosam adipisci ipsa est explicabo.
          </p>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Possimus, atque laudantium nam saepe nobis ipsa.
          </p>
        </div>
      </motion.div>

      {/* Related Products */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <RelatedProduct category={productdata.category} subCategory={productdata.subCategory} />
      </motion.div>
    </motion.div>
  ) : (
    <div className="opacity-0"></div>
  );
};

export default Product;
