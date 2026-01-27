// "use client";

// import { useState, useEffect } from "react";
// import Image from "next/image";
// import { BiMenu } from "react-icons/bi";
// import { FaTimes } from "react-icons/fa";
// import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";

// const navVariants = {
//   hidden: { y: -60, opacity: 0 },
//   visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } },
// };

// const ulVariants = {
//   hidden: {},
//   visible: { transition: { staggerChildren: 0.15 } },
// };

// const liVariants = {
//   hidden: { opacity: 0, y: 20 },
//   visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
// };

// const mobileMenuVariants = {
//   hidden: { x: "100%" },
//   visible: { x: 0, transition: { duration: 0.5, ease: "easeOut" } },
//   exit: { x: "100%", transition: { duration: 0.5, ease: "easeIn" } },
// };

// const Header = () => {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [scrolled, setScrolled] = useState(false);

//   // Track active section
//   const [activeSection, setActiveSection] = useState("home");
 
//   const { scrollY } = useScroll();

//   useMotionValueEvent(scrollY, "change", (latest) => {
//     setScrolled(latest > 50);
//   });

//   // Scroll spy to detect visible section
//   useEffect(() => {
//     const sections = document.querySelectorAll("section[id]");

//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             setActiveSection(entry.target.id);
//           }
//         });
//       },
//       { threshold: 0.6 }
//     );

//     sections.forEach((sec) => observer.observe(sec));
//     return () => observer.disconnect();
//   }, []);

//   return (
//     <>
//       {/* Navbar */}
//       <motion.nav
//         variants={navVariants}
//         initial="hidden"
//         animate="visible"
//         className={`w-full fixed px-5 lg:px-8 xl:px-[8%] py-4 flex items-center justify-between z-50 text-[12px] ${
//           scrolled ? "backdrop-blur-md bg-black/70 shadow-md" : "bg-transparent"
//         } transition-all duration-500`}
//       >
//         <Image
//           src="/success-logo.png"
//           alt="Success Image"
//           width={150}
//           height={150}
//           className="-mx-6 md:mx-[1px] lg:-mx-[3.4em]"
//         />

//         {/* Desktop Menu */}
//         <motion.ul
//           variants={ulVariants}
//           initial="hidden"
//           animate="visible"
//           className="hidden md:-mx-[3em] lg:flex md:flex items-center border border-1 border-blue-500 gap-8 lg:gap-8 text-white rounded-full px-14 py-4 shadow-md justify-center text-center bg-white/10 backdrop-blur-sm"
//         >
//           {["Home", "About", "Services", "Skills", "Projects", "Contact"].map((link, i) => {
//             const id = link.toLowerCase();
//             const isActive = activeSection === id;

//             return (
//               <motion.li key={i} variants={liVariants}>
//                 <a
//                   href={`#${id}`}
//                   className={`font-calibri relative pb-1 transition hover:text-blue-500 duration-300 ${
//                     isActive ? "text-blue-500" : "text-white"
//                   }`}
//                 >
//                   {link}

//                   {/* Underline */}
//                   <span
//                     className={`absolute left-0 bottom-0 h-[2px] w-full bg-blue-500 transition-all duration-300 ${
//                       isActive ? "opacity-100" : "opacity-0"
//                     }`}
//                   ></span>
//                 </a>
//               </motion.li>
//             );
//           })}
//         </motion.ul>

//         {/* Right Actions */}
//         <div className="flex items-center gap-4">
//           <motion.a
//             whileHover={{ scale: 1.05 }}
//             href="#footer"
//             className="hidden whitespace-nowrap lg:mx-4 lg:flex items-center gap-3 px-10 py-2.5 border text-white hover:bg-blue-400 border-1 bg-white/10 backdrop-blur-sm hover:border-black duration-500 transition border-blue-500 rounded-full ml-4 font-calibri"
//           >
//             Follow me
//           </motion.a>

//           {/* Mobile Menu Button */}
//           <button
//             className="text-2xl text-blue-400 block md:hidden ml-3"
//             onClick={() => setMenuOpen(true)}
//           >
//             <BiMenu />
//           </button>
//         </div>
//       </motion.nav>

//       {/* Mobile Menu */}
//       <AnimatePresence>
//         {menuOpen && (
//           <motion.ul
//             variants={mobileMenuVariants}
//             initial="hidden"
//             animate="visible"
//             exit="exit"
//             className="flex md:hidden flex-col gap-6 py-20 px-10 right-0 fixed top-0 bottom-0 w-50 z-50 h-screen bg-[#232323] text-white shadow-lg"
//           >
//             <button
//               className="text-2xl text-blue-400 cursor-pointer absolute right-5 top-4"
//               onClick={() => setMenuOpen(false)}
//             >
//               <FaTimes />
//             </button>

