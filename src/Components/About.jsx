import React, { useRef } from "react";
import { assets } from "../assets/assets";
import { motion, useInView } from "framer-motion";
import CountUp from "react-countup";

function AnimatedCount({ end }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true }); 
  return (
    <span ref={ref}>
      {inView ? <CountUp start={0} end={end} duration={2} /> : 0}+
    </span>
  );
}

function About() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 50 },
    visible: (delay = 0) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, delay },
    }),
  };

  return (
    <div
      className="flex flex-col items-center justify-center container mx-auto p-14 md:px-20 lg:px-32 w-full overflow-hidden"
      id="About"
    >
      {/* Header */}
      <motion.h1
        initial="hidden"
        whileInView="visible"
        variants={fadeInUp}
        className="text-2xl sm:text-4xl font-bold mb-2"
      >
        About{" "}
        <span className="underline underline-offset-4 decoration-1 font-light">
          Our Brand
        </span>
      </motion.h1>

      <motion.p
        initial="hidden"
        whileInView="visible"
        variants={fadeInUp}
        custom={0.2}
        className="text-gray-500 max-w-80 text-center mb-8"
      >
        Passionate About Properties, Dedicated to Your Vision
      </motion.p>

      <div className="flex flex-col md:flex-row items-center md:items-start md:gap-20">
        {/* Image Section */}
        <motion.img
          src={assets.brand_img}
          className="w-full sm:w-1/2 max-w-lg"
          alt="Brand"
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        />

        {/* Text + Stats Section */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={fadeInUp}
          custom={0.3}
          className="flex flex-col items-center md:items-start mt-10 text-gray-700"
        >
          <div className="grid grid-cols-2 gap-6 md:gap-10 w-full">
            <motion.div variants={fadeInUp} custom={0.4}>
              <p className="text-4xl font-medium text-gray-800">
                <AnimatedCount end={10} />
              </p>
              <p>Years of Excellence</p>
            </motion.div>

            <motion.div variants={fadeInUp} custom={0.5}>
              <p className="text-4xl font-medium text-gray-800">
                <AnimatedCount end={12} />
              </p>
              <p>Projects Completed</p>
            </motion.div>

            <motion.div variants={fadeInUp} custom={0.6}>
              <p className="text-4xl font-medium text-gray-800">
                <AnimatedCount end={20} />
              </p>
              <p>Mn. Sq. Ft Delivered</p>
            </motion.div>

            <motion.div variants={fadeInUp} custom={0.7}>
              <p className="text-4xl font-medium text-gray-800">
                <AnimatedCount end={25} />
              </p>
              <p>Ongoing Projects</p>
            </motion.div>
          </div>

          <motion.p
            variants={fadeInUp}
            custom={0.8}
            className="my-10 max-w-lg leading-relaxed"
          >
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque,
            sapiente debitis expedita maiores excepturi aperiam. Fugiat
            asperiores totam autem? Aperiam provident dignissimos consequuntur
            sapiente, error facilis? Nobis minus similique minima?
          </motion.p>

          {/* Button */}
          <motion.button
            variants={fadeInUp}
            custom={0.9}
            className="bg-blue-600 text-white px-8 py-2 rounded cursor-pointer hover:bg-blue-700 transition"
          >
            Learn More
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}

export default About;
