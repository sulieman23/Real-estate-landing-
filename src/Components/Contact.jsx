import React from "react";
import { motion } from "framer-motion";

function Contact() {
  return (
    <div
      className="text-center p-6 py-20 lg:px-32 w-full overflow-hidden"
      id="Contact"
    >
      {/* Animation */}
      <motion.h1
        className="text-2xl sm:text-4xl font-bold mb-2 text-center"
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        Contact{" "}
        <span className="underline underline-offset-4 decoration-1 under font-light">
          With Us
        </span>
      </motion.h1>

      {/* Subtitle animation */}
      <motion.p
        className="text-gray-500 max-w-80 mx-auto text-center mb-8"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.7 }}
      >
        Ready to Make a Move? Let’s Build Your Future Together
      </motion.p>

      {/* Form */}
      <motion.form
        className="max-w-2xl mx-auto text-gray-600 pt-8"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 1 }}
      >
        <div className="flex flex-wrap">
          <motion.div
            className="w-full md:w-1/2 text-left"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            Your Name
            <input
              type="text"
              className="w-full border border-gray-300 rounded py-3 px-4 mt-2"
              name="Name"
              placeholder="Your Name"
              required
            />
          </motion.div>

          <motion.div
            className="w-full md:w-1/2 text-left md:pl-4"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            Your Email
            <input
              type="email"
              className="w-full border border-gray-300 rounded py-3 px-4 mt-2"
              name="Email"
              placeholder="Your Email"
              required
            />
          </motion.div>
        </div>

        <motion.div
          className="my-6 text-left"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          Message
          <textarea
            className="w-full border border-gray-300 rounded py-3 px-4 mt-3 h-48 resize-none"
            name="Message"
            placeholder="Message"
            required
          ></textarea>
        </motion.div>

        <motion.button
          type="submit"
          className="bg-blue-600 text-white py-2 px-12 mb-10 rounded cursor-pointer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Send Message
        </motion.button>
      </motion.form>
    </div>
  );
}

export default Contact;
