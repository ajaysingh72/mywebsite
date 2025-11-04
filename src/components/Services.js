import React from "react";
import { motion } from "framer-motion";
import { Code, Palette, Server, Laptop } from "lucide-react";

const services = [
  {
    icon: <Laptop className="w-12 h-12 text-blue-500" />,
    title: "Full Stack Development",
    description:
      "Building responsive and dynamic web applications using React, Node.js, and modern frameworks.",
  },
  {
    icon: <Server className="w-12 h-12 text-green-500" />,
    title: "Backend Development",
    description:
      "Designing robust REST APIs and microservices with Java, Spring Boot, and SQL databases.",
  },
  {
    icon: <Palette className="w-12 h-12 text-pink-500" />,
    title: "UI/UX Design",
    description:
      "Crafting visually appealing and user-friendly interfaces that provide excellent user experiences.",
  },
  {
    icon: <Code className="w-12 h-12 text-yellow-500" />,
    title: "Web Optimization",
    description:
      "Enhancing performance, SEO, and accessibility to ensure fast and efficient websites.",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-20 bg-gray-900 text-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Title */}
        <motion.h2
          className="text-4xl font-bold text-center mb-12 text-blue-400"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          What I Offer
        </motion.h2>

        {/* Service Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="bg-gray-800 p-8 rounded-xl shadow-lg hover:shadow-blue-600/40 hover:-translate-y-2 transition duration-300 text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <div className="flex justify-center mb-4">{service.icon}</div>
              <h3 className="text-2xl font-semibold mb-2 text-blue-300">
                {service.title}
              </h3>
              <p className="text-gray-400">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
