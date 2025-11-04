import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ReactTyped } from "react-typed";
import cityImage from "../assets/city.jpg"; // Background image
import profileImage from "../assets/ajimg2.jpg"; // Your photo

const Hero = () => {
  const [zoom, setZoom] = useState(1);
  const greetings = ["Hello 👋", "नमस्ते 🙏", "Welcome 🌟", "Jai Sree Ram 🙏", "Hola 🇪🇸"];
  const [greeting, setGreeting] = useState(greetings[0]);

  // Greeting rotation every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setGreeting((prev) => {
        const nextIndex = (greetings.indexOf(prev) + 1) % greetings.length;
        return greetings[nextIndex];
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Zoom effect
  useEffect(() => {
    const interval = setInterval(() => {
      setZoom((prev) => (prev >= 1.1 ? 1 : prev + 0.0005));
    }, 30);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative flex flex-col items-center justify-center text-center h-screen overflow-hidden">
      {/* Background with zoom animation */}
      <motion.div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${cityImage})`,
          scale: zoom,
        }}
        animate={{
          scale: [1, 1.1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "easeInOut",
        }}
      ></motion.div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <motion.div
        className="relative z-10 text-white px-6"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        {/* Greeting */}
        <motion.h2
          className="text-lg md:text-xl mb-3 text-gray-200 italic"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          {greeting} &nbsp; Welcome to my portfolio!
        </motion.h2>

        {/* Profile Image */}
        <motion.img
          src={profileImage}
          alt="Ajay Singh"
          className="w-32 h-32 rounded-full mx-auto border-4 border-white shadow-lg mb-6 hover:scale-110 transform transition duration-500"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1 }}
        />

        {/* Name */}
        <motion.h1
          className="text-4xl md:text-5xl font-bold mb-4 text-blue-400"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          Ajay Singh
        </motion.h1>

        {/* Typed Animation */}
        <ReactTyped
          className="text-xl md:text-2xl text-gray-200"
          strings={[
            "Full Stack Developer 💻",
            "Java Developer ☕",
            "Web Designer 🌐",
            "Tech Enthusiast 🚀",
          ]}
          typeSpeed={60}
          backSpeed={30}
          loop
        />

        {/* Buttons */}
        <div className="mt-8 flex justify-center gap-4">
          <a
            href="#projects"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition duration-300"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="bg-transparent border border-white hover:bg-white hover:text-black text-white px-6 py-3 rounded-lg font-semibold transition duration-300"
          >
            Contact Me
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
