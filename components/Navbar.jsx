"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-primary-200 shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link
          href="/"
          className="font-ia-bold text-2xl md:text-3xl text-secondary hover:text-primary-300 transition"
        >
          Kirubel | Portfolio
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex space-x-8 font-ia-semibold text-lg">
          <Link
            className="text-secondary hover:text-primary-300"
            href={"#about"}
          >
            About
          </Link>
          <Link
            className="text-secondary hover:text-primary-300"
            href={"#work"}
          >
            Work
          </Link>
          <Link
            className="text-secondary hover:text-primary-300"
            href={"#contact"}
          >
            Contact Me
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-secondary hover:text-primary-300 transition"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Links */}
      {isOpen && (
        <div className="md:hidden flex flex-col items-center gap-6 py-6 bg-primary-200 font-ia-semibold text-lg">
          <Link
            className="text-secondary hover:text-primary-300"
            href={"#about"}
            onClick={() => setIsOpen(false)}
          >
            About
          </Link>
          <Link
            className="text-secondary hover:text-primary-300"
            href={"#work"}
            onClick={() => setIsOpen(false)}
          >
            Work
          </Link>
          <Link
            className="text-secondary hover:text-primary-300"
            href={"#contact"}
            onClick={() => setIsOpen(false)}
          >
            Contact Me
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
