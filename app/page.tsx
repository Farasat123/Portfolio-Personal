"use client";

import Image from "next/image";
import { useMemo, useState, useEffect, type ComponentType } from "react";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { toast } from "react-hot-toast";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowRight,
  FaProjectDiagram,
  FaNetworkWired,
  FaKey,
  FaShieldAlt,
  FaCss3Alt,
  FaCode,
  FaDatabase,
  FaBrain,
  FaChartLine,
  FaRobot,
  FaGoogle,
  FaBookOpen,
  FaLayerGroup,
  FaJava,
  FaCodeBranch,
  FaMobileAlt,
  FaChartBar,
  FaTable,
  FaFileExcel,
  FaTasks,
  FaClipboardList,
  FaStickyNote,
  FaBug,
  FaCheckCircle,
  FaChevronLeft,
  FaChevronRight,
  FaExternalLinkAlt,
} from "react-icons/fa";
import {
  SiReact,
  SiNextdotjs,
  SiHtml5,
  SiTailwindcss,
  SiJavascript,
  SiTypescript,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiPython,
  SiTensorflow,
  SiScikitlearn,
  SiPandas,
  SiNumpy,
  SiGit,
  SiGithub,
  SiPostman,
  SiSqlite,
  SiSupabase,
  SiFirebase,
} from "react-icons/si";
import { Mail, Phone, Copy } from "lucide-react";
import Navbar from "./components/Navbar";
import ScrollProgress from "./components/ScrollProgress";

type ProjectCategory = "MERN Stack" | "AI/ML";

const projects: Array<{
  title: string;
  description: string;
  tech: string[];
  category: ProjectCategory;
  image?: string;
  githubUrl?: string;
  liveUrl?: string;
}> = [
  {
    title: "Fusion Electronics Stroe",
    description:
      "A E-Commerce Store developed for Electronic Products Using MERN Stack and some other technologies",
    tech: ["MERN Stack", "E-Commerce", "JavaScript", "Keyword Search", "Recommendation"],
    category: "MERN Stack",
    image: "/projects/Fusion.png",
    liveUrl: "https://fusion-ecommerce-app.vercel.app/",
    githubUrl: "https://github.com/Farasat123/E-Commerce-Website-Advanced-",
  },
  {
    title: "Cloting E-Commerce Stroe",
    description:
      "A Full-Featured E-Commerce Platform for Clothing and Fashion Products Built with MERN Stack",
    tech: ["MERN Stack", "E-Commerce", "React", "Node.js", "MongoDB"],
    category: "MERN Stack",
    image: "/projects/Anatica.png",
    liveUrl: "https://anastacia-mern-ecommerce-website.onrender.com/",
    githubUrl: "https://github.com/Farasat123/E-Commerce-MERN-Stack-",
  },
  {
    title: "Blog Summarizer Web App",
    description:
      "An intelligent web application that summarizes blog posts and articles using AI-powered text processing and MERN Stack technologies",
    tech: ["MERN Stack", "React", "Node.js", "JavaScript"],
    category: "MERN Stack",
    image: "/projects/Blog.png",
    githubUrl: "https://github.com/Farasat123/Blog_Summarizer",
  },
  {
    title: "Movie World",
    description:
      "A comprehensive movie database and discovery platform built with MERN Stack featuring search, recommendations, and user reviews",
    tech: ["React", "API Integration"],
    category: "MERN Stack",
    image: "/projects/Movie.png",
    githubUrl: "https://github.com/Farasat123/Movie-Website",
  },
  {
    title: "Resturent Online Reservation",
    description:
      "A full-featured restaurant reservation and management system built with MERN Stack allowing users to book tables and manage reservations",
    tech: ["Node", "React", "Reservations"],
    category: "MERN Stack",
    image: "/projects/Resturant.png",
    githubUrl: "https://github.com/Farasat123/Resturant-Site",
  },
  {
    title: "Flashcard Study Web",
    description:
      "An interactive flashcard study application built with MERN Stack that helps users learn and retain information through spaced repetition",
    tech: ["React"],
    category: "MERN Stack",
    image: "/projects/Flashcard.png",
    githubUrl: "https://github.com/Farasat123/FlashCard-Study-Web",
  },
  {
    title: "Breast Cancer ANN Model",
    description:
      "Artificial Neural Network for breast cancer prediction and classification.",
    tech: ["Python", "TensorFlow", "Scikit-Learn"],
    category: "AI/ML",
  },
  {
    title: "Chess Game in Python",
    description:
      "Interactive chess game featuring core rule logic and graphical interface.",
    tech: ["Python", "Game Logic", "UI"],
    category: "AI/ML",
    image: "/projects/chess.png",
  },
  {
    title: "Muffin Classification Dataset",
    description:
      "A machine learning dataset and classifier for muffin vs cupcake classification using image processing and deep learning techniques",
    tech: ["Python", "Machine Learning", "Image Classification", "TensorFlow"],
    category: "AI/ML",
    githubUrl: "https://github.com/SyedFarasatAbbas/Muffin_Classification_Dataset",
  },
  {
    title: "Ludo in Python",
    description:
      "An interactive Ludo board game implementation in Python with AI opponents and full game logic",
    tech: ["Python", "Game Logic", "UI", "Algorithms"],
    category: "AI/ML",
    image: "/projects/Ludo.jpg",
    githubUrl: "https://github.com/SyedFarasatAbbas/Ludo-Python",
  },
];

