import React from 'react';
import Title from './Title';
import person_icon from '../assets/person_icon.svg';
import email_icon from '../assets/email_icon.svg';
import arrow_icon from '../assets/arrow_icon.svg';
import toast from 'react-hot-toast';
import { motion } from "framer-motion"; // corrected import from "motion/react"

const Contact = () => {

  const onSubmit = async (event) => {
    event.preventDefault();

    const formData = new FormData(event.target);
    formData.append("access_key", "9d5e01b8-561c-47cf-b836-b95ed62e45d1");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        toast.success('Thank you for your submission!');
        event.target.reset();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      transition={{ staggerChildren: 0.2 }}
      viewport={{ once: true }}
      id="contact-us"
      className='flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700 bg-[#f8fafc]' // updated to light background
    >
      <Title
        title='Reach out to us'
        desc='Reach out to us from the form given below !!'
      />

      <motion.form
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        viewport={{ once: true }}
        onSubmit={onSubmit}
        className='grid sm:grid-cols-2 gap-3 sm:gap-5 max-w-full'
      >
        <div>
          <p className='mb-2 text-sm font-medium text-[#1e3a8a]'>Your name</p>
          <div className='flex pl-3 rounded-lg border border-[#3b82f6] bg-[#f8fafc]'>
            <img src={person_icon} alt='person' className='w-5' />
            <input
              name="name"
              type='text'
              placeholder='Enter your name'
              className='w-full p-3 text-sm outline-none bg-[#f8fafc]'
              required
            />
          </div>
        </div>

        <div>
          <p className='mb-2 text-sm font-medium text-[#1e3a8a]'>Your E-mail</p>
          <div className='flex pl-3 rounded-lg border border-[#3b82f6] bg-[#f8fafc]'>
            <img src={email_icon} alt='email' className='w-5' />
            <input
              name="email"
              type='email'
              placeholder='Enter your email'
              className='w-full p-3 text-sm outline-none bg-[#f8fafc]'
              required
            />
          </div>
        </div>

        <div className='sm:col-span-2'>
          <p className='mb-2 text-sm font-medium text-[#1e3a8a]'>Message</p>
          <textarea
            name="message"
            rows={8}
            placeholder='Enter your message'
            className='w-full p-3 text-sm outline-none rounded-lg border border-[#3b82f6] bg-[#f8fafc]'
            required
          />
        </div>

        <button
          type="submit"
          className='w-max flex items-center gap-2 bg-[#1e3a8a] hover:bg-[#1e40af] text-white text-sm px-10 py-3 rounded-full cursor-pointer transition-all'
        >
          Submit <img src={arrow_icon} alt="arrow" className='w-4' />
        </button>
      </motion.form>
    </motion.div>
  );
};

export default Contact;