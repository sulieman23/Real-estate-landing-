import React from "react";
import { assets } from "../assets/assets";
import { motion } from "framer-motion";

function Footer() {
  return (
    <motion.footer
      className="pt-16 px-6 md:px-20 lg:px-32 bg-gray-900 w-full text-gray-300 overflow-hidden"
      id="Footer"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="container mx-auto flex flex-col md:flex-row justify-between gap-12">
        <div className="w-full md:w-1/3">
          <img src={assets.logo_dark} alt="Logo" className="w-32 mb-4" />
          <p className="text-gray-400 text-sm leading-6">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text.
          </p>
        </div>

        <div className="w-full md:w-1/4">
          <h3 className="text-white text-lg font-bold mb-4">Company</h3>
          <ul className="space-y-3">
            <li>
              <a href="#Home" className="hover:text-white duration-200">
                Home
              </a>
            </li>
            <li>
              <a href="#About" className="hover:text-white duration-200">
                About us
              </a>
            </li>
            <li>
              <a href="#Contact" className="hover:text-white duration-200">
                Contact us
              </a>
            </li>
            <li>
              <a href="#Privacy" className="hover:text-white duration-200">
                Privacy policy
              </a>
            </li>
          </ul>
        </div>

        <div className="w-full md:w-1/3">
          <h3 className="text-white text-lg font-bold mb-4">
            Subscribe to our newsletter
          </h3>
          <p className="text-gray-400 text-sm mb-4">
            The latest news, articles, and resources, sent to your inbox weekly.
          </p>
          <form className="flex items-center bg-gray-800 rounded-lg overflow-hidden">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 bg-transparent py-3 px-4 text-sm outline-none text-gray-200 placeholder-gray-500"
              required
            />
            <button
              type="submit"
              className="bg-blue-600 text-white px-5 py-3 text-sm font-medium hover:bg-blue-700 duration-200"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-gray-500 text-sm">
        Copyright © 2024 <span className="text-white font-semibold">GreatStack</span>. All
        Rights Reserved.
      </div>
    </motion.footer>
  );
}

export default Footer;
