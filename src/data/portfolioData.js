// src/data/portfolioData.js
import projectDurotan from "../assets/project_durotan.png";
import projectAiDashboard from "../assets/project_ai_dashboard.png";
import projectLandingPage from "../assets/project_landing_page.png";

export const personalInfo = {
  name: "Arun Kumar",
  title: "Full-Stack Engineer",
  titles: ["Frontend Engineer", "React Developer", "Full Stack Dev"],
  tagline: "I build premium digital experiences",
  bio: "I'm a Full-Stack MERN Developer specializing in JavaScript, TypeScript, React, Next.js, Node.js, Express.js, Prisma, PostgreSQL, and MongoDB. I build secure, scalable, and high-performance applications that solve real business problems.",
  location: "Bangalore, India",
  email: "arun.kumar@gmail.com",
  phone: "+91 98765 43210",
  available: true,
  cvUrl:
    "https://drive.google.com/file/d/1ColX-fSYNYeB536xxM0Ld3q3tZ8vhxkv/view?usp=sharing",
  avatar: null,
};

export const stats = [
  { number: 5, suffix: "+", label: "Years of Experience" },
  { number: 50, suffix: "+", label: "Projects Completed" },
  { number: 30, suffix: "+", label: "Happy Clients" },
  { number: 10, suffix: "+", label: "Awards Won" },
];

export const social = [
  { name: "GitHub", url: "https://github.com", icon: "FiGithub" },
  { name: "LinkedIn", url: "https://linkedin.com", icon: "FiLinkedin" },
  { name: "Twitter", url: "https://twitter.com", icon: "FiTwitter" },
  { name: "YouTube", url: "https://youtube.com", icon: "FiYoutube" },
];

export const skills = {
  frontend: [
    { name: "React / Next.js", percent: 95 },
    { name: "TypeScript", percent: 90 },
    { name: "Tailwind CSS", percent: 92 },
    { name: "Framer Motion", percent: 85 },
    { name: "GSAP", percent: 80 },
  ],
  backend: [
    { name: "Node.js / Express", percent: 82 },
    { name: "Python / Django", percent: 75 },
    { name: "GraphQL", percent: 70 },
    { name: "REST APIs", percent: 90 },
  ],
  database: [
    { name: "PostgreSQL", percent: 78 },
    { name: "MongoDB", percent: 80 },
    { name: "Redis", percent: 65 },
    { name: "Firebase", percent: 85 },
  ],
  tools: [
    { name: "Git / GitHub", percent: 95 },
    { name: "Figma", percent: 88 },
    { name: "Docker", percent: 70 },
    { name: "AWS / Vercel", percent: 75 },
  ],
};

export const techStack = [
  { name: "React", icon: "FaReact", color: "#61DAFB" },
  { name: "TypeScript", icon: "SiTypescript", color: "#3178C6" },
  { name: "Node.js", icon: "FaNodeJs", color: "#68A063" },
  { name: "Python", icon: "FaPython", color: "#3776AB" },
  { name: "MongoDB", icon: "SiMongodb", color: "#47A248" },
  { name: "Tailwind", icon: "SiTailwindcss", color: "#06B6D4" },
  { name: "Figma", icon: "FaFigma", color: "#F24E1E" },
  { name: "Git", icon: "FaGitAlt", color: "#F05032" },
];

export const education = [
  {
    id: 1,
    type: "education",
    period: "2022 - 2027",
    title: "B.Sc in Computer Science and Engineering",
    organization: "Gopalganj Science and Technology University",
    description:
      "Graduated with distinction. Specialized in Software Engineering.",
    icon: "HiAcademicCap",
  },
  {
    id: 2,
    type: "education",
    period: "2026 - 2027",
    title: "Full Stack Bootcamp",
    organization: "Programming Hero Level-1 / Level -2 Completed",
    description:
      "Intensive 6-month bootcamp covering modern full stack web development, algorithms, databse design, and system design.",
    icon: "HiAcademicCap",
  },
];

export const experience = [
  {
    id: 3,
    type: "Frontend ",
    period: "3 month",
    title: "Self Project/Freelance",
    organization: "",
    description: "Develop a SaaS Product",
    icon: "HiBriefcase",
  },
  //{
  //  id: 4,
  //  type: "experience",
  //  period: "2021 - 2023",
  //  title: "UI/UX Designer & Developer",
  //  organization: "Creative Horizon",
  //  description:
  //    "Designed and built pixel-perfect interfaces for fintech applications serving 2M+ users.",
  //  icon: "HiBriefcase",
  //},
  //{
  //  id: 5,
  //  type: "experience",
  //  period: "2020 - 2021",
  //  title: "Frontend Developer",
  //  organization: "Startup Studio",
  //  description:
  //    "Built brand identities and web experiences for 15+ early-stage startups and agencies.",
  //  icon: "HiBriefcase",
  //},
];

