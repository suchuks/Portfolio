// "use client";

// import { motion } from "framer-motion";
// import { Code, Monitor, Smartphone } from "lucide-react";

// const cardVariants = {
//   hidden: { opacity: 0, y: 40 },
//   visible: (i) => ({
//     opacity: 1,
//     y: 0,
//     transition: { delay: i * 0.2, duration: 0.6 },
//   }),
// };

// const Services = () => {
//   const services = [
//     {
//       icon: <Monitor size={40} />,
//       title: "Web Development",
//       desc: "Building fast, responsive, and modern websites with React, Next.js, and Tailwind.",
//     },
//     {
//       icon: <Smartphone size={40} />,
//       title: "Mobile-Friendly Design",
//       desc: "Creating designs that look great on all devices—desktop, tablet, and mobile.",
//     },
//     {
//       icon: <Code size={40} />,
//       title: "API Integration",
//       desc: "Connecting apps to powerful APIs to create dynamic and interactive experiences.",
//     },
//   ];

//   return (
//     <section
//       id="services"
//       className="min-h-screen py-20 bg-white dark:bg-gray-800 text-gray-900 dark:text-white px-6"
//     >
//       <motion.h2
//         initial={{ opacity: 0, y: -30 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6 }}
//         viewport={{ once: false }}
//         className="text-4xl font-bold text-center mb-12"
//       >
//         My Services
//       </motion.h2>

//       <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">
//         {services.map((service, i) => (
//           <motion.div
//             key={i}
//             custom={i}
//             variants={cardVariants}
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: false }}
//             className="p-8 bg-gray-100 dark:bg-gray-900 rounded-2xl shadow-lg text-center hover:shadow-2xl transition"
//           >
//             <div className="mb-4 text-blue-600 text-center mx-auto">{service.icon}</div>
//             <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
//             <p className="text-gray-600 dark:text-gray-300">{service.desc}</p>
//           </motion.div>
//         ))}
//       </div>
//     </section>
//   );
// };
// janenwosu89
// export default Services;


"use client";
import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Monitor, Smartphone, RadioReceiver, RadioTower, Globe, LucideComputer } from "lucide-react";
import { containerVariants, fadeInLeft, fadeInRight } from "@/lib/motionVariants";

const Services = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const services = [
    {
       icon: <Monitor size={40} />,
       title: "Web Development",
       desc: "Building fast, responsive, and modern websites with React, Next.js, and Tailwind.",
     },
     {
       icon: <Smartphone size={40} />,
       title: "Mobile-Friendly Design",
       desc: "Creating designs that look great on all devices—desktop, tablet, and mobile.",
     },
     {
       icon: <RadioReceiver size={40} />,
       title: "API Integration",
       desc: "Connecting apps to powerful APIs to create dynamic and interactive experiences.",
     },
     {
       icon: <Globe size={40} />,
       title: "Global Reach",
       desc: "Reaching people i work with all over the world like clients, Developers and Web Designers.",
     },
     {
       icon: <LucideComputer size={40} />,
       title: "Ai Enhancement",
       desc: "Helping out with the improvement and enhancement of artificial inteligence globally.",
     },
     {
       icon: <RadioTower size={40} />,
       title: "Optimizing connections",
       desc: "Changing the connectivity reliability of signals and receivers of clients-towers and Firewalls",
     },
  ];

  return (
    <section ref={ref} id="services" className="w-full text-center pt-[6em] md:px-[2em] px-5 lg:px-[2em] xl:px-[5em] 2xl:px-[30em] overflow-hidden">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        exit="exit"
        className="flex flex-col items-center"
      >
        <motion.h2 variants={fadeInLeft} className="text-3xl font-semibold text-blue-500 mb-6">
          Services
        </motion.h2>

        <motion.div variants={containerVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 text-center items-ceneter justify-center">
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={index % 2 === 0 ? fadeInLeft : fadeInRight}
              className="p-8 bg-gray-800 rounded-2xl shadow-lg text-center hover:shadow-2xl transition"
            >
             <div className="mb-4 text-blue-600 flex justify-center ">{service.icon}</div>
             <h3 className="text-xl text-blue-300 font-semibold mb-2">{service.title}</h3>
             <p className="text-gray-600 dark:text-gray-300">{service.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Services;
