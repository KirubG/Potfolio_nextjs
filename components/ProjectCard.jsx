"use client"
import { github, live } from "@/assets";
import Image from "next/image";

const ProjectCard = ({
  index,
  name,
  description,
  tags,
  image,
  source_code_link,
  live_url
}) => {
  return (
    <div className="w-full green_pink_gradient p-[3px] rounded-[20px] shadow-card">
      <div className="bg-secondary-100 rounded-2xl p-2 ">
        <div className="relative w-full h-[230px]">
          <Image
            src={image}
            alt={name}
            width={200}
            height={100}
            className="w-full h-full object-cover rounded-2xl"
          />
        </div>

        <div className="mt-5">
          <h3 className="text-white font-ia-bold text-[24px]">{name}</h3>
          <p className="mt-2 text-white text-[14px]">{description}</p>
        </div>
        <div className="flex justify-between">
          <div className="mt-4 flex flex-wrap gap-2">
            {tags.map((tag) => {
              return (
                <p key={tag.name} className={`text-[14px] ${tag.color}`}>
                  #{tag.name}
                </p>
              );
            })}
          </div>
          <div className="flex ">
            <div
              onClick={() => window.open(live_url, "_blank")}
              className="black-gradient w-10 h-10 rounded-full flex justify-center items-center cursor-pointer"
            >
              <Image
                src={live}
                alt="live url"
                width={20}
                height={20}
                className="w-1/2 h-1/2 object-contain "
              />
            </div>
            <div
              onClick={() => window.open(source_code_link, "_blank")}
              className="black-gradient w-10 h-10 rounded-full flex justify-center items-center cursor-pointer"
            >
              <Image
                src={github}
                alt="github"
                width={20}
                height={20}
                className="w-1/2 h-1/2 object-contain "
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard