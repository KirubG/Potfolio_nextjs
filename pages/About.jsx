"use client";
import { services } from "@/constants";
import ServiceCard from "@/components/ServiceCard";

const About = () => {
  return (
    <main id="about">
      {/* Intro Section */}
      <div className="z-20 flex flex-col gap-6 font-ia px-6 sm:px-12 md:px-20 mt-6 text-center sm:text-left">
        <h1 className="font-ia-extrabold text-4xl text-center sm:text-5xl text-secondary">
          Overview
        </h1>
        <p className="text-white font-ia text-center sm:text-lg md:text-xl leading-relaxed sm:mx-0">
          I am a skilled software developer with experience in TypeScript and
          JavaScript, and expertise in frameworks like React, Node.js, and
          Three.js. I'm a quick learner and collaborate closely with clients to
          create efficient, scalable, and user-friendly solutions that solve
          real-world problems. Let's work together to bring your ideas to life!
        </p>
      </div>

      {/* Services Section */}
      <div className="px-6 sm:px-12 md:px-20 mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {services.map((service, index) => (
          <ServiceCard key={service.title} index={index} {...service} />
        ))}
      </div>
    </main>
  );
};

export default About;