//             {["Home", "About", "Services", "Skills", "Projects", "Contact"].map((link, i) => {
//               const id = link.toLowerCase();
//               const isActive = activeSection === id;

//               return (
//                 <motion.li
//                   key={i}
//                   variants={liVariants}
//                   initial="hidden"
//                   animate="visible"
//                   exit="hidden"
//                   transition={{ delay: i * 0.1 }}
//                 >
//                   <a
//                     href={`#${id}`}
//                     onClick={() => setMenuOpen(false)}
//                     className={`font-calibri text-[18px] relative pb-1 ${
//                       isActive ? "text-blue-400" : "text-white"
//                     }`}
//                   >
//                     {link}

//                     <span
//                       className={`absolute left-0 bottom-0 h-[2px] w-full bg-blue-400 transition-all duration-300 ${
//                         isActive ? "opacity-100" : "opacity-0"
//                       }`}
//                     ></span>
//                   </a>
//                 </motion.li>
//               );
//             })}
//           </motion.ul>
//         )}
//       </AnimatePresence>
//     </>
//   );
// };

// export default Header;







"use client";
import Image from "next/image";
import { useState, useEffect } from "react";
import { BiMoon, BiMenu } from "react-icons/bi";
import { FaArrowRight, FaTimes } from "react-icons/fa";
import Link from "next/link";

const navLinks = ["Home", "About", "Services", "Skills", "Projects", "Contact"];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeNav, setActiveNav] = useState("Home");

  // ⭐ NAVBAR SCROLL EFFECT
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ⭐ AUTO-UPDATE ACTIVE NAV ON SCROLL
  useEffect(() => {
    const sections = navLinks.map((link) =>
      document.getElementById(link.toLowerCase())
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            const name = id.charAt(0).toUpperCase() + id.slice(1);
            setActiveNav(name);
          }
        });
      },
      { threshold: 0.2 }
    );

    sections.forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []); // navLinks no longer needed here

  return (
    <>
      {/* NAVBAR */}
      <nav
        className={`w-full fixed top-0 left-0 h-[70px] flex items-center justify-between
        px-5 lg:px-8 xl:px-[8%] sm:py-[20em] z-50 text-[12px] transition-all duration-500
        ${scrolled ? "backdrop-blur-md shadow-md bg-[#1A1A1A]/80" : "bg-transparent"}`}
      >
        {/* LOGO */}
        <div>
          <Image
            src="/success-logo.png"
            className="object-cover -mx-6 md:mx-[1px]"
            width={150}
            height={80}
            alt="My Logo"
          />
        </div>

        {/* DESKTOP MENU */}
        <ul className="hidden md:flex items-center gap-8 text-white px-14 py-4 rounded-full bg-[#1A1A1A]/40 backdrop-blur-sm shadow-md border border-blue-400">
          {navLinks.map((link) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                className={`font-calibri transition duration-300 pb-1 ${
                  activeNav === link
                    ? "text-blue-500 border-b-2 border-blue-500"
                    : "hover:text-blue-400"
                }`}
                onClick={() => setActiveNav(link)}
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        {/* RIGHT ACTIONS */}
        <div className="flex items-center gap-4">          
          <Link
            href="#footer"
            className="hidden lg:flex gap-3 items-center px-10 py-2.5 border border-blue-400 
            text-white bg-[#1A1A1A]/30 backdrop-blur-sm hover:bg-blue-500 hover:text-black
            duration-500 rounded-full font-calibri"
          >
            Follow Me
          </Link>

          {/* MOBILE MENU BUTTON */}
          <button
            className="text-2xl text-blue-400 md:hidden ml-3"
            onClick={() => setMenuOpen(true)}
          >
            <BiMenu />
          </button>
        </div>
      </nav>

      {/* MOBILE MENU */}
      {menuOpen && (
        <ul className="md:hidden flex flex-col gap-6 py-20 px-10 fixed right-0 top-0 bottom-0 w-56 min-h-screen bg-[#1A1A1A] text-white z-50 shadow-lg">
          <button
            className="text-2xl text-white absolute right-6 top-6"
            onClick={() => setMenuOpen(false)}
          >
            <FaTimes />
          </button>

          {navLinks.map((link) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                className={`font-calibri text-[18px] pb-1 transition ${
                  activeNav === link
                    ? "text-blue-400 border-b-2 border-blue-400"
                    : "hover:text-blue-400"
                }`}
                onClick={() => {
                  setActiveNav(link);
                  setMenuOpen(false);
                }}
              >
                {link}
              </a>
            </li>
          ))}
        </ul>
      )}
    </>
  );
};

export default Header;
   