const certifications = [
  {
    title: "AI for Everyone",
    link: "https://drive.google.com/file/d/1EwkMgr8pS8KvoJu7QnwlS8Hzjbpbj4jj/view?usp=sharing",
  },
  {
    title: "HackerRank Java (Basic)",
    link: "https://drive.google.com/file/d/1qPeRgz436dMJHRFeMe2KsxkPyHgEHbIY/view?usp=sharing",
  },
  {
    title: "Agile Project Management",
    link: "https://drive.google.com/file/d/1xKTXJYhs2s4pvwdngMuSSzqRfPXV0ybJ/view?usp=sharing",
  },
  {
    title: "Data Science By Google",
    link: "https://drive.google.com/file/d/11Fpzu2F4eL84WbF-u-74oVj8BlH30GYN/view?usp=sharing",
  },
  {
    title: "Mockup in Figma",
    link: "https://drive.google.com/file/d/11Ml9rgguf0xnmVnAv1s6RH8FzUyCjxmF/view?usp=sharing",
  },
  {
    title: "Github By IBM",
    link: "https://drive.google.com/file/d/1i8B7ErA7E6_JYb_0W2nvEvG-yt8Db7VH/view?usp=sharing",
  },
  {
    title: "Intro to Android MAD",
    link: "https://drive.google.com/file/d/1LgsvOg3yq5dao6BHCo-8KupdWiKk3r09/view?usp=sharing",
  },
  {
    title: "Prompt Engineering By Google",
    link: "https://drive.google.com/file/d/1zI2_oBL_Vt4dhz7efD1UHjno2lLe7WUe/view?usp=sharing",
  },
  {
    title: "Intro to Python",
    link: "https://drive.google.com/file/d/1Rhg-9U2spxN3oaiK0y1rd6RtrxdktqeD/view?usp=sharing",
  },
  {
    title: "Software Architecture",
    link: "https://drive.google.com/file/d/19-3-UunvlJx5YPIq75FX4c0ALceUKIwU/view?usp=sharing",
  },
  {
    title: "Intro to Data Science",
    link: "https://drive.google.com/file/d/1bIAsSWhRn0f88CtIWS26cOEfczk99y67/view?usp=sharing",
  },
];

type SkillItem = {
  name: string;
  icon: ComponentType<{ className?: string }>;
};

const skillGroups: { category: string; skills: SkillItem[] }[] = [
  {
    category: "Frontend",
    skills: [
      { name: "React.js", icon: SiReact },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "HTML5", icon: SiHtml5 },
      { name: "CSS3", icon: FaCss3Alt },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "JavaScript", icon: SiJavascript },
      { name: "TypeScript", icon: SiTypescript },
    ],
  },
  {
    category: "Languages",
    skills: [
      { name: "Java", icon: FaJava },
      { name: "C++", icon: FaCodeBranch },
      { name: "Python", icon: SiPython },
      { name: "JavaScript", icon: SiJavascript },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Kotlin", icon: FaMobileAlt },
    ],
  },
  {
    category: "Backend",
    skills: [
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Express.js", icon: SiExpress },
      { name: "REST APIs", icon: FaNetworkWired },
      { name: "CRUD Operations", icon: FaProjectDiagram },
      { name: "API Integration", icon: FaNetworkWired },
      { name: "OAuth", icon: FaKey },
      { name: "JWT", icon: FaShieldAlt },
    ],
  },
  {
    category: "Database",
    skills: [
      { name: "MongoDB", icon: SiMongodb },
      { name: "MySQL", icon: SiMysql },
      { name: "Supabase", icon: SiSupabase },
      { name: "SQLite", icon: SiSqlite },
    ],
  },
  {
    category: "Machine Learning / AI",
    skills: [
      { name: "Python", icon: SiPython },
      { name: "Matplotlib", icon: FaChartLine },
      { name: "TensorFlow", icon: SiTensorflow },
      { name: "PyTorch", icon: FaLayerGroup },
      { name: "Keras", icon: FaLayerGroup },
      { name: "Scikit-Learn", icon: SiScikitlearn },
      { name: "Pandas", icon: SiPandas },
      { name: "NumPy", icon: SiNumpy },
      { name: "Transformers", icon: FaRobot },
      { name: "Pinecone", icon: FaDatabase },
      { name: "Chroma", icon: FaProjectDiagram },
      { name: "Vector DB", icon: FaDatabase },
      { name: "Jupyter", icon: FaBookOpen },
      { name: "Notebook LM", icon: FaGoogle },
      { name: "Google Colab", icon: FaGoogle },
      { name: "NLP", icon: FaBrain },
    ],
  },
  {
    category: "Tools & Platforms",
    skills: [
      { name: "Git", icon: SiGit },
      { name: "GitHub", icon: SiGithub },
      { name: "Postman", icon: SiPostman },
      { name: "VS Code", icon: FaCode },
      { name: "Firebase", icon: SiFirebase },
    ],
  },
  {
    category: "Data Analytics",
    skills: [
      { name: "Power BI", icon: FaChartBar },
      { name: "Tableau", icon: FaTable },
      { name: "Matlib", icon: FaChartLine },
      { name: "Pandas", icon: SiPandas },
      { name: "Microsoft Excel", icon: FaFileExcel },
    ],
  },
  {
    category: "Project Management Tools",
    skills: [
      { name: "Jira", icon: FaTasks },
      { name: "Trello", icon: FaClipboardList },
      { name: "Notion", icon: FaStickyNote },
      { name: "Monday", icon: FaProjectDiagram },
      { name: "ClickUp", icon: FaLayerGroup },
    ],
  },
  {
    category: "SQA and Testing",
    skills: [
      { name: "Selenium", icon: FaBug },
      { name: "JUnit", icon: FaCheckCircle },
    ],
  },
];

