import React from "react";
import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Code } from "lucide-react";

const experiences = [
  {
    year: "2023 - Present",
    title: "Software Engineer (Full Stack)",
    company: "Freelance / Personal Projects",
    description:
      "Building and deploying full-stack web apps using React, Tailwind CSS, Java, and Spring Boot. Focused on clean architecture, scalability, and REST API development.",
    icon: <Code className="w-6 h-6 text-white" />,
    color: "bg-blue-500",
  },
  {
    year: "Feb 2025 - Oct 2025",
    title: "NOC Engineer",
    company: "Bharti Airtel Ltd.",
    description:
      "Monitored network performance, optimized systems, and ensured smooth operations by coordinating with cross-functional teams. Developed scripts to automate key processes.",
    icon: <Briefcase className="w-6 h-6 text-white" />,
    color: "bg-red-500",
  },
  {
    year: "2021 - 2024",
    title: "Bachelor of Technology (B.Tech) in Computer Science",
    company: "AKTU, Uttar Pradesh",
    description:
      "Graduated with strong foundations in software development, data structures, algorithms, and object-oriented programming using Java.",
    icon: <GraduationCap className="w-6 h-6 text-white" />,
    color: "bg-green-500",
  },
];

const ExperienceTimeline = () => {
  return (
    <section
      id="experience"
      className="relative bg-gray-950 text-white py-20 px-6 md:px-16"
    >
      <motion.h2
        className="text-4xl font-bold text-center mb-12 text-blue-400"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Experience Timeline
      </motion.h2>

      <div className="relative border-l border-gray-700 max-w-3xl mx-auto">
        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            className="mb-10 ml-6"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            viewport={{ once: true }}
          >
            {/* Icon */}
            <span
              className={`absolute -left-3 flex items-center justify-center w-10 h-10 rounded-full ${exp.color}`}
            >
              {exp.icon}
            </span>

            {/* Card */}
            <div className="bg-gray-800 p-6 rounded-2xl shadow-lg hover:shadow-xl transition duration-300">
              <p className="text-sm text-gray-400">{exp.year}</p>
              <h3 className="text-xl font-semibold text-white mt-1">
                {exp.title}
              </h3>
              <h4 className="text-gray-300 italic">{exp.company}</h4>
              <p className="text-gray-400 mt-3">{exp.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ExperienceTimeline;
