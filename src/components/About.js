import React from "react";
import { motion } from "framer-motion";
import profile from "../assets/ajimg1.jpg"; // your passport photo

const About = () => {
  return (
    <section
      id="about"
      className="py-20 bg-gray-900 text-white flex flex-col items-center"
    >
      <motion.h2
        className="text-4xl font-bold mb-12 text-center"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        About <span className="text-blue-400">Me</span>
      </motion.h2>

      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12 px-6">
        <motion.img
          src={profile}
          alt="Profile"
          className="w-56 h-56 rounded-full object-cover shadow-lg border-4 border-blue-400"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        />

        <motion.div
          className="text-center md:text-left space-y-6"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-2xl font-semibold text-blue-400">
            Hello, I’m Ajay Singh 👋
          </h3>
          <p className="text-lg text-gray-300 leading-relaxed">
            I’m a passionate <span className="text-white font-semibold">Full Stack Developer </span> 
            with hands-on experience in building responsive web applications using 
            modern technologies like <span className="text-white font-semibold">Java</span>, 
             <span className="text-white font-semibold">ReactJS</span>, 
            <span className="text-white font-semibold"> Spring Boot</span>, and 
            <span className="text-white font-semibold"> SQL databases</span>.  
            I enjoy solving real-world problems, learning new tools, and working 
            on impactful projects that blend creativity with technology.
          </p>
          <p className="text-lg text-gray-300 leading-relaxed">
            My goal is to become a skilled software engineer who builds 
            scalable, user-friendly, and visually appealing applications.  
            I believe in continuous growth and love exploring innovations in 
            both frontend and backend development.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
