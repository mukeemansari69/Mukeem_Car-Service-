import React from "react";
import { NavLink } from "react-router-dom";

const Header = () => {
  return (
    <header className="w-full bg-slate-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Logo / Brand */}
        <NavLink
          to="/"
          className="text-xl md:text-2xl font-bold tracking-wide"
        >
          Mukeem Car Service & Travels
        </NavLink>

        {/* Navigation */}
        <nav className="flex gap-6 text-sm md:text-base font-medium">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `transition duration-300 ${
                isActive ? "text-sky-400" : "hover:text-sky-400"
              }`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              `transition duration-300 ${
                isActive ? "text-sky-400" : "hover:text-sky-400"
              }`
            }
          >
            About Us
          </NavLink>

          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `transition duration-300 ${
                isActive ? "text-sky-400" : "hover:text-sky-400"
              }`
            }
          >
            Contact
          </NavLink>
        </nav>

      </div>
    </header>
  );
};

export default Header;
