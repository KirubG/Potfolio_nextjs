import { figma, reactjs, nodejs, javascript, css, git, html, mongodb, redux, tailwind, typescript, threejs, web,mobile, backend, creator  } from "@/assets";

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


export {technologies, services}