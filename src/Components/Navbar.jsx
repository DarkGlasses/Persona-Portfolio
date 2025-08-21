import React, { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const navItems = [
    { id: "Home", label: "Home" },
    { id: "AboutMe", label: "About Me" },
    { id: "Contact", label: "Contact" },
    { id: "Education", label: "Education" },
    { id: "Project", label: "Project" },
    { id: "Skills", label: "Skills" },
    { id: "WorkExp", label: "Work Experience" },
  ];

  return (
    <nav className="fixed w-full top-0 left-0 bg-slate-900 text-white shadow-md z-50">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        <div className="text-2xl font-bold tracking-wide">Earth Portfolio</div>

        <div className="md:hidden cursor-pointer" onClick={toggleMenu}>
          <i className={`bi ${isOpen ? "bi-x" : "bi-list"} text-3xl`}></i>
        </div>

        <ul className="hidden md:flex space-x-8 text-lg font-medium">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className="hover:text-slate-900 transition hover:bg-red-400 px-3 py-1 rounded-md"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {isOpen && (
        <ul className="md:hidden bg-slate-800 px-6 py-4 space-y-4 text-lg font-medium">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={() => setIsOpen(false)}
                className="block hover:text-slate-900 transition hover:bg-red-400 px-3 py-2 rounded-md"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
