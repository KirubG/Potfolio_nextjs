"use client";
import { frontEndProjects, fullStackProjects } from "@/constants";
import ProjectCard from "@/components/ProjectCard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Work = () => {
  return (
    <main id="work">
      <div className="z-20 flex flex-col gap-6 font-ia mx-20 mt-6">
        <h1 className="font-ia-extrabold text-3xl text-white">Projects</h1>
        <p className="text-white text-xl">
          Following projects showcases my skills and experience through real
          world examples of my work. Eac project is briefly described with links
          to code repositories and live demos in it. It refelcts my ability to
          solve complex problems, work with different technologies, and manage
          projects effectively.
        </p>
        <Tabs defaultValue="frontend">
          <TabsList className="bg-white mx-auto ">
            <TabsTrigger value="frontend">Front End</TabsTrigger>
            <TabsTrigger value="fullstack">Full Stack</TabsTrigger>
            <TabsTrigger value="mobile">Mobile</TabsTrigger>
          </TabsList>

          {/* front end */}
          <TabsContent value="frontend">
            <div className="grid sm:grid-cols-3 grid-cols-1 gap-6 mt-6">
              {frontEndProjects.map((project, index) => {
                return (
                  <ProjectCard
                    key={`project ${index}`}
                    index={index}
                    {...project}
                  />
                );
              })}
            </div>
          </TabsContent>
          {/* Full-Stack */}
          <TabsContent value="fullstack">
            <div className="grid sm:grid-cols-3 grid-cols-1 gap-6 mt-6">
              {fullStackProjects.map((project, index) => {
                return (
                  <ProjectCard
                    key={`project ${index}`}
                    index={index}
                    {...project}
                  />
                );
              })}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </main>
  );
};

export default Work;
