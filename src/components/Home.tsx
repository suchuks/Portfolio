// "use client";

// import { motion } from "framer-motion";

// const Home = () => {
//   return (
//     <section
//       id="top"
//       className="min-h-screen flex flex-col items-center justify-center text-center px-6 bg-gradient-to-b from-blue-900 to-black text-white"
//     >
//       <motion.h1
//         initial={{ opacity: 0, y: -40 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.8 }}
//         viewport={{ once: false }}
//         className="text-5xl font-bold mb-4"
//       >
//         Welcome to My Portfolio 🚀
//       </motion.h1>

//       <motion.p
//         initial={{ opacity: 0, y: 40 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.8, delay: 0.2 }}
//         viewport={{ once: false }}
//         className="text-lg max-w-2xl mb-8 text-gray-300"
//       >
//         I’m Success, a passionate Frontend Developer with expertise in
//         <span className="text-blue-400"> Next.js</span>,
//         <span className="text-blue-400"> React</span>, and
//         <span className="text-blue-400"> Tailwind CSS</span>. Let's build
//         modern, responsive, and interactive web experiences together.
//       </motion.p>

//       <motion.a
//         href="#about"
//         whileHover={{ scale: 1.1 }}
//         viewport={{ once: false }}
//         className="px-6 py-3 bg-blue-600 rounded-full font-semibold hover:bg-blue-500 transition"
//       >
//         Learn More
//       </motion.a>
//     </section>
//   );
// };

// export default Home;


"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import {
  containerVariants,
  itemVariants,
  imageVariants,
  buttonVariants,
} from "@/lib/motionVariants";
import { FaGithub, FaWhatsapp, FaLinkedin, } from "react-icons/fa";
import { Typewriter } from "react-simple-typewriter";

const Home = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section
      ref={ref}
      id="home"
      className="min-h-screen flex items-center justify-center py-[4em] lg:py-[6em] md:py-[6em] px-4 md:px-[1em] lg:px-[2em] xl:px-[5em] 2xl:px-[15em] bg-gradient-to-b from-blue-900 to-black text-white"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center w-full"
      >
        {/* LEFT SIDE — TEXT */}
        <div className="flex flex-col text-left">
          <motion.h3
            variants={itemVariants}
            className="text-xl text-blue-500 mb-2"
          >
            Hi, I'm
          </motion.h3>

          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-6xl text-white font-bold mb-4"
          >
            Success
          </motion.h1>

          {/* 🔥 TYPING EFFECT HERE */}
          <div className="flex">
            <motion.h1
              variants={itemVariants}
              className="text-2xl md:text-3xl mt-1 text-blue-500 font-bold mb-4"
            >
              A
            </motion.h1>

            <motion.h2
              variants={itemVariants}
              className="text-3xl md:text-4xl mx-2  mb-6 h-10"
            >
              <Typewriter
                words={[
                  "Frontend Developer",
                  "UI Designer",
                  "Web Developer",
                  "React Developer",
                  "Next.js Developer",
                ]}
                loop={true}
                cursor
                typeSpeed={70}
                deleteSpeed={50}
                delaySpeed={1500}
              />
            </motion.h2>
          </div>

          <motion.p
            variants={itemVariants}
            className="text-lg max-w-xl text-gray-300 mb-8"
          >
            I create modern, responsive and interactive web experiences using{" "}
            <span className="text-blue-400">Next.js</span>,{" "}
            <span className="text-blue-400">React</span> and{" "}
            <span className="text-blue-400">Tailwind CSS</span>.  
            Let’s bring ideas to life together!
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.1, delay: 9 }}
            viewport={{ once: true }}
          >
            <div className="flex sm:flex-row gap-[2em] mb-8">                        
              <motion.a
                href="https://wa.me/23412397471?text=Hi%20Success!%20I%20would%20love%20to%20connect%20With%20u."
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, rotate: 360 }}
                className="text-white hover:text-green-400 transition-900 p-4 rounded-full border-white border hover:bg-[#ffffff] transition-900"
              >
                <FaWhatsapp size={22} />
              </motion.a>
              <motion.a
                href="https://linkedin.com/in/your-profile"
                target="_blank"
                whileHover={{ scale: 1.2, rotate: 360 }}
                className="text-white hover:text-blue-500 transition-900 p-4 rounded-full border-white border hover:bg-[#ffffff] transition-900"
              >
                <FaLinkedin size={22} />              
              </motion.a>
              <motion.a
                href="https://github.com/your-username"
                target="_blank"
                whileHover={{ scale: 1.2, rotate: 360 }}
                className="text-white hover:text-gray-500 transition-900 p-4 rounded-full border-white border hover:bg-[#ffffff] transition-900"
              >
                <FaGithub size={22} />              
              </motion.a>                                      
            </div>
          </motion.div>

          <motion.a
            variants={buttonVariants}
            className="px-6 py-3 bg-blue-600 rounded-lg cursor-pointer font-semibold hover:bg-blue-500 transition w-fit"
          >
            Download CV
          </motion.a>
        </div>

        {/* RIGHT — IMAGE */}
        <motion.div
          variants={imageVariants}
          className="flex lg:justify-end sm:justify-center m-5"
        >
          <div className="relative w-80 h-100 md:w-70 md:h-100 rounded-lg overflow-hidden border-2 border-blue-600 shadow-xl">
            <Image
              src="/success.jpg"
              alt="Success Image"
              fill
              className="object-cover"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Home;


