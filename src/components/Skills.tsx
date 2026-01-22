"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FaHtml5, FaCss3Alt, FaReact } from "react-icons/fa";
import { SiNextdotjs, SiTailwindcss, SiJavascript } from "react-icons/si";

const SkillCircle = ({ name, percent, Icon, isInView }) => {
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percent / 100) * circumference;

  return (
    <div className="relative flex flex-col items-center group cursor-pointer">
      {/* Glow on hover */}
      <div className="absolute w-[170px] h-[170px] rounded-full blur-xl cursor-pointer opacity-0 group-hover:opacity-60 transition-all duration-500 bg-blue-500 cursor-pointer"></div>

      <svg width="150" height="150" className="rotate-[-90deg] cursor-pointer relative z-20">
        {/* Background Circle */}
        <circle
          cx="75"
          cy="75"
          r={radius}
          stroke="#1f2937"
          strokeWidth="6"
          fill="none"
        />

        {/* Blue Progress Circle */}
        <motion.circle
          cx="75"
          cy="75"
          r={radius}
          stroke="#3b82f6"
          strokeWidth="6"
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={circumference}
          animate={isInView ? { strokeDashoffset: offset } : {}}
          transition={{ duration: 2, ease: "easeInOut" }}
          strokeLinecap="round"
        />
      </svg>

      {/* Center Content */}
      <div className="absolute flex -mt-4 flex-col items-center justify-center h-full w-full z-30">
        <Icon className="text-4xl mb-1 text-blue-400" />
        <p className="text-xl font-bold">{percent}%</p>
      </div>

      <p className="mt-4 text-lg font-semibold">{name}</p>
    </div>
  );
};

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const skills = [
    { name: "HTML", percent: 95, Icon: FaHtml5 },
    { name: "CSS", percent: 95, Icon: FaCss3Alt },
    { name: "JavaScript", percent: 85, Icon: SiJavascript },
    { name: "React", percent: 95, Icon: FaReact },
    { name: "Next.js", percent: 95, Icon: SiNextdotjs },
    { name: "Tailwind", percent: 95, Icon: SiTailwindcss },
  ];

  return (
    <section id="skills" className="w-full bg-gray-900 py-[9em] text-white px-[5px] md:px-[2em] lg:px-[10px]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2
          className="text-3xl md:text-4xl text-blue-500 font-bold text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          My Skills
        </motion.h2>

        <motion.div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 place-items-center"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          {skills.map((skill, index) => (
            <SkillCircle
              key={index}
              name={skill.name}
              percent={skill.percent}
              Icon={skill.Icon}
              isInView={isInView}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
