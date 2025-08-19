"use client";

import { cbe, codesoft, upwork } from "@/assets";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Image from "next/image";
import { motion } from "framer-motion";

const Experience = () => {
  return (
    <motion.div
      className="mx-6 md:mx-20 mt-10"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true }}
    >
      <h1 className="font-ia-extrabold text-4xl sm:text-5xl text-secondary text-center">
        Experience
      </h1>
      <p className="text-white/90 text-lg sm:text-xl font-ia text-center leading-relaxed mt-3">
        I’m a passionate web developer with hands-on experience building
        responsive and user-friendly websites. I’ve worked on projects involving
        React, Next.js, JavaScript, and Three.js, solving real-world problems
        and improving my coding skills along the way. I enjoy learning new tools
        and techniques to create efficient and scalable applications.
      </p>

      <Accordion
        type="single"
        collapsible
        className="w-full mt-6"
        defaultValue="item-1"
      >
        {/* CBE */}
        <AccordionItem value="item-1">
          <AccordionTrigger className="text-white text-xl">
            <div className="flex items-center gap-3">
              <Image src={cbe} width={30} height={30} alt="cbe" />
              <span>Commercial Bank of Ethiopia</span>
            </div>
          </AccordionTrigger>
          <AccordionContent className="flex flex-col gap-3 text-base text-slate-400 font-ia-regular pl-8 pr-4">
            <p>
              Developed a web-based customer appointment system to streamline
              booking processes with other IT interns. Implemented CRUD
              operations for managing appointments and scheduling. Built a
              user-friendly interface for staff and customers.
            </p>
            <p>
              Integrated form validation to avoid double bookings. Worked with
              React, Node.js, and MongoDB to implement full functionality.
              Collaborated with supervisors to align the app with real banking
              workflows.
            </p>
          </AccordionContent>
        </AccordionItem>

        {/* Upwork */}
        <AccordionItem value="item-2">
          <AccordionTrigger className="text-white text-xl">
            <div className="flex items-center gap-3">
              <Image src={upwork} width={30} height={30} alt="upwork" />
              <span>Upwork Freelancer</span>
            </div>
          </AccordionTrigger>
          <AccordionContent className="flex flex-col gap-3 text-base text-slate-400 font-ia-regular pl-8 pr-4">
            <p>
              Delivered diverse frontend and fullstack projects for global
              clients on Upwork. Partnered with businesses across multiple
              industries to provide reliable, scalable, and user-focused web
              solutions.
            </p>
          </AccordionContent>
        </AccordionItem>

        {/* Codesoft */}
        <AccordionItem value="item-3">
          <AccordionTrigger className="text-white text-xl">
            <div className="flex items-center gap-3">
              <Image src={codesoft} width={30} height={30} alt="codsoft" />
              <span>Codesoft Intern</span>
            </div>
          </AccordionTrigger>
          <AccordionContent className="flex flex-col gap-3 text-base text-slate-400 font-ia-regular pl-8 pr-4">
            <p>
              Built responsive web apps with React and Next.js. Designed and
              integrated APIs using Node.js and MongoDB. Improved
              problem-solving and clean coding practices.
            </p>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </motion.div>
  );
};

export default Experience;
