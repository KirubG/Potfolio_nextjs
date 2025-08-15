"use client"
import { services } from '@/constants';
import ServiceCard from '@/components/ServiceCard';



const About = () => {
  return (
    <main id="about">
      <div className=" z-20 flex flex-col gap-6 font-ia mx-20 mt-6">
        <h1 className="font-ia-extrabold text-3xl text-white">Overview</h1>
        <p className="text-white text-xl">
          I am a skilled software developer with experience in TypeScript and
          JavaScript, and expertise in frameworks like React, Node.js, and
          Three.js. I'm a quick learner and collaborate closely with clients to
          create efficient, scalable, and user-friendly solutions that solve
          real-world problems. Let's work together to bring your ideas to life!
        </p>
      </div>

      <div className="m-20 grid sm:grid-cols-4 grid-cols-1 gap-10 ">
        {services.map((service, index) => {
          return <ServiceCard key={service.title} index={index} {...service} />;
        })}
      </div>
    </main>
  );
}

export default About