export const projects = [
  {
    id: 1,
    title: "Gopalganj Language Academy",
    description:
      "Complete brand and website design for a productivity Language startup.",
    category: "design",
    tags: ["Agency Website", "Frontend", "Backend", "Brand Strategy"],
    image: projectDurotan,
    liveUrl: "https://glacenter.com/",
    githubUrl: "private",
    year: "2024",
    role: "Lead Product Designer",
    featured: true,
  },
  {
    id: 2,
    title: "AI Analytics Dashboard",
    description:
      "Modern analytics dashboard with AI-powered insights, dark mode, and real-time data visualization.",
    category: "frontend",
    tags: ["React", "TypeScript", "Recharts", "TailwindCSS"],
    image: projectAiDashboard,
    liveUrl: "#",
    githubUrl: "#",
    year: "2024",
    role: "Full Stack Developer",
    featured: true,
  },
  {
    id: 3,
    title: "Restaurants Operating System",
    description:
      "Restaurant SaaS Platform – A modern restaurant management system with QR code menu, online ordering, table management, order tracking, and admin dashboard for restaurant owners.",
    category: "fullstack",
    tags: [
      "Next.js",
      "GSAP",
      "Framer Motion",
      "Tailwind",
      "MongoDB",
      "Soket.IO",
    ],
    image: projectLandingPage,
    liveUrl: "https://saas-frontend-gules.vercel.app/",
    githubUrl: "https://github.com/Arun-DEV-prog/saas_restuarant_os",
    year: "2027",
    role: "Full Stack Developer",
    featured: true,
  },
];

export const projectCategories = [
  { id: "all", label: "All" },
  { id: "frontend", label: "Frontend" },
  { id: "fullstack", label: "Full Stack" },
  { id: "design", label: "Design" },
  { id: "backend", label: "Backend" },
];

export const services = [
  {
    id: 1,
    icon: "HiCode",
    title: "Frontend Development",
    shortDesc: "Pixel-perfect, performant React applications",
    description:
      "I build blazing-fast, accessible, and maintainable frontend applications using React, TypeScript, and modern tooling. From simple landing pages to complex SPAs.",
    features: [
      "React / Next.js",
      "TypeScript",
      "Performance Optimization",
      "Accessibility (WCAG)",
      "Testing (Jest / Cypress)",
    ],
    price: "Starting at $1000",
  },
  {
    id: 2,
    icon: "HiPaintBrush",
    title: "UI/UX Design",
    shortDesc: "Beautiful interfaces backed by user research",
    description:
      "I design intuitive and visually stunning interfaces using Figma. My process includes user research, wireframing, prototyping, and handoff-ready design systems.",
    features: [
      "Figma Design",
      "Design Systems",
      "User Research",
      "Prototyping",
      "Interaction Design",
    ],
    price: "Starting at $1,500",
  },
  {
    id: 3,
    icon: "HiServer",
    title: "Full Stack Development",
    shortDesc: "End-to-end web applications",
    description:
      "Full-stack solutions using Node.js, databases, and cloud deployment. I handle everything from database design to API development to frontend integration.",
    features: [
      "Node.js / Express",
      "REST / GraphQL APIs",
      "Database Design",
      "Cloud Deployment",
      "CI/CD Pipelines",
    ],
    price: "Starting at $1000",
  },
  {
    id: 4,
    icon: "HiSparkles",
    title: "Animation & Motion",
    shortDesc: "Engaging micro-interactions and animations",
    description:
      "Transform static designs into immersive experiences with GSAP, Framer Motion, and CSS animations. Scroll-triggered animations, page transitions, and interactive elements.",
    features: [
      "GSAP ScrollTrigger",
      "Framer Motion",
      "CSS Animations",
      "3D WebGL Effects",
      "Performance Tuning",
    ],
    price: "Starting at $800",
  },
];

export const testimonials = [
  {
    id: 1,
    name: "Priya Sharma",
    role: "CEO, TechVenture",
    avatar: null,
    rating: 5,
    text: "Arun delivered an absolutely stunning e-commerce platform that exceeded all expectations. His attention to detail and the animations he implemented made our product feel premium. Sales increased by 40% after launch.",
  },
  {
    id: 2,
    name: "James Wilson",
    role: "Product Manager, Fintech Co",
    avatar: null,
    rating: 5,
    text: "Working with Arun was a fantastic experience. He translated our complex requirements into a beautiful, intuitive dashboard. The code quality was exceptional and delivery was ahead of schedule.",
  },
  {
    id: 3,
    name: "Sarah Chen",
    role: "Founder, DesignLab",
    avatar: null,
    rating: 5,
    text: "Arun's design system has transformed how our team works. 80+ components, perfect documentation, and it scales beautifully. Best investment we've made for our frontend team.",
  },
  {
    id: 4,
    name: "Raj Patel",
    role: "CTO, SaaS Startup",
    avatar: null,
    rating: 5,
    text: "The landing page Arun built for us converts at 12% – our highest ever. The animations are smooth, the performance is stellar, and the design is simply gorgeous. Highly recommended!",
  },
];

export const awards = [
  {
    title: "Project Showing at GSTU FEST-2027",
    org: "Saas plaltform",
    year: "2027",
  },
  //{ title: "Best UI Design", org: "CSS Design Awards", year: "2023" },
  //{ title: "Honorable Mention", org: "Awwwards", year: "2023" },
  //{ title: "Top Developer", org: "Product Hunt", year: "2022" },
];

export const navItems = [
  { id: "home", label: "Home", icon: "HiHome" },
  { id: "about", label: "About", icon: "HiUser" },
  { id: "experience", label: "Experience", icon: "HiBriefcase" },
  { id: "portfolio", label: "Portfolio", icon: "HiFolder" },
  { id: "services", label: "Services", icon: "HiSparkles" },
  { id: "skills", label: "Skills", icon: "HiChip" },
  { id: "testimonials", label: "Testimonials", icon: "HiChatBubbleLeft" },
  { id: "contact", label: "Contact", icon: "HiEnvelope" },
];
