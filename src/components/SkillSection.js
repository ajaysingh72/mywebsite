import React from "react";
import { motion } from "framer-motion";
import {
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaNodeJs,
  FaPython,
  FaDatabase,
  FaJava,
  FaSubscript,
  FaJsSquare,
  FaLeaf,
} from "react-icons/fa";

const skills = [
  { name: "Java", icon: <FaJava className="text-red-500 text-6xl" /> },
  { name: "HTML5", icon: <FaHtml5 className="text-orange-500 text-6xl" /> },
  { name: "CSS3", icon: <FaCss3Alt className="text-blue-500 text-6xl" /> },
  { name: "ReactJS", icon: <FaReact className="text-cyan-400 text-6xl" /> },
  { name: "JavaScript", icon: <FaJsSquare className="text-yellow-400 text-6xl" /> },
    { name: "Spring Boot", icon: <FaLeaf className="text-red-500 text-6xl" /> },
  { name: "Node.js", icon: <FaNodeJs className="text-green-500 text-6xl" /> },
  { name: "Python", icon: <FaPython className="text-yellow-400 text-6xl" /> },
  { name: "SQL / Database", icon: <FaDatabase className="text-gray-400 text-6xl" /> },
];

const SkillSection = () => {
  return (
    <section
      id="skills"
      className="py-20 bg-gradient-to-b from-gray-900 to-gray-800 text-white"
    >
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2
          className="text-4xl font-bold text-center mb-12"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          My <span className="text-blue-400">Skills</span>
        </motion.h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8 text-center">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              className="bg-gray-800 p-8 rounded-2xl shadow-md hover:shadow-blue-500/30 transition-all flex flex-col items-center justify-center"
              whileHover={{ scale: 1.1, rotate: 2 }}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              {skill.icon}
              <h3 className="text-lg font-semibold mt-4">{skill.name}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillSection;
