import React, { useState, useEffect, useRef } from "react";
import { assets, projectsData } from "../assets/assets";
import { motion } from "framer-motion";

function Projects() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsToShow, setCardsToShow] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef(null);

  const updateCardsToShow = () => {
    if (window.innerWidth < 640) {
      setCardsToShow(1); 
    } else if (window.innerWidth < 1024) {
      setCardsToShow(2); 
    } else {
      setCardsToShow(4); 
    }
  };

  useEffect(() => {
    updateCardsToShow();
    window.addEventListener("resize", updateCardsToShow);
    return () => window.removeEventListener("resize", updateCardsToShow);
  }, []);

  const nextProject = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === projectsData.length - cardsToShow ? 0 : prevIndex + 1
    );
  };

  const prevProject = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? projectsData.length - cardsToShow : prevIndex - 1
    );
  };

  useEffect(() => {
    if (!isPaused) {
      intervalRef.current = setInterval(nextProject, 4000);
    }
    return () => clearInterval(intervalRef.current);
  }, [isPaused, cardsToShow]);

  const cardVariant = {
    hidden: { opacity: 0, y: 40 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.15, duration: 0.8, ease: "easeOut" },
    }),
  };

  return (
    <div
      className="container mx-auto py-4 pt-20 px-6 md:px-20 lg:px-32 my-20 w-full overflow-hidden"
      id="Projects"
    >
      <h1 className="text-2xl sm:text-4xl font-bold mb-2 text-center">
        Projects{" "}
        <span className="underline underline-offset-4 decoration-1 font-light">
          Completed
        </span>
      </h1>
      <p className="text-gray-500 max-w-80 text-center mb-8 mx-auto">
        Building Legacies - Explore Our Portfolio
      </p>

      <div className="flex justify-end items-center mb-8">
        <button
          onClick={prevProject}
          className="p-3 bg-gray-300 rounded mr-2 hover:bg-gray-400 transition"
          aria-label="Previous Project"
        >
          <img src={assets.left_arrow} alt="Previous" />
        </button>
        <button
          onClick={nextProject}
          className="p-3 bg-gray-300 rounded hover:bg-gray-400 transition"
          aria-label="Next Project"
        >
          <img src={assets.right_arrow} alt="Next" />
        </button>
      </div>

      <div
        className="overflow-hidden"
        onMouseEnter={() => setIsPaused(true)} 
        onMouseLeave={() => setIsPaused(false)} 
      >
        <motion.div
          className="flex gap-8"
          style={{
            transform: `translateX(-${(currentIndex * 100) / cardsToShow}%)`,
          }}
          transition={{ duration: 1, ease: "easeInOut" }}
        >
          {projectsData.map((project, index) => (
            <motion.div
              key={index}
              className="relative flex-shrink-0 w-full sm:w-1/2 lg:w-1/4"
              variants={cardVariant}
              initial="hidden"
              whileInView="visible"
              custom={index % cardsToShow}
              viewport={{ once: true }}
            >
              <motion.img
                className="w-full h-auto mb-12 rounded-lg shadow-md"
                src={project.image}
                alt={project.title}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              />
              <div className="absolute left-0 right-0 bottom-0 flex justify-center">
                <motion.div
                  className="inline-block bg-white w-3/4 px-4 py-2 shadow-md rounded-md"
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.3 }}
                >
                  <h2 className="text-xl font-semibold text-gray-800">
                    {project.title}
                  </h2>
                  <p className="text-gray-500 text-sm">
                    {project.price} <span>|</span> {project.location}
                  </p>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

export default Projects;
