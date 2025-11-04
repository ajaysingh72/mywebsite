import React from "react";

import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-gray-900 text-white text-center">
      <h2 className="text-4xl font-bold mb-8">Contact Me</h2>
      <p className="mb-6 text-gray-300">Let’s connect and build something great!</p>
      <div className="flex justify-center gap-8 text-3xl">
        <a href="ajaysinghmaharajganj@gmail.com" className="hover:text-blue-400">
          <FaEnvelope />
        </a>
        <a href="https://www.linkedin.com/in/ajay-singh-623932237" target="_blank" className="hover:text-blue-400">
          <FaLinkedin />
        </a>
        <a href="https://github.com/ajaysingh72" target="_blank" className="hover:text-blue-400">
          <FaGithub />
        </a>
      </div>
    </section>
  );
};

export default Contact;
