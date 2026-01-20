import { Link } from "react-router-dom";
import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
 bluestock,
 celebal,
 coincent,
 javaIcon,
  Talkie,
  prepwise,
  quickai,
  laughboost,
  skycast,
  sundown,
  mobile2,
  creator2,
  eera,
  dashboard,
  booksnap,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Frontend Developer",
    icon: web,
  },
  {
    title: "React.js & Next.js Developer",
    icon: mobile2, 
  },
  {
    title: "Backend & API Integrator",
    icon: backend,
  },
  {
    title: "AI & IoT Project Builder",
    icon: creator2, 
  },
];


const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Redux Toolkit",
    icon: redux,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
 
  {
    name: "git",
    icon: git,
  },
 

];


const experiences = [
  {
    title: "SOftware Devloper Intern",
    company_name: "Bluestock Fintech",
    icon: bluestock,
    iconBg: "#383E56",
    date: "Dec 2024 – Jan 2025",
    points: [
      "Analyzed data workflows and improved operational efficiency by 20%.",
      "Conducted fintech market research and provided strategic insights.",
      "Assisted in product optimization to improve user adoption.",
    ],
  
  },
    {
    title: "Machine Learning Intern",
    company_name: "Coincent",
    icon: coincent, 
    iconBg: "#E6DEDD",
    date: "May 2022 – July 2022",
    points: [
      "Built and trained ML models using Python and real-world datasets.",
      "Worked on supervised learning algorithms including regression and classification.",
      "Analyzed model performance and improved accuracy using data preprocessing techniques.",
    ],
    
  },
  {
    title: "React.js Intern",
    company_name: "Celebal Technologies",
    icon: celebal,
    iconBg: "#E6DEDD",
    date: "May 2025",
    points: [
      "Built responsive UI components using React.js and Tailwind CSS.",
      "Integrated REST APIs for dynamic data rendering and user interaction.",
      "Collaborated with developers in an Agile environment.",
    ],
  },
  {
    title: "Java Developer Intern",
    company_name: "Computational Coding with Java Standards",
    icon: javaIcon, // Add any Java or internship-related icon
    iconBg: "#383E56",
    date: "June 2023 – Aug 2023",
    points: [
      "Developed secure, modular Java applications with encryption.",
      "Focused on building reusable components and secure API handling.",
    ],
  },
];


const projects = [
{
    name: "Talkie – Real-Time Chat App",
    description:
      "A full-stack real-time chat application built using React, Node.js, Express, and MongoDB. Features JWT authentication, WebSocket-based live messaging, and a fully responsive UI.",
    tags: [
      { name: "react", color: "blue-text-gradient" },
      { name: "node.js", color: "green-text-gradient" },
      { name: "mongodb", color: "pink-text-gradient" },
    ],
    image: Talkie,
    source_code_link: "https://github.com/riasharma17/Talkie-Real-Time-Chat",
  },
   {
    name: "PrepWise – AI Interview Platform",
    description:
      "An AI-powered interview preparation platform built with Next.js. Enables AI-driven question generation, evaluation, secure authentication, and a smooth candidate experience.",
    tags: [
      { name: "next.js", color: "blue-text-gradient" },
      { name: "ai", color: "green-text-gradient" },
      { name: "authentication", color: "pink-text-gradient" },
    ],
    image: prepwise,
    source_code_link: "https://github.com/riasharma17/Prepwise",
  },
  {
    name: "QuickAI – AI SaaS Application",
    description:
      "A production-ready AI SaaS platform built using React, Node.js, and Express. Supports AI-based content and image generation, authentication, subscriptions, and cloud deployment.",
    tags: [
      { name: "react", color: "blue-text-gradient" },
      { name: "node.js", color: "green-text-gradient" },
      { name: "ai-saas", color: "pink-text-gradient" },
    ],
    image: quickai,
    source_code_link: "https://github.com/riasharma17/QuickAI-AI-SAAS-platform",
  },
  {
    name: "Eera – AI Assistant",
    description:
      "A voice-based AI assistant using JavaScript, Web APIs, and Local Storage. Provides time updates, weather info, jokes, and voice search through speech recognition.",
    tags: [
      { name: "javascript", color: "blue-text-gradient" },
      { name: "webspeechapi", color: "green-text-gradient" },
      { name: "localstorage", color: "pink-text-gradient" },
    ],
    image: eera,
   source_code_link:"https://github.com/riasharma17/Eera.git",
  },
  {
    name: "SkyCast Weather Companion",
    description:
      "A real‑time weather companion app using Node.js, Express, GPS/IP location and OpenWeatherMap API, featuring live and 5‑day forecasts in a clean Tailwind UI.",
    tags: [
      { name: "node.js", color: "blue-text-gradient" },
      { name: "express", color: "green-text-gradient" },
      { name: "tailwind", color: "pink-text-gradient" },
    ],
    image: skycast,
   source_code_link: "https://github.com/riasharma17/SkyCast--Your-Personal-Weather-Companion.git"
  },
  {
    name: "Custom Dashboard",
    description:
      "A responsive admin dashboard for managing and visualizing user or financial data. Built with React and Chart.js, it supports real-time API updates and clean UI design.",
    tags: [
      { name: "React", color: "blue-text-gradient" },
      { name: "Tailwind", color: "green-text-gradient" },
      { name: "chartjs", color: "pink-text-gradient" },
    ],
    image: dashboard,
   source_code_link:"https://github.com/riasharma17/Custom-Dashboard.git"
  },
  {
  name: "Spotify-Clone",
  description:
    "A full-stack music streaming application inspired by Spotify, built to demonstrate skills in modern web development, authentication, and integration with APIs.",
  tags: [
    { name: "React", color: "blue-text-gradient" },
    { name: "Tailwind", color: "green-text-gradient" },
    { name: "api", color: "pink-text-gradient" },
  ],
  image: laughboost, // add screenshot in assets
 source_code_link:"https://github.com/riasharma17/react-spotify-clone.git",

},
{
  name: "Sundown Animated Replica",
  description:
    "A fully responsive and animated replica of the Sundown Studio website. Created using GSAP, React, and smooth scroll libraries to mimic real-time scroll effects and page transitions.",
  tags: [
    { name: "react", color: "blue-text-gradient" },
    { name: "gsap", color: "green-text-gradient" },
    { name: "scrolltrigger", color: "pink-text-gradient" },
  ],
  image: sundown,
source_code_link:"https://github.com/riasharma17/Sundown.git",
}
];


export { services, technologies, experiences, projects };
