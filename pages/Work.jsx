"use client";

import { frontEndProjects, fullStackProjects } from "@/constants";
import ProjectCard from "@/components/ProjectCard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";

const Work = () => {
  return (
    <main id="work" className="min-h-screen flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="z-20 flex flex-col gap-6 font-ia max-w-6xl mx-6 sm:mx-20"
      >
        {/* Title */}
        <h1 className="font-ia-extrabold text-4xl sm:text-5xl text-secondary text-center">
          Projects
        </h1>

        {/* Description */}
        <p className="text-white/90 text-lg sm:text-xl font-ia text-center leading-relaxed">
          These projects showcase my skills and experience through real-world
          examples of my work. Each project is briefly described with links to
          code repositories and live demos. They reflect my ability to solve
          complex problems, work with different technologies, and manage
          projects effectively.
        </p>

        {/* Tabs */}
        <Tabs defaultValue="frontend" className="w-full">
          <TabsList className="bg-primary-100 rounded-2xl mx-auto w-full sm:w-[60%] flex justify-center shadow-md">
            <TabsTrigger
              className="text-primary-300 data-[state=active]:bg-secondary data-[state=active]:text-white rounded-xl px-4 py-2 transition-all"
              value="frontend"
            >
              Front End
            </TabsTrigger>
            <TabsTrigger
              className="text-primary-300 data-[state=active]:bg-secondary data-[state=active]:text-white rounded-xl px-4 py-2 transition-all"
              value="fullstack"
            >
              Full Stack
            </TabsTrigger>
            <TabsTrigger
              className="text-primary-300 data-[state=active]:bg-secondary data-[state=active]:text-white rounded-xl px-4 py-2 transition-all"
              value="mobile"
            >
              Mobile
            </TabsTrigger>
          </TabsList>

          {/* Front End */}
          <TabsContent value="frontend">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="grid sm:grid-cols-3 grid-cols-1 gap-6 mt-8"
            >
              {frontEndProjects.map((project, index) => (
                <ProjectCard
                  key={`project-${index}`}
                  index={index}
                  {...project}
                />
              ))}
            </motion.div>
          </TabsContent>

          {/* Full Stack */}
          <TabsContent value="fullstack">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="grid sm:grid-cols-3 grid-cols-1 gap-6 mt-8"
            >
              {fullStackProjects.map((project, index) => (
                <ProjectCard
                  key={`project-${index}`}
                  index={index}
                  {...project}
                />
              ))}
            </motion.div>
          </TabsContent>

          {/* Mobile - placeholder */}
          <TabsContent value="mobile">
            <div className="text-center text-white mt-8 text-lg">
              🚧 Mobile projects coming soon...
            </div>
          </TabsContent>
        </Tabs>
      </motion.div>
    </main>
  );
};

export default Work;
