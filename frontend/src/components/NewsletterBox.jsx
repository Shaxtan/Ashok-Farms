import React from 'react';
import { motion } from 'framer-motion';

const NewsletterBox = () => {
    const onSubmitHandler = (event) => {
        event.preventDefault();
    };

    return (
        <motion.div 
            className='text-center'
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
        >
            <motion.p 
                className='text-2xl font-medium text-gray-800'
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                viewport={{ once: true }}
            >
                Subscribe Now and get 20% off
            </motion.p>
            
            <motion.p 
                className='text-gray-400 mt-4'
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                viewport={{ once: true }}
            >
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptates, sit!
            </motion.p>

            <motion.form 
                onSubmit={onSubmitHandler} 
                className='w-full sm:w-1/2 flex items-center gap-3 mx-auto my-6 border pl-3'
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                viewport={{ once: true }}
            >
                <input className='w-full sm:flex-1 outline-none' type='email' placeholder='Enter your email' required />
                <motion.button 
                    type='submit' 
                    className='bg-black text-white text-xs px-10 py-4'
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    SUBSCRIBE
                </motion.button>
            </motion.form>
        </motion.div>
    );
};

export default NewsletterBox;