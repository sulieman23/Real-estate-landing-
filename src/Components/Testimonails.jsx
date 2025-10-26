import React from "react";
import { motion } from "framer-motion";
import { assets, testimonialsData } from "../assets/assets";

function Testimonials() {
  const cardVariant = {
    hidden: { opacity: 0, y: 40 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.15, duration: 0.6, ease: "easeOut" },
    }),
  };

  return (
    <div
      className="container mx-auto py-10 px-6 lg:px-32 w-full overflow-hidden"
      id="Testimonials"
    >
      <h1 className="text-2xl sm:text-4xl font-bold mb-2 text-center">
        Customer{" "}
        <span className="underline underline-offset-4 decoration-1 font-light">
          Testimonials
        </span>
      </h1>
      <p className="text-gray-500 max-w-80 mx-auto text-center mb-8">
        Real Stories from Those Who Found Home with Us
      </p>

      <div className="flex flex-wrap justify-center gap-8">
        {testimonialsData.map((testimonial, index) => (
          <motion.div
            key={index}
            className="max-w-[340px] border border-gray-100 shadow-lg rounded-xl px-9 py-11 text-center bg-white"
            variants={cardVariant}
            initial="hidden"
            whileInView="visible"
            custom={index}
            viewport={{ once: true }}
            whileHover={{ y: -10, scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            <motion.img
              className="w-20 h-20 rounded-full mx-auto mb-4"
              src={testimonial.image}
              alt={testimonial.alt}
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.3 }}
            />
            <h2 className="text-lg font-semibold">{testimonial.name}</h2>
            <p className="text-sm text-gray-500 mb-4">{testimonial.title}</p>
            <div className="flex justify-center gap-1 text-red-500 mb-4">
              {Array.from({ length: testimonial.rating }, (_, i) => (
                <img src={assets.star_icon} key={i} alt="star" />
              ))}
            </div>
            <p className="text-gray-600 mt-4 italic">
              "{testimonial.text}"
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default Testimonials;
