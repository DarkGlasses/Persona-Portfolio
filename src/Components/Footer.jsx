import React from "react";

const Footer = () => {
  return (
    <footer className="bg-red-400 text-slate-900 py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Brand */}
        <div className="text-xl font-bold text-slate-900">
          Earth Portfolio
        </div>

        {/* Navigation Links */}
        <ul className="flex flex-wrap gap-6 text-sm">
          <li>
            <a href="#Home" className="hover:text-slate-900 transition underline-offset-2 hover:underline">
              Home
            </a>
          </li>
          <li>
            <a href="#AboutMe" className="hover:text-slate-900 transition underline-offset-2 hover:underline">
              About Me
            </a>
          </li>
          <li>
            <a href="#Project" className="hover:text-slate-900 transition underline-offset-2 hover:underline">
              Projects
            </a>
          </li>
          <li>
            <a href="#Contact" className="hover:text-slate-900 transition underline-offset-2 hover:underline">
              Contact
            </a>
          </li>
        </ul>

        {/* Social Links */}
        <div className="flex gap-4 text-xl">
          <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-slate-900">
            <i className="bi bi-facebook"></i>
          </a>
          <a href="https://line.me" target="_blank" rel="noreferrer" className="hover:text-slate-900">
            <i className="bi bi-line"></i>
          </a>
          <a href="mailto:supachok11973@gmail.com" className="hover:text-slate-900">
            <i className="bi bi-envelope"></i>
          </a>
        </div>
      </div>

      {/* Bottom Text */}
      <div className="text-center text-slate-900 text-xs mt-6">
        © {new Date().getFullYear()} Earth Portfolio | All Rights Reserved
      </div>
    </footer>
  );
};

export default Footer;
