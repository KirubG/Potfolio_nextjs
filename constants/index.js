import {
  figma,
  reactjs,
  nodejs,
  javascript,
  css,
  git,
  html,
  mongodb,
  redux,
  tailwind,
  typescript,
  threejs,
  web,
  mobile,
  backend,
  creator,
  hoobank,
  shirt,
  moviecard,
  portfolio,
  note,
} from "@/assets";

const technologies = [
  // Inner orbit
  { name: "Figma", icon: figma, angle: 0, orbit: 1 },
  { name: "React", icon: reactjs, angle: 60, orbit: 1 },
  { name: "Node.js", icon: nodejs, angle: 120, orbit: 1 },
  { name: "GIT", icon: git, angle: 180, orbit: 1 },
  { name: "JavaScript", icon: javascript, angle: 240, orbit: 1 },
  { name: "CSS", icon: css, angle: 300, orbit: 1 },

  // Outer orbit
  { name: "HTML", icon: html, angle: 30, orbit: 2 },
  { name: "MongoDb", icon: mongodb, angle: 90, orbit: 2 },
  { name: "REDUX", icon: redux, angle: 150, orbit: 2 },
  { name: "Tailwind", icon: tailwind, angle: 210, orbit: 2 },
  { name: "TypeScript", icon: typescript, angle: 270, orbit: 2 },
  { name: "Threejs", icon: threejs, angle: 330, orbit: 2 },
];

const services = [
  {
    title: "Web Developer",
    icon: web,
  },
  {
    title: "Next Developer",
    icon: mobile,
  },
  {
    title: "Backend Developer",
    icon: backend,
  },
  {
    title: "Content Creator",
    icon: creator,
  },
];

const frontEndProjects = [
  {
    name: "Hoobank Landing Page",
    description:
      "A modern, responsive landing page designed for Hoobank, a fictional digital banking platform.",
    tags: [
      {
        name: "react",
        color: "text-green-700",
      },
      {
        name: "tailwind",
        color: "text-blue-700",
      },
    ],
    image: hoobank,
    live_url: "https://hoobank-three-sigma.vercel.app/",
    source_code_link: "https://github.com/KirubG/Hoobank",
  },
  {
    name: "3D Shirt customizer",
    description:
      "An interactive web application that allows users to design and personalize shirts in real time using a 3D model.",
    tags: [
      {
        name: "react",
        color: "text-green-700",
      },
      {
        name: "threejs",
        color: "text-black",
      },
      {
        name: "tailwind",
        color: "text-blue-700",
      },
    ],
    image: shirt,
    live_url: "https://3dshirt-k.vercel.app/",
    source_code_link: "https://github.com/KirubG/3dshirt",
  },
  {
    name: "Movie finder",
    description:
      "A dynamic web application that helps users search, explore, and discover movies effortlessly.",
    tags: [
      {
        name: "react",
        color: "text-green-700",
      },
      {
        name: "TMDB",
        color: "text-black",
      },
      {
        name: "tailwind",
        color: "text-blue-700",
      },
    ],
    image: moviecard,
    live_url: "https://moviecard-eight.vercel.app/",
    source_code_link: "https://github.com/KirubG/moviecard",
  },
  {
    name: "3D Developer Portfolio",
    description:
      "An immersive, interactive portfolio website showcasing skills, projects, and experience through engaging 3D visuals.",
    tags: [
      {
        name: "react",
        color: "text-green-700",
      },
      {
        name: "threejs",
        color: "text-black",
      },
      {
        name: "tailwind",
        color: "text-blue-700",
      },
    ],
    image: portfolio,
    live_url: "https://3d-portfolio-delta-orcin.vercel.app/",
    source_code_link: "https://github.com/KirubG/3d-portfolio",
  },
];

const fullStackProjects = [
  {
    name: "Trip Guide",
    description:
      "A comprehensive travel booking platform that allows users to book flights, hotels, and rental cars",
    tags: [
      {
        name: "react",
        color: "bg-blue",
      },
      {
        name: "threejs",
        color: "bg-black",
      },
      {
        name: "tailwind",
        color: "bg-blue-100",
      },
    ],
    image: portfolio,
    live_url: "https://3d-portfolio-delta-orcin.vercel.app//",
    source_code_link: "https://github.com/KirubG/3d-portfolio",
  },
  {
    name: "Note App",
    description:
      "A simple yet powerful application for creating, editing, and organizing notes efficiently.",
    tags: [
      {
        name: "react",
        color: "text-green-700",
      },
      {
        name: "mongodb",
        color: "text-green-500",
      },
      {
        name: "tailwind",
        color: "text-blue-700",
      },
    ],
    image: note,
    live_url: "https://note-web-app-rho.vercel.app/",
    source_code_link: "https://github.com/KirubG/note-web-app/",
  },
  
];

export { technologies, services, frontEndProjects, fullStackProjects };
