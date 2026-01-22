// "use client";

// import { motion } from "framer-motion";

// const About = () => {
//   return (
//     <section
//       id="about"
//       className="min-h-screen py-20 bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white px-6"
//     >
//       <motion.h2
//         initial={{ opacity: 0, y: -30 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6 }}
//         viewport={{ once: false }}
//         className="text-4xl font-bold text-center mb-12"
//       >
//         About Me
//       </motion.h2>

//       <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
//         <motion.img
//           src="/success.jpg"
//           alt="Profile"
//           initial={{ opacity: 0, scale: 0.8 }}
//           whileInView={{ opacity: 1, scale: 1 }}
//           transition={{ duration: 0.8 }}
//           viewport={{ once: false }}
//           className="rounded-2xl shadow-lg"
//         />

//         <motion.div
//           initial={{ opacity: 0, x: 50 }}
//           whileInView={{ opacity: 1, x: 0 }}
//           transition={{ duration: 0.8, delay: 0.2 }}
//           viewport={{ once: false }}
//         >
//           <p className="mb-6 leading-relaxed">
//             Hi, I’m <span className="font-bold">Success</span> 👋. I specialize
//             in crafting visually stunning and user-friendly websites. My goal is
//             to bridge the gap between design and functionality, ensuring every
//             project looks amazing while delivering a seamless user experience.
//           </p>
//           <p className="mb-6 leading-relaxed">
//             Over the past few years, I’ve built projects ranging from **landing
//             pages** to **complex web applications**, always focusing on clean
//             code and modern design principles.
//           </p>
//           <ul className="space-y-2">
//             <li>✅ Skilled in **React & Next.js**</li>
//             <li>✅ Strong eye for **UI/UX design**</li>
//             <li>✅ Experienced with **API integration**</li>
//             <li>✅ Love learning and exploring **new tech**</li>
//           </ul>
//         </motion.div>
//       </div>
//     </section>
//   );
// };

// export default About;


"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { FaCheck } from "react-icons/fa";
import { containerVariants, itemVariants, fadeInLeft, fadeInRight } from "@/lib/motionVariants";

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section ref={ref} id="about" className="w-full pt-[6em] px-5 md:px-[2em] lg:px-[1em] xl:px-[5em] 2xl:px-[30em] bg-gradient-to-b from-black to-gray-900 overflow-hidden">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        exit="exit"
        className="flex flex-col items-center"
      >
        <motion.h2 variants={itemVariants} className="text-3xl font-semibold text-blue-500 mb-6">
          About Me
        </motion.h2>

        <div className="flex flex-col md:flex-row md:gap-[4em] gap-[8em]">
          <motion.div variants={fadeInLeft}>
            <Image src="/success.jpg" alt="About" width={800} height={700} className="border-2 border-blue-600 rounded-lg lg:w-200 xl:w-200 2xl:w-150 md:w-500 shadow" />
          </motion.div>

          <motion.h6 variants={fadeInRight} className="text-white text-lg">
            <p className="mb-6 leading-relaxed">
             Hi, I'm <span className="font-bold">Success</span> 👋. I specialize
             in crafting visually stunning and user-friendly websites. My goal is
             to bridge the gap between design and functionality, ensuring every
             project looks amazing while delivering a seamless user experience.
           </p>
           <p className="mb-6 leading-relaxed">
             Over the past few years, I've built projects ranging from **landing
             pages** to **complex web applications**, always focusing on clean
             code and modern design principles.
           </p>
           <ul className="space-y-2">
             <li className="flex"><p className="text-blue-600 m-[6px]"><FaCheck size={18} /></p>Skilled in **React & Next.js**</li>
             <li className="flex"><p className="text-blue-600 m-[6px]"><FaCheck size={18} /></p>Strong eye for **UI/UX design**</li>
             <li className="flex"><p className="text-blue-600 m-[6px]"><FaCheck size={18} /></p>Experienced with **API integration**</li>
             <li className="flex"><p className="text-blue-600 m-[6px]"><FaCheck size={18} /></p>Love learning and exploring **new tech**</li>
           </ul>
          </motion.h6>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
