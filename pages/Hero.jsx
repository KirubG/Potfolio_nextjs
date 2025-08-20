import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const Hero = () => {
  return (
    <div className="grid sm:grid-cols-2 grid-cols-1 items-center w-full min-h-[calc(100vh-5.7rem)] px-6 sm:px-12 lg:px-20">
      {/* Left Content */}
      <div className="flex flex-col gap-4 text-center sm:text-left items-center sm:items-start">
        <h1 className="font-ia-extrabold text-white text-4xl sm:text-5xl lg:text-7xl leading-tight">
          Hi I am <span className="text-secondary">Kirubel</span>
        </h1>
        <p className="font-ia-bold text-xl sm:text-2xl lg:text-3xl text-white">
          I develop 3D Visuals, User Interfaces,
        </p>
        <p className="font-ia-bold text-xl sm:text-2xl lg:text-3xl text-white">
          and Web Applications
        </p>

        {/* Buttons & Links */}
        <div className="flex flex-wrap gap-6 justify-center sm:justify-start items-center mt-4">
          <Link href="https://linkedin.com" target="_blank">
            <img
              src="/linkedin.svg"
              alt="LinkedIn"
              className="w-12 h-12 sm:w-14 sm:h-14 hover:scale-110 transition-transform"
            />
          </Link>
          <Link href="https://github.com/KirubG/" target="_blank">
            <img
              src="/github.svg"
              alt="GitHub"
              className="w-12 h-12 sm:w-14 sm:h-14 hover:scale-110 transition-transform"
            />
          </Link>
        </div>
        <div className="hidden sm:flex gap-6">
          <Link
            href="https://drive.google.com/uc?export=download&id=1POunBmQFPcqL9NYGPqYhwyZg3I1KFc8h"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-secondary px-8 py-4 flex items-center gap-2 rounded-2xl text-white font-bold hover:bg-secondary/80 transition-all duration-300"
          >
            Download CV <ArrowRight />
          </Link>

          <Link
            href="https://drive.google.com/file/d/1POunBmQFPcqL9NYGPqYhwyZg3I1KFc8h/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-transparent border border-secondary px-6 py-3 flex items-center gap-2 rounded-2xl text-secondary font-bold hover:bg-secondary/20 transition-all duration-300"
          >
            Read CV Online <ArrowRight />
          </Link>
        </div>
      </div>

      {/* Right Image */}
      <div className="flex flex-col justify-center items-center mt-10 sm:mt-0 relative">
        <div className="absolute top-40 w-[40%] sm:w-[20%] h-[20%] z-[-10] white_gradient" />
        <Image
          src="/Kirub.png"
          width={400}
          height={400}
          alt="Kirubel image"
          className="object-contain max-w-[250px] sm:max-w-[350px] lg:max-w-[400px]"
        />
        <div className="flex sm:hidden gap-6 mt-4">
          <Link
            href="https://drive.google.com/uc?export=download&id=1POunBmQFPcqL9NYGPqYhwyZg3I1KFc8h"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-secondary px-8 py-4 flex items-center gap-2 rounded-2xl text-white font-bold hover:bg-secondary/80 transition-all duration-300"
          >
            Download CV <ArrowRight />
          </Link>

          <Link
            href="https://drive.google.com/file/d/1POunBmQFPcqL9NYGPqYhwyZg3I1KFc8h/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-transparent border border-secondary px-6 py-3 flex items-center gap-2 rounded-2xl text-secondary font-bold hover:bg-secondary/20 transition-all duration-300"
          >
            Read CV Online <ArrowRight />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Hero;
