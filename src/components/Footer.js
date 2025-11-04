import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-200 dark:bg-gray-900 text-gray-800 dark:text-gray-300 text-center py-4 mt-10 transition-colors duration-300">
      <p>© {new Date().getFullYear()} Ajay Singh. All rights reserved.</p>
      <p className="text-sm mt-1">Made with ❤️ by Ajay Singh</p>
    </footer>
  );
};

export default Footer;
