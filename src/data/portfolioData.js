import LGSinarmas from "../assets/images/LGSinarmas.jpg";
import Wengdev from "../assets/images/wengdev.jfif";
import LogoUnpar from "../assets/images/Logo-UNPAR.png";
import talenta from "../assets/images/talenta.png";
import getv from "../assets/images/get-v.jpg";
import rps from "../assets/images/rps.png";
import fss from "../assets/images/fss.png";
import stonks from "../assets/images/stonks.png";

export const profile = {
  name: "Doni Andrian",
  monogram: "DA",
  role: "Software Engineer",
  currentCompany: "LG Sinarmas · Smart Factory Team",
  location: "Bandung, Indonesia",
  tagline:
    "I build full-stack web applications, Smart Factory platforms, and reliable backend APIs with clean architecture and attention to craft.",
  aboutStatement:
    "I'm a passionate programmer who loves tackling real-world engineering challenges, collaborating closely with teams, and continuously learning new technologies.",
  aboutPersonal:
    "Born and raised in Bandung, Indonesia. Outside of writing code, I enjoy playing badminton, diving into video games, and watching sports — especially motorsport.",
  email: "doni.andrian.0184@gmail.com",
  linkedin: "https://www.linkedin.com/in/doni-andrian-b150271aa/",
  github: "https://github.com/doniandrian",
  formspreeAction: "https://formspree.io/f/mgvvvzon",
};

export const skillGroups = [
  {
    category: "Frontend & Interactive",
    items: ["ReactJS", "NextJS", "TypeScript", "JavaScript", "Three.js", "Redux", "HTML", "CSS"],
  },
  {
    category: "Backend, Cloud & Mobile",
    items: ["Java", "Spring Boot", "Python", "Node.js", "Express.js", "AWS", "Kotlin", "Flutter"],
  },
  {
    category: "Design & Motion",
    items: ["Photoshop", "Illustrator", "After Effects"],
  },
];

export const allSkills = [
  "ReactJS",
  "NextJS",
  "TypeScript",
  "JavaScript",
  "Three.js",
  "Python",
  "Java",
  "Spring Boot",
  "Node.js",
  "Express.js",
  "AWS",
  "Kotlin",
  "Flutter",
  "Redux",
  "HTML",
  "CSS",
  "Photoshop",
  "Illustrator",
  "After Effects",
];

export const workTimeline = [
  {
    id: "lg-sinarmas",
    org: "LG Sinarmas",
    role: "Software Engineer",
    period: "Jun 2025 — Present",
    location: "Smart Factory Team",
    logo: LGSinarmas,
    summary:
      "Working on Smart Factory and internal enterprise software projects — developing web interfaces, backend services, and cloud-backed workflows.",
    stack: ["ReactJS", "Spring Boot", "Python", "AWS"],
  },
  {
    id: "wengdev",
    org: "Wengdev Tech",
    role: "Web Developer",
    period: "Jun 2023 — Present",
    location: "Full-Stack Web",
    logo: Wengdev,
    summary:
      "Delivered a wide range of web projects from clean static sites to dynamic full-stack web applications using ReactJS and custom REST APIs.",
    stack: ["ReactJS", "Node.js", "Express.js", "REST API"],
  },
];

export const educationTimeline = [
  {
    id: "unpar",
    org: "Parahyangan Catholic University",
    degree: "Bachelor of Computer Science",
    period: "2020 — 2024",
    logo: LogoUnpar,
    summary:
      "Studied software engineering, algorithms, and metaheuristic optimization in Bandung.",
  },
  {
    id: "talenta-sma",
    org: "Talenta Senior High School",
    degree: "High School",
    period: "2017 — 2020",
    logo: talenta,
    summary: "Completed senior high school in Bandung.",
  },
  {
    id: "talenta-smp",
    org: "Talenta Junior High School",
    degree: "Junior High School",
    period: "2014 — 2017",
    logo: talenta,
    summary: "Completed junior high school in Bandung.",
  },
];

export const showcaseProjects = [
  {
    id: "pos-app",
    number: "01",
    category: "Full-Stack Application",
    title: "Point of Sales Application",
    description:
      "Custom restaurant Point of Sales application designed to handle daily orders, inventory tracking, and sales management tailored to specific operational needs.",
    image: getv,
    tags: ["React", "REST API", "Inventory", "POS"],
  },
  {
    id: "rps-software",
    number: "02",
    category: "Web Platform",
    title: "RPS Creation Software",
    description:
      "Web software built with React that helps university lecturers create, structure, and manage Rencana Pembelajaran Semester (RPS) documents cleanly.",
    image: rps,
    tags: ["ReactJS", "Academic Tool", "Frontend"],
  },
  {
    id: "fss-algorithm",
    number: "03",
    category: "Optimization & Algorithms",
    title: "FSS using Differential Algorithm",
    description:
      "Implementation of the Metaheuristic Differential Evolution Algorithm to solve the Flow Shop Scheduling Problem and optimize job execution sequences.",
    image: fss,
    tags: ["Python", "Differential Evolution", "Algorithms"],
  },
  {
    id: "shares-bot",
    number: "04",
    category: "Automation Bot",
    title: "Shares Monitoring Software",
    description:
      "Automated Telegram bot written in Python that continuously monitors stock share prices and sends real-time notifications directly to users.",
    image: stonks,
    tags: ["Python", "Telegram API", "Automation"],
  },
];
