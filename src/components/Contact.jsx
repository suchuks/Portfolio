"use client";

import React, { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { containerVariants, itemVariants, fadeInRight } from "@/lib/motionVariants";

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  // state for inputs
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, message }),
    });

    if (res.ok) {
      alert("Message sent!");
      setName("");
      setEmail("");
      setMessage("");
    } else {
      alert("Failed to send message.");
    }
  };

  return (
    <section
      ref={ref}
      id="contact"
      className="w-full text-center pt-[3em] md:pt-[5em] pb-[3em] md:pb-[4em] md:px-1 px-[1em] overflow-hidden"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        exit="exit"
        className="max-w-md mx-auto"
      >
        <motion.h2 variants={itemVariants} className="text-3xl font-semibold text-blue-500 mb-6">
          Contact
        </motion.h2>

        <motion.form onSubmit={handleSubmit} className="space-y-4" variants={containerVariants}>
          <motion.input
            variants={itemVariants}
            type="text"
            placeholder="Your Name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-2 rounded border border-gray-600 bg-gray-800 text-white"
          />
          <motion.input
            variants={itemVariants}
            type="email"
            placeholder="Your Email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 rounded border border-gray-600 bg-gray-800 text-white"
          />
          <motion.textarea
            variants={itemVariants}
            placeholder="Your Message"
            required
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full px-4 py-2 rounded border border-gray-600 bg-gray-800 text-white"
          />
          <motion.button
            variants={fadeInRight}
            type="submit"
            className="w-full px-4 py-2 bg-blue-900 text-white rounded cursor-pointer hover:bg-blue-700 transition"
          >
            Send Message
          </motion.button>
        </motion.form>
      </motion.div>
    </section>
  );
};

export default Contact;
