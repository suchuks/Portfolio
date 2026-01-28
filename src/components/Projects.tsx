"use client";
i"use client";
import React, { useRef } from "react";
import { motion, useInView, Variants } from "framer-motion";
import Image from "next/image";

const projects = [
  { id: 1, title: "ELMI PORTAL", image: "/logo.svg" },
  { id: 2, title: "PORTFOLIO WEBSITE", image: "/success-logo.png" },
  { id: 3, title: "VEST", image: "/logoproduct.svg" },
  { id: 4, title: "SUCCESS SHIPPING VENTURES", image: "/logoproduct2.svg" },
];

// Container animation with staggered children
const containerVariants: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.3,
    },
  },
};

// Card animation optimized for TypeScript + Framer Motion
const cardVariants: Variants = {
  hidden: { opacity: 0, scale: 0.6 },
  show: {
    opacity: 1,
    scale: 1,
    transition: {
      type: "spring", // spring type only uses stiffness/damping
      stiffness: 150,
      damping: 15,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.6,
    transition: {
      type: "spring",
      stiffness: 150,
      damping: 15,
    },
  },
};

const Projects: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section
      id="projects"
      className="w-full bg-gray-900 py-[6em] px-4 md:px-8 lg:px-10 text-gray-100"
    >
      {/* Title */}
      <motion.h2
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ amount: 0.4, once: true }}
        transition={{ duration: 0.6 }}
        className="text-3xl sm:text-4xl font-bold text-blue-500 text-center mb-12 sm:mb-16"
      >
        My Projects
      </motion.h2>

      {/* Cards Container */}
      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "show" : "hidden"}
        className="flex flex-col gap-8 sm:gap-10 max-w-md mx-auto"
      >
        {projects.map((project) => (
          <motion.div
            key={project.id}
            variants={cardVariants}
            initial="hidden"
            whileInView="show"
            exit="exit"
            viewport={{ amount: 0.3, once: true }}
            className="bg-gray-800 rounded-2xl p-7 sm:p-8 text-center shadow-lg hover:shadow-2xl transition-all w-full"
          >
            <Image
              src={project.image}
              alt={project.title}
              width={100}
              height={100}
              className="mx-auto mb-4 sm:mb-6"
            />

            <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">
              {project.title}
            </h3>

            <button className="px-5 py-2 sm:px-6 sm:py-3 bg-blue-600 rounded-lg font-semibold hover:bg-blue-500 transition-colors text-sm sm:text-base">
              View Project
            </button>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Projects;

