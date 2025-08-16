// src/components/Navbar.jsx
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { label: "Home", path: "/" },
    { label: "About", path: "/about" },
    { label: "Hairstyle", path: "/hairstyle" },
    { label: "Makeup", path: "/makeup" },
    { label: "Skincare", path: "/skincare" },
    { label: "Contact", path: "/contact" },
  ];

  const linkClasses = ({ isActive }) =>
    `text-sm lg:text-base transition-colors duration-300 ${
      isActive ? "text-purple-400" : "text-black hover:text-purple-400"
    }`;

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white shadow-sm">
      <nav className="max-w-[1400px] mx-auto flex items-center justify-between px-6 lg:px-16 py-4">
        {/* Logo */}
        <div className="relative flex items-center font-bold text-xl lg:text-2xl">
          <span className="absolute -left-2 text-purple-300 font-cursive text-4xl lg:text-5xl select-none pointer-events-none">
            nh
          </span>
          <span className="relative z-10 text-black ml-5 tracking-wide">
            LEA BEEAUTY
          </span>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 lg:space-x-12">
          {navItems.map((item, idx) => (
            <li key={idx}>
              <NavLink to={item.path} className={linkClasses}>
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white shadow-md border-t border-gray-100">
          <ul className="flex flex-col items-center py-4 space-y-4">
            {navItems.map((item, idx) => (
              <li key={idx}>
                <NavLink
                  to={item.path}
                  className={linkClasses}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
