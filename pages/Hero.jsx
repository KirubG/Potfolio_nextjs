import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const Hero = () => {
  return (
    <div className="grid sm:grid-cols-2 grid-cols-1 items-center w-full h-[calc(100vh-5.7rem)]">
      <div className=" mx-20 flex flex-col gap-2">
        <h1 className="font-ia-extrabold text-white text-7xl">
          Hi I am <span className="text-primary-300">Kirubel</span>
        </h1>
        <p className="font-ia-bold text-3xl text-white">
          I develop 3d Visuals, User Interfaces,
        </p>
        <p className="font-ia-bold text-3xl text-white">and Web applications</p>

        <div className="flex gap-6 items-center">
          <Link href="https://linkedin.com">
            <img src="/linkedin.svg" alt="" className="w-20 h-15" />
          </Link>
          <Link href="https://github.com/KirubG/">
            <img src="/github.svg" alt="" className="w-20 h-15" />
          </Link>

          <button className="bg-primary-300 px-8 flex py-4 rounded-2xl text-white">
            Download CV{" "}
            <span>
              <ArrowRight />
            </span>
          </button>
        </div>
      </div>

      {/* Image */}
      <div className="flex justify-center items-center h-full">
        <div className="absolute top-60 w-[40%] h-[30%] z-[-100] purple_gradient" />
        <div className="absolute top-60 w-[20%] h-[20%] z-[-10] white_gradient" />
        <Image
          src="/kirub.png"
          width={300}
          height={200}
          alt="kirubel image"
          className="object-cover"
        />
      </div>
    </div>
  );
};

export default Hero;
