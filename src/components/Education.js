import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GraduationCap } from "lucide-react"; // 🎓 Degree Icon

const educationData = [
  {
    degree: "Bachelor of Technology (B.Tech) in Computer Science and Engineering",
    institution: "Dr. APJ Abdul Kalam Technical University Lucknow",
    year: "2021 - 2024",
    details:
      "Focused on software engineering, web technologies, and full-stack development. Graduated with distinction. CGPA 8.08 ",
  },
    {
    degree: "Diploma in Electrical Engineering",
    institution: "Maharana Pratap Polytechnic Gorakhpur",
    year: "2018 - 2021",
    details:
      " Passed with 77.80% ",
  },
  {
    degree: "Higher Secondary Education (12th Grade)",
    institution: "MG Inter Collage Gorakhpur",
    year: "2017 - 2018",
    details:
      "Completed with a focus on Physics, Chemistry, and Mathematics. Excelled in problem-solving and logic building. Passed with 79.20%",
  },
  {
    degree: "Secondary Education (10th Grade)",
    institution: "MKKIC MansoorGanj Khurd Maharajganj",
    year: "2015 - 2016",
    details:
      "Achieved excellent academic performance with interest in computer studies. Passed with 84.50%",
  },
];

const Education = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleDetails = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="education" className="py-20 bg-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-6">
        {/* Section Title */}
        <motion.h2
          className="text-4xl font-bold text-center mb-12 text-blue-400"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Education
        </motion.h2>

        {/* Timeline */}
        <div className="relative border-l-4 border-blue-600 ml-4">
          {educationData.map((edu, index) => (
            <motion.div
              key={index}
              className="mb-8 ml-6 cursor-pointer"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              onClick={() => toggleDetails(index)}
            >
              <div className="absolute w-3 h-3 bg-blue-600 rounded-full -left-[9px] top-2"></div>

              {/* Animated Icon + Degree Title */}
              <div className="flex items-center gap-3 group">
                <motion.div
                  whileHover={{
                    scale: 1.2,
                    rotate: [0, -10, 10, -10, 0],
                    transition: { duration: 0.6, repeat: Infinity, repeatDelay: 1 },
                  }}
                >
                  <GraduationCap className="text-blue-400 w-7 h-7 drop-shadow-lg" />
                </motion.div>
                <h3 className="text-2xl font-semibold text-blue-300 group-hover:text-blue-400 transition-colors duration-300">
                  {edu.degree}
                </h3>
              </div>

              <p className="text-gray-400">{edu.institution}</p>
              <p className="text-sm text-gray-500 mb-2">{edu.year}</p>

              {/* Expandable Details */}
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    className="bg-gray-800 p-4 rounded-lg mt-2 border border-gray-700"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.4 }}
                  >
                    <p className="text-gray-300">{edu.details}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
