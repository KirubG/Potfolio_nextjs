import Image from "next/image";
import Link from "next/link";
import React from "react";

const Navbar = () => {
  return (
    <div className="flex items-center justify-between bg-primary-200 p-6">
      {/* Logo */}
      <div>
        <Link href="/" className="font-ia-bold text-3xl text-primary-300">
          Kirubel | Portfolio
        </Link>
      </div>
      {/* Nav Links */}
      <div className="flex justify-between font-ia-semibold text-xl gap-6 px-6">
        <Link className="text-primary-300" href={"#about"}>
          About
        </Link>
        <Link className="text-primary-300" href={"#work"}>
          Work
        </Link>
        <Link className="text-primary-300" href={"#contact"}>
          Contact Me
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