const stats = [
  { label: "Projects", value: "10+" },
  { label: "Certifications", value: "10+" },
  { label: "Technologies", value: "6+" },
];

const sectionFade = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7 } },
};

// Animated Counter Component
function AnimatedCounter({ value }: { value: string }) {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const numValue = parseInt(value.replace(/[^0-9]/g, ''));

  useEffect(() => {
    if (!hasStarted) return;

    let current = 0;
    const increment = Math.ceil(numValue / 50);
    const interval = setInterval(() => {
      current += increment;
      if (current >= numValue) {
        setCount(numValue);
        clearInterval(interval);
      } else {
        setCount(current);
      }
    }, 100);

    return () => clearInterval(interval);
  }, [hasStarted, numValue]);

  return (
    <motion.span
      onViewportEnter={() => setHasStarted(true)}
      viewport={{ once: true }}
    >
      {count}+
    </motion.span>
  );
}

export default function Home() {
  const [projectFilter, setProjectFilter] = useState<ProjectCategory>(
    "MERN Stack"
  );
  const [currentProjectIndex, setCurrentProjectIndex] = useState(0);
  const [selectedCert, setSelectedCert] = useState<string | null>(null);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const filteredProjects = projects.filter(
    (project) => project.category === projectFilter
  );

  const contactLinks = useMemo(
    () => [
      { icon: Mail, label: "Email", value: "syedfarasatabbas.bscsfkhp@iba-suk.edu.pk" },
      { icon: Phone, label: "Phone", value: "+92 310-3573334" },
    ],
    []
  );

  const handleCopy = async (value: string) => {
    await navigator.clipboard.writeText(value);
    toast.success("Copied to clipboard");
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    toast.success("Message sent. I will respond shortly.");
    setFormState({ name: "", email: "", subject: "", message: "" });
  };

  const handlePrevProject = () => {
    setCurrentProjectIndex((prev) =>
      prev === 0 ? filteredProjects.length - 1 : prev - 1
    );
  };

  const handleNextProject = () => {
    setCurrentProjectIndex((prev) =>
      filteredProjects.length > 0
        ? (prev + 1) % filteredProjects.length
        : 0
    );
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-transparent text-slate-900 dark:bg-transparent dark:text-slate-100">
      <ScrollProgress />
      <Navbar />

      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[-10%] top-[-20%] h-[420px] w-[420px] rounded-full bg-[#5b75ff]/30 blur-[140px]" />
        <div className="absolute right-[-15%] top-[10%] h-[360px] w-[360px] rounded-full bg-[#42e6c6]/25 blur-[140px]" />
        <div className="absolute bottom-[-20%] left-[20%] h-[460px] w-[460px] rounded-full bg-[#7b5bff]/20 blur-[160px]" />
      </div>

      <main className="relative mx-auto flex w-full max-w-6xl flex-col gap-20 px-4 pb-20 pt-24 sm:gap-24 sm:px-8 sm:pb-24 sm:pt-28 lg:gap-28 lg:px-12">
        <section
          id="home"
          className="grid items-center gap-8 sm:gap-10 lg:grid-cols-[1.1fr_0.9fr]"
        >
          <motion.div
            initial="hidden"
            animate="show"
            variants={sectionFade}
            className="flex flex-col gap-6"
          >
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">
              Syed Farasat Abbas
            </p>
            <h1 className="text-4xl font-semibold leading-tight text-slate-900 dark:text-white sm:text-5xl">
              Hi, I&apos;m <span className="text-[#4f77ff] dark:text-[#6aa9ff]">Syed Farasat Abbas</span>
            </h1>
            <div className="text-xl text-slate-700 dark:text-slate-200 sm:text-2xl">
              <TypeAnimation
                sequence={[
                  "MERN Stack Developer",
                  1400,
                  "Machine Learning Enthusiast",
                  1400,
                  "Full-Stack Product Engineer",
                  1400,
                ]}
                repeat={Infinity}
              />
            </div>
            <p className="max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-300">
              Building scalable web applications, AI-powered solutions, and modern
              digital experiences with clean architecture and innovative
              technologies.
            </p>
            <div className="flex flex-wrap gap-3 sm:gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-[#4f9dff] px-5 py-2.5 text-xs font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:bg-[#6bb4ff] sm:px-6 sm:py-3 sm:text-sm"
              >
                View Projects <FaArrowRight />
              </a>
              <a
                href="/resume.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-5 py-2.5 text-xs font-semibold text-slate-900 transition hover:-translate-y-0.5 hover:border-slate-400 dark:border-white/20 dark:text-white dark:hover:border-white/50 sm:px-6 sm:py-3 sm:text-sm"
              >
                Download Resume
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-slate-900/10 px-5 py-2.5 text-xs font-semibold text-slate-900 transition hover:-translate-y-0.5 hover:bg-slate-900/20 dark:bg-white/10 dark:text-white dark:hover:bg-white/20 sm:px-6 sm:py-3 sm:text-sm"
              >
                Contact Me
              </a>
            </div>
            <div className="flex items-center gap-4 text-lg">
              <a
                className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200/70 bg-white/70 text-slate-500 transition hover:-translate-y-0.5 hover:border-slate-400 hover:text-slate-900 dark:border-white/10 dark:bg-white/5 dark:text-white/80 dark:hover:border-white/40 dark:hover:text-white"
                href="https://github.com/Farasat123"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <FaGithub />
              </a>
              <a
                className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200/70 bg-white/70 text-slate-500 transition hover:-translate-y-0.5 hover:border-slate-400 hover:text-slate-900 dark:border-white/10 dark:bg-white/5 dark:text-white/80 dark:hover:border-white/40 dark:hover:text-white"
                href="https://www.linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedin />
              </a>
              <a
                className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200/70 bg-white/70 text-slate-500 transition hover:-translate-y-0.5 hover:border-slate-400 hover:text-slate-900 dark:border-white/10 dark:bg-white/5 dark:text-white/80 dark:hover:border-white/40 dark:hover:text-white"
                href="mailto:syedfarasatabbas.bscsfkhp@iba-suk.edu.pk"
                aria-label="Email"
              >
                <FaEnvelope />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative flex items-center justify-center"
          >
            <div className="absolute h-64 w-64 rounded-full bg-[#5b75ff]/25 blur-[80px]" />
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 6, repeat: Infinity }}
              className="relative h-72 w-72 overflow-hidden rounded-full border border-slate-200/70 bg-gradient-to-br from-slate-200/40 via-white/70 to-transparent shadow-2xl dark:border-white/20 dark:from-white/10 dark:via-white/5"
            >
              <Image
                src="/projects/Pic01.jpeg"
                alt="Syed Farasat Abbas"
                fill
                className="object-cover"
                priority
              />
            </motion.div>
          </motion.div>
        </section>

        <section id="about" className="scroll-mt-28">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={sectionFade}
            className="grid gap-10 rounded-3xl border border-slate-200/70 bg-white/70 p-8 shadow-lg backdrop-blur dark:border-white/10 dark:bg-white/5"
          >
            <div className="flex flex-col gap-4">
              <h2 className="text-3xl font-semibold text-slate-900 dark:text-white">About</h2>
              <p className="text-base leading-7 text-slate-600 dark:text-slate-300">
                I am a passionate Software Engineering student and MERN Stack
                Developer with strong expertise in developing scalable, modern,
                and user-centric web applications. Alongside full-stack
                development, I actively explore Machine Learning and Artificial
                Intelligence technologies to build intelligent and impactful
                digital solutions.
              </p>
              <p className="text-base leading-7 text-slate-600 dark:text-slate-300">
                I enjoy solving real-world problems through clean code, optimized
                system design, and modern development practices. My experience
                includes working on frontend and backend technologies, database
                management, API integration, and AI-powered applications.
              </p>
              <p className="text-base leading-7 text-slate-600 dark:text-slate-300">
                Currently pursuing a Bachelor&apos;s degree in Software Engineering
                from Sukkur IBA University, I continuously strive to improve my
                technical expertise and contribute to innovative software
                solutions.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {stats.map((stat) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="group rounded-2xl border-2 border-slate-200/70 bg-white px-5 py-6 dark:border-white/10 dark:bg-slate-950/60 transition duration-300 hover:-translate-y-2 hover:border-[#4f77ff] hover:shadow-lg hover:shadow-[#4f77ff]/30 dark:hover:border-[#6aa9ff] dark:hover:shadow-[#6aa9ff]/20"
                >
                  <p className="text-3xl font-semibold text-slate-900 dark:text-white group-hover:text-[#4f77ff] dark:group-hover:text-[#6aa9ff] transition duration-300">
                    <AnimatedCounter value={stat.value} />
                  </p>
                  <p className="text-sm text-slate-500 dark:text-slate-400 group-hover:text-slate-700 dark:group-hover:text-slate-200 transition duration-300">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        <section id="skills" className="scroll-mt-28">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={sectionFade}
            className="flex flex-col gap-8"
          >
            <div>
              <h2 className="text-3xl font-semibold text-slate-900 dark:text-white">Skills</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Click each category to reveal the skill stack.
              </p>
            </div>
            <div className="grid gap-4">
              {skillGroups.map((group) => (
                <motion.details
                  key={group.category}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="group rounded-2xl border-2 border-slate-200/70 bg-white/70 px-6 py-5 backdrop-blur dark:border-white/10 dark:bg-white/5 transition duration-300 hover:-translate-y-2 hover:border-[#4f77ff] hover:shadow-xl hover:shadow-[#4f77ff]/30 dark:hover:border-[#6aa9ff] dark:hover:shadow-[#6aa9ff]/20"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between text-lg font-medium text-slate-900 dark:text-white group-hover:text-[#4f77ff] dark:group-hover:text-[#6aa9ff] transition duration-300">
                    {group.category}
                    <span className="rounded-full border border-slate-200/70 bg-slate-900/5 px-3 py-1 text-xs text-slate-500 transition group-open:rotate-6 group-hover:border-[#4f77ff]/50 group-hover:text-[#4f77ff] dark:border-white/10 dark:bg-white/10 dark:text-slate-300 dark:group-hover:border-[#6aa9ff]/50 dark:group-hover:text-[#6aa9ff]">
                      {group.skills.length} skills
                    </span>
                  </summary>
                  <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                    {group.skills.map((skill) => (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4 }}
                        className="group/skill rounded-xl border-2 border-slate-200/70 bg-white px-4 py-3 text-sm text-slate-700 dark:border-white/10 dark:bg-slate-950/50 dark:text-slate-200 transition duration-300 hover:-translate-y-1 hover:border-[#4f77ff] hover:shadow-lg hover:shadow-[#4f77ff]/30 dark:hover:border-[#6aa9ff] dark:hover:shadow-[#6aa9ff]/20"
                      >
                        <div className="flex items-center gap-2 group-hover/skill:text-[#4f77ff] dark:group-hover/skill:text-[#6aa9ff] transition duration-300">
                          <skill.icon className="h-4 w-4 text-[#4f9dff] dark:text-[#6aa9ff] transition duration-300" />
                          <span>{skill.name}</span>
                        </div>
                        <div className="mt-2 h-1.5 w-full rounded-full bg-slate-200 dark:bg-white/10">
                          <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-[#4f9dff] to-[#5ef2d6] group-hover/skill:shadow-lg group-hover/skill:shadow-[#4f9dff]/50 transition duration-300" />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.details>
              ))}
            </div>
          </motion.div>
        </section>

        <section id="projects" className="scroll-mt-28">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={sectionFade}
            className="flex flex-col gap-8"
          >
            <div>
              <h2 className="text-3xl font-semibold text-slate-900 dark:text-white">Projects</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Premium case studies blending full-stack engineering and ML.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              {["MERN Stack", "AI/ML"].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setProjectFilter(filter as ProjectCategory)}
                  className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${
                    projectFilter === filter
                      ? "border-slate-900 bg-slate-900 text-white dark:border-white dark:bg-white dark:text-slate-900"
                      : "border-slate-200 text-slate-600 hover:border-slate-400 dark:border-white/20 dark:text-slate-300 dark:hover:border-white/50"
                  }`}
                >
                  {filter} Projects
                </button>
              ))}
            </div>
            <div className="relative">
              {filteredProjects.length > 0 && (
                <motion.div
                  key={filteredProjects[currentProjectIndex]?.title}
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ duration: 0.5 }}
                  className="group relative overflow-hidden rounded-3xl border-2 border-black/20 bg-gradient-to-br from-white/90 to-white/70 shadow-[0_18px_45px_rgba(0,0,0,0.14)] backdrop-blur dark:border-black/50 dark:from-white/10 dark:to-white/5 dark:shadow-[0_18px_45px_rgba(0,0,0,0.35)] transition duration-300 hover:-translate-y-2 hover:border-[#4f77ff] hover:shadow-2xl hover:shadow-[#4f77ff]/30 dark:hover:border-[#6aa9ff] dark:hover:shadow-[#6aa9ff]/20"
                >
                  <div className="grid gap-6 p-5 sm:p-6 lg:grid-cols-[0.78fr_1.22fr] items-center min-h-[340px] lg:min-h-[360px]">
                    {/* Image Section */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, delay: 0.1 }}
                      className="relative h-56 sm:h-60 overflow-hidden rounded-2xl border border-slate-200/30 bg-gradient-to-br from-[#a78bfa] via-[#60a5fa] to-[#34d399] shadow-lg dark:border-white/10 dark:from-[#1e3a8a] dark:via-[#0f172a] dark:to-[#1a3a3a]"
                    >
                      {filteredProjects[currentProjectIndex]?.image ? (
                        <Image
                          src={filteredProjects[currentProjectIndex].image}
                          alt={filteredProjects[currentProjectIndex].title}
                          fill
                          className="object-cover"
                          priority
                        />
                      ) : (
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                          <div className="text-5xl sm:text-6xl opacity-30 animate-bounce">📦</div>
                          <p className="mt-3 text-xs sm:text-sm font-semibold text-white/80">Project Preview</p>
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
                    </motion.div>

                    {/* Content Section */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.15 }}
                      className="flex flex-col gap-4"
                    >
                      <div>
                        <div className="flex items-center gap-3 mb-2.5">
                          <span className="inline-flex rounded-full bg-blue-500/20 px-3 py-1 text-xs font-bold text-blue-600 dark:bg-blue-500/30 dark:text-blue-300 group-hover:bg-[#4f77ff]/20 group-hover:text-[#4f77ff] dark:group-hover:bg-[#6aa9ff]/20 dark:group-hover:text-[#6aa9ff] transition duration-300">
                            {filteredProjects[currentProjectIndex]?.category}
                          </span>
                        </div>
                        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-1.5 group-hover:text-[#4f77ff] dark:group-hover:text-[#6aa9ff] transition duration-300">
                          {filteredProjects[currentProjectIndex]?.title}
                        </h2>
                      </div>

                      <p className="text-sm sm:text-base leading-6 sm:leading-7 text-slate-600 dark:text-slate-300 group-hover:text-slate-800 dark:group-hover:text-slate-100 transition duration-300">
                        {filteredProjects[currentProjectIndex]?.description}
                      </p>

                      <div className="flex flex-wrap gap-2 pt-1.5">
                        {filteredProjects[currentProjectIndex]?.tech.map((item) => (
                          <span
                            key={item}
                            className="inline-flex items-center rounded-full border border-slate-300/50 bg-gradient-to-r from-slate-900/10 to-slate-900/5 px-3 py-1.5 text-xs sm:text-sm font-semibold text-slate-700 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#4f77ff] hover:bg-[#4f77ff]/10 hover:text-[#4f77ff] hover:shadow-lg hover:shadow-[#4f77ff]/25 dark:border-white/20 dark:from-white/10 dark:to-white/5 dark:text-white/90 dark:hover:border-[#6aa9ff] dark:hover:bg-[#6aa9ff]/10 dark:hover:text-[#6aa9ff] dark:hover:shadow-[#6aa9ff]/20"
                          >
                            {item}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap gap-3 pt-3">
                        {filteredProjects[currentProjectIndex]?.githubUrl && (
                          <a
                            href={filteredProjects[currentProjectIndex]?.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2.5 rounded-lg border-2 border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-900 transition hover:border-slate-400 hover:shadow-lg dark:border-white/20 dark:bg-slate-900/20 dark:text-white dark:hover:border-white/40"
                          >
                            <FaGithub className="h-4.5 w-4.5" />
                            View Repo
                          </a>
                        )}
                        {filteredProjects[currentProjectIndex]?.liveUrl && (
                          <a
                            href={filteredProjects[currentProjectIndex]?.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2.5 rounded-lg bg-gradient-to-r from-[#4f9dff] to-[#5ef2d6] px-4 py-2 text-sm font-semibold text-white shadow-lg transition hover:shadow-xl hover:-translate-y-0.5 dark:from-[#3b82f6] dark:to-[#06b6d4]"
                          >
                            View Live
                            <FaArrowRight className="h-4.5 w-4.5" />
                          </a>
                        )}
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              )}

              {/* Navigation Arrows */}
              {filteredProjects.length > 1 && (
                <>
                  <button
                    onClick={handlePrevProject}
                    className="absolute left-2 top-auto bottom-3 z-20 rounded-full bg-white p-2.5 text-slate-900 shadow-lg transition hover:scale-110 hover:bg-slate-900 hover:text-white dark:bg-slate-800 dark:text-white dark:hover:bg-white dark:hover:text-slate-900 sm:left-3 sm:top-1/2 sm:bottom-auto sm:-translate-y-1/2 sm:p-3 lg:-translate-x-6"
                    aria-label="Previous project"
                  >
                    <FaChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    onClick={handleNextProject}
                    className="absolute right-2 top-auto bottom-3 z-20 rounded-full bg-white p-2.5 text-slate-900 shadow-lg transition hover:scale-110 hover:bg-slate-900 hover:text-white dark:bg-slate-800 dark:text-white dark:hover:bg-white dark:hover:text-slate-900 sm:right-3 sm:top-1/2 sm:bottom-auto sm:-translate-y-1/2 sm:p-3 lg:translate-x-6"
                    aria-label="Next project"
                  >
                    <FaChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}

              {/* Indicator Dots */}
              {filteredProjects.length > 1 && (
                <div className="mt-6 flex justify-center gap-2">
                  {filteredProjects.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentProjectIndex(index)}
                      className={`h-2.5 rounded-full transition ${
                        index === currentProjectIndex
                          ? "w-8 bg-slate-900 dark:bg-white"
                          : "w-2.5 bg-slate-300 hover:bg-slate-400 dark:bg-white/30 dark:hover:bg-white/50"
                      }`}
                      aria-label={`Go to project ${index + 1}`}
                    />
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </section>

        <section id="certifications" className="scroll-mt-28">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={sectionFade}
            className="flex flex-col gap-6"
          >
            <div>
              <h2 className="text-3xl font-semibold text-slate-900 dark:text-white">
                Certifications
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Industry training, ML credentials, and verified achievements.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {certifications.map((cert) => (
                <div
                  key={cert.title}
                  className="group rounded-2xl border-2 border-slate-200/70 bg-white/70 p-6 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-[#4f77ff] hover:shadow-xl hover:shadow-[#4f77ff]/30 dark:border-white/10 dark:bg-white/5 dark:hover:border-[#6aa9ff] dark:hover:shadow-[#6aa9ff]/20"
                >
                  <h3 className="text-lg font-semibold text-slate-900 transition duration-300 group-hover:text-[#4f77ff] dark:text-white dark:group-hover:text-[#6aa9ff]">
                    {cert.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 transition duration-300 group-hover:text-slate-800 dark:text-slate-300 dark:group-hover:text-slate-100">
                    Premium coursework and verified completion.
                  </p>
                  {cert.link ? (
                    <a
                      className="mt-4 inline-flex rounded-full border border-slate-200 px-4 py-2 text-xs text-slate-900 transition duration-300 hover:-translate-y-0.5 hover:border-[#4f77ff] hover:bg-[#4f77ff]/10 hover:text-[#4f77ff] hover:shadow-lg hover:shadow-[#4f77ff]/25 dark:border-white/20 dark:text-white dark:hover:border-[#6aa9ff] dark:hover:bg-[#6aa9ff]/10 dark:hover:text-[#6aa9ff] dark:hover:shadow-[#6aa9ff]/20"
                      href={cert.link}
                      target="_blank"
                      rel="noreferrer"
                    >
                      View Certificate <FaExternalLinkAlt className="ml-2 h-3 w-3" />
                    </a>
                  ) : (
                    <button
                      className="mt-4 rounded-full border border-slate-200 px-4 py-2 text-xs text-slate-900 transition duration-300 hover:-translate-y-0.5 hover:border-[#4f77ff] hover:bg-[#4f77ff]/10 hover:text-[#4f77ff] hover:shadow-lg hover:shadow-[#4f77ff]/25 dark:border-white/20 dark:text-white dark:hover:border-[#6aa9ff] dark:hover:bg-[#6aa9ff]/10 dark:hover:text-[#6aa9ff] dark:hover:shadow-[#6aa9ff]/20"
                      onClick={() => setSelectedCert(cert.title)}
                    >
                      View Certificate <FaExternalLinkAlt className="ml-2 h-3 w-3" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        <section id="education" className="scroll-mt-28">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={sectionFade}
            className="rounded-3xl border-2 border-slate-200/70 bg-white/70 p-5 shadow-sm backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-[#4f77ff] hover:shadow-2xl hover:shadow-[#4f77ff]/25 sm:p-8 dark:border-white/10 dark:bg-white/5 dark:hover:border-[#6aa9ff] dark:hover:shadow-[#6aa9ff]/20"
          >
            <h2 className="text-3xl font-semibold text-slate-900 transition duration-300 dark:text-white group-hover:text-[#4f77ff] dark:group-hover:text-[#6aa9ff]">Education</h2>
            <div className="mt-6 grid gap-4">
              <div className="group rounded-2xl border-2 border-slate-200/70 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-[#4f77ff] hover:shadow-xl hover:shadow-[#4f77ff]/25 dark:border-white/10 dark:bg-slate-950/60 dark:hover:border-[#6aa9ff] dark:hover:shadow-[#6aa9ff]/20">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-500 transition duration-300 dark:text-slate-400 group-hover:text-[#4f77ff] dark:group-hover:text-[#6aa9ff]">
                  2022 - 2026
                </p>
                <h3 className="mt-2 text-xl font-semibold text-slate-900 transition duration-300 dark:text-white group-hover:text-[#4f77ff] dark:group-hover:text-[#6aa9ff]">
                  BS Software Engineering
                </h3>
                <p className="text-sm text-slate-600 transition duration-300 dark:text-slate-300 group-hover:text-slate-800 dark:group-hover:text-slate-100">Sukkur IBA University</p>
                <div className="mt-4 grid gap-4 text-sm text-slate-600 transition duration-300 dark:text-slate-300 group-hover:text-slate-800 dark:group-hover:text-slate-100">
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">
                      Relevant coursework
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {[
                        "AI",
                        "ML",
                        "Data Structures",
                        "Data Science",
                        "OOP",
                        "Programming Fundamentals",
                        "Software Testing",
                        "Software Project Management",
                        "Software Quality Assurance",
                        "Web Development",
                        "App Development",
                        "Software Architecture Design",
                      ].map((course) => (
                        <span
                          key={course}
                          className="rounded-full border border-slate-200/80 bg-slate-900/5 px-3 py-1 text-xs font-medium text-slate-700 transition duration-300 group-hover:border-[#4f77ff]/40 group-hover:bg-[#4f77ff]/10 group-hover:text-[#4f77ff] dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:group-hover:border-[#6aa9ff]/40 dark:group-hover:bg-[#6aa9ff]/10 dark:group-hover:text-[#6aa9ff]"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                  <p>Academic focus on scalable systems and architecture</p>
                </div>
              </div>
              <div className="group rounded-2xl border-2 border-slate-200/70 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-[#4f77ff] hover:shadow-xl hover:shadow-[#4f77ff]/25 dark:border-white/10 dark:bg-slate-950/60 dark:hover:border-[#6aa9ff] dark:hover:shadow-[#6aa9ff]/20">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-500 transition duration-300 dark:text-slate-400 group-hover:text-[#4f77ff] dark:group-hover:text-[#6aa9ff]">
                  2020 - 2022
                </p>
                <h3 className="mt-2 text-xl font-semibold text-slate-900 transition duration-300 dark:text-white group-hover:text-[#4f77ff] dark:group-hover:text-[#6aa9ff]">
                  Superior Science College Khairpur
                </h3>
                <p className="text-sm text-slate-600 transition duration-300 dark:text-slate-300 group-hover:text-slate-800 dark:group-hover:text-slate-100">
                  Higher Secondary Education
                </p>
              </div>
            </div>
          </motion.div>
        </section>

        <section id="contact" className="scroll-mt-28">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={sectionFade}
            className="grid gap-8 rounded-3xl border border-slate-200/70 bg-white/70 p-5 lg:grid-cols-[0.6fr_1fr] sm:p-8 dark:border-white/10 dark:bg-white/5"
          >
            <div className="flex flex-col gap-6">
              <div>
                <h2 className="text-3xl font-semibold text-slate-900 dark:text-white">Contact</h2>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                  Let&apos;s discuss collaborations, product ideas, or ML-driven
                  solutions.
                </p>
              </div>
              <div className="grid gap-4">
                {contactLinks.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-start justify-between gap-3 rounded-2xl border border-slate-200/70 bg-white px-4 py-3 sm:items-center dark:border-white/10 dark:bg-slate-950/60"
                  >
                    <div className="flex min-w-0 items-center gap-3 text-sm text-slate-700 dark:text-slate-200">
                      <item.icon className="h-5 w-5 text-[#6aa9ff]" />
                      <span className="break-all sm:break-normal">{item.value}</span>
                    </div>
                    <button
                      onClick={() => handleCopy(item.value)}
                      className="rounded-full border border-slate-200 p-2 text-slate-500 transition hover:border-slate-400 hover:text-slate-900 dark:border-white/10 dark:text-white/70 dark:hover:border-white/40 dark:hover:text-white"
                    >
                      <Copy className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
              <div className="flex gap-3 text-sm text-slate-600 dark:text-slate-300">
                <a
                  href="https://github.com/Farasat123"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-slate-200 px-4 py-2 transition hover:border-slate-400 dark:border-white/10 dark:hover:border-white/40"
                >
                  GitHub
                </a>
                <a
                  href="mailto:syedfarasatabbas.bscsfkhp@iba-suk.edu.pk"
                  className="rounded-full border border-slate-200 px-4 py-2 transition hover:border-slate-400 dark:border-white/10 dark:hover:border-white/40"
                >
                  Email
                </a>
              </div>
            </div>
            <form onSubmit={handleSubmit} className="grid gap-4">
              <div className="grid gap-4 md:grid-cols-2">
                <input
                  className="rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 dark:border-white/10 dark:bg-slate-950/50 dark:text-white dark:placeholder:text-slate-500"
                  placeholder="Name"
                  value={formState.name}
                  onChange={(event) =>
                    setFormState({ ...formState, name: event.target.value })
                  }
                  required
                />
                <input
                  className="rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 dark:border-white/10 dark:bg-slate-950/50 dark:text-white dark:placeholder:text-slate-500"
                  placeholder="Email"
                  type="email"
                  value={formState.email}
                  onChange={(event) =>
                    setFormState({ ...formState, email: event.target.value })
                  }
                  required
                />
              </div>
              <input
                className="rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 dark:border-white/10 dark:bg-slate-950/50 dark:text-white dark:placeholder:text-slate-500"
                placeholder="Subject"
                value={formState.subject}
                onChange={(event) =>
                  setFormState({ ...formState, subject: event.target.value })
                }
                required
              />
              <textarea
                className="min-h-[140px] rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 dark:border-white/10 dark:bg-slate-950/50 dark:text-white dark:placeholder:text-slate-500"
                placeholder="Message"
                value={formState.message}
                onChange={(event) =>
                  setFormState({ ...formState, message: event.target.value })
                }
                required
              />
              <button
                type="submit"
                className="rounded-full bg-gradient-to-r from-[#4f9dff] to-[#5ef2d6] px-6 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5"
              >
                Send Message
              </button>
            </form>
          </motion.div>
        </section>
      </main>

      <footer className="border-t border-slate-200/70 bg-white/70 dark:border-white/10 dark:bg-slate-950/80">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-center text-sm text-slate-500 sm:px-6 sm:text-left dark:text-slate-400 sm:flex-row">
          <p>© 2026 Syed Farasat Abbas. All Rights Reserved.</p>
          <div className="flex gap-4">
            <a href="#home" className="hover:text-slate-900 dark:hover:text-white">
              Home
            </a>
            <a href="#projects" className="hover:text-slate-900 dark:hover:text-white">
              Projects
            </a>
            <a href="#contact" className="hover:text-slate-900 dark:hover:text-white">
              Contact
            </a>
          </div>
          <p>Built with Next.js & Tailwind CSS</p>
        </div>
      </footer>

      {selectedCert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 sm:px-6">
          <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 text-center dark:border-white/15 dark:bg-slate-950">
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{selectedCert}</h3>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
              Certificate preview placeholder. Add your actual credential image
              here.
            </p>
            <button
              className="mt-5 rounded-full border border-slate-200 px-4 py-2 text-xs text-slate-900 dark:border-white/20 dark:text-white"
              onClick={() => setSelectedCert(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
