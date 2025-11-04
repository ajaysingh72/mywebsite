// src/components/Navbar.js
import React, { useState } from "react";
import { Link } from "react-scroll";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [navOpen, setNavOpen] = useState(false);

  const toggleMenu = () => setNavOpen(!navOpen);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "experience", label: "Experience" },
    { id: "education", label: "Education" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <nav className="fixed w-full top-0 left-0 bg-gray-900/80 backdrop-blur-lg z-50 border-b border-gray-700">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
        {/* Logo */}
        <h1 className="text-2xl font-bold text-blue-400 cursor-pointer">
          Ajay <span className="text-white">Singh</span>
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 text-gray-300 font-medium">
          {navItems.map((item) => (
            <li key={item.id}>
              <Link
                activeClass="text-blue-400 border-b-2 border-blue-400"
                to={item.id}
                spy={true}
                smooth={true}
                offset={-70}
                duration={600}
                className="cursor-pointer hover:text-blue-400 transition-all"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Icon */}
        <div className="md:hidden text-white cursor-pointer" onClick={toggleMenu}>
          {navOpen ? <X size={28} /> : <Menu size={28} />}
        </div>

        {/* Mobile Dropdown Menu */}
        {navOpen && (
          <div className="absolute top-16 left-0 w-full bg-gray-900 border-t border-gray-700 md:hidden">
            <ul className="flex flex-col items-center py-4 space-y-4">
              {navItems.map((item) => (
                <li key={item.id}>
                  <Link
                    to={item.id}
                    spy={true}
                    smooth={true}
                    offset={-70}
                    duration={600}
                    className="text-gray-300 hover:text-blue-400 text-lg"
                    onClick={() => setNavOpen(false)}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
