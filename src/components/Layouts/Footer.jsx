"use client";

import { motion } from "framer-motion";
import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="w-full bg-gray-900 text-gray-300 pt-[6em] md:px-[3em] px-5 lg:px-[5em]" id="footer">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-start">
        {/* Intro */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold text-blue-500 mb-3">Success</h3>
          <p className="text-gray-400 py-[1em]">
            Crafting responsive, modern, and engaging websites with React, Next.js,
            and Tailwind CSS.
          </p>
        </motion.div>

        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <h4 className="text-xl font-semibold text-blue-500 mb-3">Quick Links</h4>
          <ul className="space-y-2 py-[1em]">
            <li><a href="#top" className="hover:text-blue-400 text-start transition">Home</a></li>
            <li><a href="#about" className="hover:text-blue-400 text-start transition">About</a></li>
            <li><a href="#services" className="hover:text-blue-400 text-start transition">Services</a></li>
            <li><a href="#projects" className="hover:text-blue-400 text-start transition">Projects</a></li>
            <li><a href="#contact" className="hover:text-blue-400 text-start transition">Contact</a></li>
          </ul>
        </motion.div>

        {/* Social Media */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <h4 className="text-xl font-semibold text-blue-500 mb-3">Follow Me</h4>
          <div className="flex sm:flex-row gap-[2em]">                        
            <motion.a
              href="https://twitter.com/"
              target="_blank"
              whileHover={{ scale: 1.2, rotate: 5 }}
              className="text-white hover:text-blue-500 transition p-4 rounded-full border-white border hover:bg-[#a5a5a5] hover:text-black transition "
            >
              <FaTwitter size={22} />
            </motion.a>
            <motion.a
              href="https://facebook.com/"
              target="_blank"
              whileHover={{ scale: 1.2, rotate: -5 }}
              className="text-white hover:text-blue-600 transition p-4 rounded-full border-white border hover:bg-[#a5a5a5] hover:text-black transition"
            >
              <FaFacebook size={22} />              
            </motion.a>
            <motion.a
              href="https://linkedin.com/"
              target="_blank"
              whileHover={{ scale: 1.2, rotate: -5 }}
              className="text-white hover:text-gray-500 transition p-4 rounded-full border-white border hover:bg-[#a5a5a5] hover:text-black transition"
            >
              <FaLinkedin size={22} />              
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Bottom Bar */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.6 }}
        viewport={{ once: true }}
        className="border-t border-gray-700 text-center mt-13
         py-[2em]"
      >
        <p className='mt-10'> &copy; {new Date().getFullYear()} Success. <span className="text-blue-500"> All rights reserved. </span></p>
      </motion.div>
    </footer>
  );
};

export default Footer;


// "use client";

// import React, { useRef } from "react";
// import { motion, useInView } from "framer-motion";
// import { FaBlog, FaReact, FaLaptop } from "react-icons/fa";

// const projects = [
//   {
//     title: "Portfolio Website",
//     desc: "A modern and responsive portfolio built with Next.js and Tailwind CSS.",
//     icon: <FaLaptop size={40} className="text-blue-500" />,
//     image: "/website1.avif",
//     link: "#",
//   },
//   {
//     title: "E-Commerce App",
//     desc: "An online store with product filtering, cart system, and payment integration.",
//     icon: <FaReact size={40} className="text-cyan-400" />,
//     image: "/website6.avif",
//     link: "#",
//   },
//   {
//     title: "Blog Platform",
//     desc: "A blogging app with authentication, comments, and markdown editor.",
//     icon: <FaBlog size={40} className="text-green-500" />,
//     image: "/website3.avif",
//     link: "#",
//   },
// ];

// const cardVariants = {
//   hidden: { opacity: 0, y: 50 },
//   visible: (i: number) => ({
//     opacity: 1,
//     y: 0,
//     transition: { delay: i * 0.2, duration: 0.6 },
//   }),
// };

// const Projects = () => {
//   const ref = useRef(null);
//   const isInView = useInView(ref, { once: true, amount: 0.3 });

//   return (
//     <section
//       id="projects"
//       className="w-full bg-gray-900 py-[6em] text-gray-900 px-[5em] md:px-[6em] lg:px-[2em]"
//     >
//       <motion.h2
//         initial={{ opacity: 0, y: -30 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6 }}
//         viewport={{ once: true }}        
//         className="text-4xl font-bold text-blue-500 text-center mb-12"
//       >
//         My Projects
//       </motion.h2>

