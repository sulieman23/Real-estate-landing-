import React from "react";
import Navbar from "./Navbar";
import { motion } from "framer-motion";

function Header() {
  return (
    <div
      className="min-h-screen mb-4 bg-cover bg-center flex items-center w-full overflow-hidden relative"
      style={{ backgroundImage: "url('/header_img.png')" }}
      id="Header"
    >
      <div className="absolute inset-0 bg-black/40"></div>

      <Navbar />

      <div className="container relative z-10 text-center py-4 px-6 md:px-20 lg:px-32 text-white">
        <motion.h2
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
          className="text-5xl sm:text-6xl md:text-[85px] inline-block max-w-3xl font-semibold pt-20"
        >
          Explore homes that fit your dreams
        </motion.h2>

        <div className="space-x-6 mt-16 flex justify-center">
          <motion.a
            href="#Projects"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
            className="border border-white px-8 py-3 rounded hover:bg-white hover:text-black transition"
          >
            Projects
          </motion.a>

          <motion.a
            href="#Contact"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.9, ease: "easeOut" }}
            className="bg-blue-500 px-8 py-3 rounded hover:bg-blue-600 transition"
          >
            Contact Us
          </motion.a>
        </div>
      </div>
    </div>
  );
}

export default Header;
