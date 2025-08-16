// src/pages/Home.jsx
import React from "react";
import {
  FaYoutube,
  FaInstagram,
  FaFacebookF,
  FaTwitter,
  FaPinterest,
} from "react-icons/fa";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import About from '../components/About'
import Featured from "../components/Featured";
import Instgram from "../components/Instgram"

const socialIcons = [
  { icon: <FaYoutube />, link: "#" },
  { icon: <FaInstagram />, link: "#" },
  { icon: <FaFacebookF />, link: "#" },
  { icon: <FaTwitter />, link: "#" },
  { icon: <FaPinterest />, link: "#" },
];

const Home = () => {
  return (
    <>
      <Navbar />
      <div
        className="w-full min-h-screen flex flex-col items-center bg-cover bg-center bg-fixed relative font-sans"
        style={{ backgroundImage: "url('/images/profile.avif')" }}
      >
        {/* No White Overlay — background stays as it is */}

        {/* Main Content */}
        <div className="relative z-10 w-full flex flex-col items-center">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mt-28 md:mt-36 px-4"
          >
            <h1 className="text-5xl md:text-6xl font-extrabold mb-6 text-black drop-shadow-md">
              Wink, Smile & Shine!
            </h1>
            <div className="flex justify-center gap-6 text-2xl md:text-3xl text-black drop-shadow-sm">
              {socialIcons.map((item, index) => (
                <a
                  key={index}
                  href={item.link}
                  className="hover:text-pink-500 transition-colors duration-300"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Main Cards Row */}
          <div className="flex flex-col md:flex-row items-stretch justify-center gap-8 px-4 md:px-20 mt-12 w-full max-w-7xl">
            {/* Left Image */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex-1 max-w-[350px] rounded-2xl overflow-hidden shadow-xl border border-gray-200 min-h-[400px] bg-white"
            >
              <img
                src="/images/hairstyle.avif"
                alt="Hairstyle"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Center Info */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
              className=" bg-[#fde7aa] flex-1 max-w-[350px]  rounded-2xl p-10 flex flex-col items-center text-center shadow-xl min-h-[400px] justify-center"
            >
              <p className="text-gray-800 text-base mb-2">
                Makeup and Beauty Vlog By
              </p>
              <h2 className="text-3xl font-bold mb-4 text-black">
                Lea Roland
              </h2>
              <img
                src="/images/center.avif"
                alt="Profile"
                className="w-28 h-28 rounded-full border-4 border-pink-300 object-cover shadow-md mb-4"
              />
              <p className="text-gray-700 text-sm max-w-xs">
                Sharing beauty tips, hairstyle trends, and makeup secrets.
              </p>
            </motion.div>

            {/* Right Image */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex-1 max-w-[350px] rounded-2xl overflow-hidden shadow-xl border border-gray-200 min-h-[400px] bg-white"
            >
              <img
                src="/images/makeup.avif"
                alt="Makeup"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>

          {/* Bottom Section */}
          <div className="flex flex-col md:flex-row items-stretch justify-center gap-8 mt-12 px-4 md:px-20 pb-12 w-full max-w-6xl">
            {/* Hairstyle Card */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex-1 bg-[#fde7aa] rounded-2xl p-8 text-center shadow-lg transition-colors duration-300 min-h-[250px]"
            >
              <h3 className="font-bold text-2xl mb-4 text-black">Hairstyle</h3>
              <p className="text-gray-800 text-sm mb-6">
                I'm a paragraph. Click here to add your own text and edit me.
              </p>
              <button className="bg-pink-100 text-pink-700 px-6 py-3 rounded-full hover:bg-pink-200 transition font-semibold">
                New
              </button>
            </motion.div>

            {/* Center Bee Card */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex-1 bg-gradient-to-tr from-yellow-100 via-pink-100 to-purple-100 rounded-2xl p-8 flex items-center justify-center shadow-lg min-h-[250px]"
            >
             <h1>Yehooo</h1>
            </motion.div>

            {/* Makeup Card */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex-1 bg-[#fde7aa] rounded-2xl p-8 text-center shadow-lg transition-colors duration-300 min-h-[250px]"
            >
              <h3 className="font-bold text-2xl mb-4 text-black">Makeup</h3>
              <p className="text-gray-800 text-sm mb-6">
                I'm a paragraph. Click here to add your own text and edit me.
              </p>
              <button className="bg-pink-100 text-pink-700 px-6 py-3 rounded-full hover:bg-pink-200 transition font-semibold">
                Popular
              </button>
            </motion.div>
          </div>
        </div>
      </div>

      <About />
      <Featured/>
      <Instgram/>
    </>
  );
};

export default Home;
