import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { assets } from "../assets/assets";

export default function Navbar() {
  const [showMobilemenu, setShowMobilemenu] = useState(false);

  useEffect(() => {
    document.body.style.overflow = showMobilemenu ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [showMobilemenu]);

  const menuItems = ["Home", "About", "Project", "Testimonials"];

  return (
    <div className="absolute top-0 left-0 w-full z-50">
      <div className="container mx-auto flex justify-between items-center px-7 py-4 md:px-20 lg:px-32 bg-transparent relative z-50">
        <motion.img
          src={assets.logo}
          alt=""
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative z-50"
        />

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 text-white ml-1 relative z-40">
          {menuItems.map((item, index) => (
            <motion.li
              key={item}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 + index * 0.2 }}
            >
              <a
                href={`#${item}`}
                className="cursor-pointer hover:text-gray-400 transition-colors duration-500 font-medium"
              >
                {item}
              </a>
            </motion.li>
          ))}
        </ul>

        <motion.a
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.2, ease: "easeOut" }}
          className="hidden md:inline-flex group relative z-50 items-center overflow-hidden rounded-sm bg-white px-8 py-3 text-indigo-600 focus:ring-3 focus:outline-hidden"
          href="#"
        >
          <span className="absolute -end-full transition-all group-hover:end-4">
            <svg
              className="size-5 shadow-sm rtl:rotate-180"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </span>
          <span className="text-sm font-medium transition-all group-hover:me-4">
            Sign Up
          </span>
        </motion.a>

        {/* Menu Icon */}
        <img
          onClick={() => setShowMobilemenu((prev) => !prev)}
          src={assets.menu_icon}
          className="md:hidden w-7 cursor-pointer relative z-50"
          alt=""
        />
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden fixed top-0 right-0 bottom-0 w-full bg-white z-[60] transition-all ${
          showMobilemenu ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex justify-end p-6 cursor-pointer">
          <img
            onClick={() => setShowMobilemenu(false)}
            src={assets.cross_icon}
            className="w-6"
            alt=""
          />
        </div>

        <ul className="flex flex-col items-center gap-4 mt-5 px-5 text-lg font-medium text-gray-800">
          {menuItems.map((item) => (
            <motion.a
              key={item}
              onClick={() => setShowMobilemenu(false)}
              href={`#${item}`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="px-4 py-2 rounded-full inline-block hover:text-[#33CCCC] transition"
            >
              {item}
            </motion.a>
          ))}
        </ul>
      </div>
    </div>
  );
}