//     <div className="w-full mx-auto grid grid-cols-1 md:grid-cols-1 lg:grid-cols-3 gap-10">
//         {projects.map((project, i) => (
//           <motion.div
//             key={i}
//             custom={i}
//             variants={cardVariants}
//             initial="hidden"
//             animate={isInView ? "visible" : "hidden"}
//             exit="exit"
//             whileInView="visible"
//             className="bg-gray-800 rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition"
//           >
//             <img
//               src={project.image}
//               alt={project.title}
//               className="w-full h-48 object-cover"
//             />
//             <div className="p-6">
//               <div className="mb-3 m-2">{project.icon}</div>
//               <h3 className="text-xl text-blue-500 font-semibold mb-2">{project.title}</h3>
//               <p className="text-gray-600 mb-4">
//                 {project.desc}
//               </p>
//               <a
//                 href={project.link}
//                 target="_blank"
//                 className="inline-block px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-500 transition"
//               >
//                 View Project
//               </a>
//             </div>
//           </motion.div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default Projects;


// // use client';

// // import { Swiper, SwiperSlide } from 'swiper/react';
// // import { Pagination, Navigation, EffectFlip } from 'swiper/modules';
// // import 'swiper/css';
// // import 'swiper/css/effect-flip';
// // import 'swiper/css/pagination';
// // import 'swiper/css/navigation';

// // const FlipSlider = () => {
// //   return (
// //     <div className="w-full max-w-sm h-[400px] mx-auto">
// //       <Swiper
// //         effect="flip"
// //         grabCursor={true}
// //         modules={[EffectFlip, Pagination, Navigation]}
// //         pagination={{ clickable: true }}
// //         loop={true}
// //         autoplay={{
// //           delay: 3000,
// //           disableOnInteraction: false,
// //         }}
// //         navigation
// //         className="w-full h-full mt-20"
// //       >
// //         {/* Slide 1 */}
// //         <SwiperSlide className="w-64">
// //           <div className="bg-blue-600 text-white h-full rounded-xl flex flex-col items-center justify-center p-4 shadow-xl">
// //             <h2 className="text-2xl font-bold mb-2">Welcome</h2>
// //             <p>This is the first card with a simple message.</p>
// //           </div>
// //         </SwiperSlide>

// //         {/* Slide 2 */}
// //         <SwiperSlide className="w-64">
// //           <div className="bg-green-500 text-white h-full rounded-xl flex flex-col items-center justify-center p-4 shadow-xl">
// //             <h2 className="text-2xl font-bold mb-2">Action Slide</h2>
// //             <button className="bg-white text-green-600 px-4 py-2 rounded hover:bg-gray-100 transition">
// //               Click Me
// //             </button>
// //           </div>
// //         </SwiperSlide>

// //         {/* Slide 3 */}
// //         <SwiperSlide className="w-64">
// //           <div className="bg-gradient-to-br from-purple-600 to-pink-500 text-white h-full rounded-xl flex flex-col items-center justify-center p-4 shadow-xl">
// //             <h2 className="text-2xl font-bold mb-2">Motivational Quote</h2>
// //             <p className="italic text-center">"Success is not final, failure is not fatal."</p>
// //           </div>
// //         </SwiperSlide>

// //         {/* Slide 4 */}
// //         <SwiperSlide className="w-64">
// //           <div className="bg-gradient-to-br from-green-600 to-blue-500 text-white h-full rounded-xl flex flex-col items-center justify-center p-4 shadow-xl">
// //             <h2 className="text-2xl font-bold mb-2">Motivational Quote</h2>
// //             <p className="italic text-center">"Success is not final, failure is not fatal."</p>
// //           </div>
// //         </SwiperSlide>

// //         {/* Slide 5 */}
// //         <SwiperSlide className="w-64">
// //           <div className="bg-gradient-to-br from-blue-600 to-orange-500 text-white h-full rounded-xl flex flex-col items-center justify-center p-4 shadow-xl">
// //             <h2 className="text-2xl font-bold mb-2">Motivational Quote</h2>
// //             <p className="italic text-center">"Success is not final, failure is not fatal."</p>
// //           </div>
// //         </SwiperSlide>

// //         {/* Slide 6 */}
// //         <SwiperSlide className="w-64">
// //           <div className="bg-yellow-500 text-gray-900 h-full rounded-xl flex flex-col items-center justify-center p-4 shadow-xl">
// //             <h2 className="text-2xl font-bold mb-2">Final Slide</h2>
// //             <p>Thanks for viewing the slider!</p>
// //           </div>
// //         </SwiperSlide>
// //       </Swiper>
// //     </div>
// //   );
// // };

// // export default FlipSlider;
