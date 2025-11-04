import React from "react";
import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";

// ✅ Replace these with real screenshots from your projects
import ecommerceImage from "../assets/ecommerce.jpg";
import portfolioImage from "../assets/movie.jpg";
import cropImage from "../assets/crop.jpg";
import TripImage from "../assets/trip.jpg";

const Projects = () => {
  const projectData = [
    {
      id: 1,
      title: "E-Commerce Shopping Cart",
      description:
        "A full-stack e-commerce platform built with React, Node.js, and SQL. Includes cart, discounts, and checkout system.",
      tech: ["React", "Node.js", "SQL", "Tailwind"],
      code: "https://github.com/ajaysingh72/e-commerce-shopping-cart-application",
      demo: "https://github.com/ajaysingh72/e-commerce-shopping-cart-application",
      image: ecommerceImage,
    },
    {
      id: 2,
      title: "Movie Browser",
      description:
        "A movie browsing application built with React and Tailwind CSS. Users can search for movies by genre and release year, and manage a list of their favorite movies..",
      tech: ["React", "Tailwind", "Framer Motion"],
      code: "https://github.com/ajaysingh72/-Movie-Browser",
      demo: "https://github.com/ajaysingh72/-Movie-Browser",
      image: portfolioImage,
    },
    {
      id: 3,
      title: "Crop Recommendation System",
      description:
        "A machine learning web app that suggests the best crop for farmers using soil, temperature, and humidity data.",
      tech: ["Python", "Flask", "React", "Machine Learning"],
      code: "https://github.com/ajaysingh12345/crop-recommendation",
      demo: "https://your-crop-demo-link.com",
      image: cropImage,
    },

    {
      id: 3,
      title: "Trip Planer",
      description:
        "plan a trip acording your prifrence",
      tech: ["Java", "React", "SQL", "Tailwind"],
      code: "https://github.com/ajaysingh12345/crop-recommendation",
      demo: "https://your-crop-demo-link.com",
      image: TripImage,
    },
  ];

  return (
    <section
      id="projects"
      className="bg-gray-900 text-white py-20 px-6 md:px-12 lg:px-20"
    >
      <div className="max-w-6xl mx-auto text-center mb-12">
        <motion.h2
          className="text-4xl font-bold mb-4"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          🚀 My Projects
        </motion.h2>
        <p className="text-gray-300 text-lg">
          Here are some of my featured projects showcasing my development skills and creativity.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
        {projectData.map((project) => (
          <motion.div
            key={project.id}
            className="bg-gray-800 rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300"
            whileHover={{ scale: 1.03 }}
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-6 text-left">
              <h3 className="text-2xl font-semibold mb-2">
                {project.title}
              </h3>
              <p className="text-gray-300 mb-3 text-sm">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((tech, index) => (
                  <span
                    key={index}
                    className="bg-blue-600 text-white text-xs px-2 py-1 rounded-md"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex gap-4">
                <a
                  href={project.code}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-blue-400 hover:text-blue-500"
                >
                  <Github size={18} /> Code
                </a>
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-green-400 hover:text-green-500"
                >
                  <ExternalLink size={18} /> Live Demo
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
