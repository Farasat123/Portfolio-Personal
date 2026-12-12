/**
 * Single source of truth for portfolio content.
 * Edit text here: section components only render this data.
 */

export const profile = {
  name: "Syed Farasat Abbas",
  shortName: "Farasat",
  roles: ["Software Engineer", "MERN Stack Developer", "AI/ML Enthusiast"],
  headline: "Building Scalable Web Applications & Intelligent Digital Solutions.",
  intro:
    "I am a Software Engineer specializing in full-stack web development and AI-powered applications. I enjoy transforming ideas into scalable, user-focused digital products using modern technologies.",
  location: "Pakistan",
  image: "/projects/Pic01.jpeg",
  // Place your resume at public/resume.pdf for this link to work.
  resumeUrl: "/resume.pdf",
  email: "syedfarasatabbas.bscsfkhp@iba-suk.edu.pk",
  phone: "+92 310-3573334",
  phoneHref: "tel:+923103573334",
  socials: {
    github: "https://github.com/Farasat123",
    // TODO: replace with your LinkedIn profile URL (e.g. https://www.linkedin.com/in/<handle>/).
    linkedin: "https://www.linkedin.com",
  },
} as const;

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "certifications", label: "Certifications" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof navItems)[number]["id"];

/* ---------------------------------------------------------------- About */

export const about = {
  paragraphs: [
    "I studied Software Engineering at Sukkur IBA University (2022 – 2026) and work across the full web stack. Most of my work is built on the MERN stack: React.js and Next.js on the frontend, Node.js and Express REST APIs on the backend, and MongoDB, MySQL or Supabase for data.",
    "Alongside web development I build machine learning projects in Python with TensorFlow, Scikit-Learn and Pandas, from classification models to experiments with NLP and vector databases.",
    "I care about building software that is practical, maintainable and ready to scale. Most recently I have been doing that as an Associate Software Engineer at Hoop Interactive.",
  ],
  focus: [
    "Full-stack web applications (MERN)",
    "React.js & Next.js interfaces",
    "Node.js & REST API design",
    "Database design & management",
    "Machine learning with Python",
  ],
};

/* ----------------------------------------------------------- Experience */

export type Role = {
  title: string;
  period: string;
  /** Machine-readable start / end, YYYY-MM. */
  start: string;
  end: string;
  type: string;
  /** Keep factual. Edit to describe your real responsibilities. */
  summary: string;
  tech?: string[];
};

export type Employer = {
  company: string;
  roles: Role[];
};

export const experience: Employer[] = [
  {
    company: "Hoop Interactive",
    roles: [
      {
        title: "Associate Software Engineer",
        period: "Sep 2026 – Dec 2026",
        start: "2026-09",
        end: "2026-12",
        type: "Full-time",
        summary:
          "Software engineering role on the Hoop Interactive team following my web development internship, working on web application development.",
      },
      {
        title: "Web Development Intern",
        period: "Jul 2026 – Aug 2026",
        start: "2026-07",
        end: "2026-08",
        type: "Internship",
        summary:
          "Web development internship at Hoop Interactive, contributing to the team's web projects.",
      },
    ],
  },
  {
    company: "Nexium",
    roles: [
      {
        title: "AI/ML Development Intern",
        period: "Aug 2025 – Sep 2025",
        start: "2025-08",
        end: "2025-09",
        type: "Internship",
        summary:
          "Artificial intelligence and machine learning development internship.",
      },
    ],
  },
  {
    company: "Prodigy InfoTech",
    roles: [
      {
        title: "Web Developer Intern",
        period: "Jul 2024 – Oct 2024",
        start: "2024-07",
        end: "2024-10",
        type: "Internship",
        summary: "Web development internship.",
      },
    ],
  },
];

/* ------------------------------------------------------------- Projects */

export type ProjectCategory = "Full Stack" | "AI / ML" | "Python";

export type Project = {
  title: string;
  description: string;
  tech: string[];
  category: ProjectCategory;
  image?: string;
  githubUrl?: string;
  liveUrl?: string;
};

export const projectCategories: ProjectCategory[] = [
  "Full Stack",
  "AI / ML",
  "Python",
];

export const projects: Project[] = [
  {
    title: "Fusion Electronics Store",
    description:
      "An e-commerce store for electronic products built on the MERN stack, with keyword search and product recommendations.",
    tech: ["MongoDB", "Express", "React", "Node.js", "JavaScript"],
    category: "Full Stack",
    image: "/projects/Fusion.png",
    liveUrl: "https://fusion-ecommerce-app.vercel.app/",
    githubUrl: "https://github.com/Farasat123/E-Commerce-Website-Advanced-",
  },
  {
    title: "Clothing E-Commerce Store",
    description:
      "A full-featured e-commerce platform for clothing and fashion products, built with the MERN stack.",
    tech: ["React", "Node.js", "MongoDB", "Express"],
    category: "Full Stack",
    image: "/projects/Anatica.png",
    liveUrl: "https://anastacia-mern-ecommerce-website.onrender.com/",
    githubUrl: "https://github.com/Farasat123/E-Commerce-MERN-Stack-",
  },
  {
    title: "Blog Summarizer Web App",
    description:
      "A web application that summarizes blog posts and articles using AI-powered text processing, built on the MERN stack.",
    tech: ["React", "Node.js", "JavaScript", "AI"],
    category: "Full Stack",
    image: "/projects/Blog.png",
    githubUrl: "https://github.com/Farasat123/Blog_Summarizer",
  },
  {
    title: "Movie World",
    description:
      "A movie discovery platform built with React and third-party API integration, featuring search, recommendations and user reviews.",
    tech: ["React", "API Integration"],
    category: "Full Stack",
    image: "/projects/Movie.png",
    githubUrl: "https://github.com/Farasat123/Movie-Website",
  },
  {
    title: "Restaurant Online Reservation",
    description:
      "A restaurant reservation and management system that lets users book tables and manage their reservations.",
    tech: ["React", "Node.js"],
    category: "Full Stack",
    image: "/projects/Resturant.png",
    githubUrl: "https://github.com/Farasat123/Resturant-Site",
  },
  {
    title: "Flashcard Study Web",
    description:
      "An interactive flashcard study app that helps users learn and retain information through spaced repetition.",
    tech: ["React"],
    category: "Full Stack",
    image: "/projects/Flashcard.png",
    githubUrl: "https://github.com/Farasat123/FlashCard-Study-Web",
  },
  {
    title: "Ludo in Python",
    description:
      "A Ludo board game in Python with AI opponents and complete game logic.",
    tech: ["Python", "Game Logic", "Algorithms"],
    category: "Python",
    image: "/projects/Ludo.jpg",
    githubUrl: "https://github.com/SyedFarasatAbbas/Ludo-Python",
  },
  {
    title: "Chess Game in Python",
    description:
      "An interactive chess game with core rule logic and a graphical interface.",
    tech: ["Python", "Game Logic", "GUI"],
    category: "Python",
    image: "/projects/Chess.png",
  },
];

/* ------------------------------------------------------- Certifications */

export type Certification = {
  title: string;
  /** Only set when known from the certificate itself. */
  issuer?: string;
  date?: string;
  link: string;
};

export const certifications: Certification[] = [
  {
    title: "AI for Everyone",
    link: "https://drive.google.com/file/d/1EwkMgr8pS8KvoJu7QnwlS8Hzjbpbj4jj/view?usp=sharing",
  },
  {
    title: "Java (Basic)",
    issuer: "HackerRank",
    link: "https://drive.google.com/file/d/1qPeRgz436dMJHRFeMe2KsxkPyHgEHbIY/view?usp=sharing",
  },
  {
    title: "Agile Project Management",
    link: "https://drive.google.com/file/d/1xKTXJYhs2s4pvwdngMuSSzqRfPXV0ybJ/view?usp=sharing",
  },
  {
    title: "Data Science",
    issuer: "Google",
    link: "https://drive.google.com/file/d/11Fpzu2F4eL84WbF-u-74oVj8BlH30GYN/view?usp=sharing",
  },
  {
    title: "Prompt Engineering",
    issuer: "Google",
    link: "https://drive.google.com/file/d/1zI2_oBL_Vt4dhz7efD1UHjno2lLe7WUe/view?usp=sharing",
  },
  {
    title: "Git & GitHub",
    issuer: "IBM",
    link: "https://drive.google.com/file/d/1i8B7ErA7E6_JYb_0W2nvEvG-yt8Db7VH/view?usp=sharing",
  },
  {
    title: "Software Architecture",
    link: "https://drive.google.com/file/d/19-3-UunvlJx5YPIq75FX4c0ALceUKIwU/view?usp=sharing",
  },
  {
    title: "Introduction to Data Science",
    link: "https://drive.google.com/file/d/1bIAsSWhRn0f88CtIWS26cOEfczk99y67/view?usp=sharing",
  },
  {
    title: "Introduction to Python",
    link: "https://drive.google.com/file/d/1Rhg-9U2spxN3oaiK0y1rd6RtrxdktqeD/view?usp=sharing",
  },
  {
    title: "Introduction to Android Mobile App Development",
    link: "https://drive.google.com/file/d/1LgsvOg3yq5dao6BHCo-8KupdWiKk3r09/view?usp=sharing",
  },
  {
    title: "Mockup in Figma",
    link: "https://drive.google.com/file/d/11Ml9rgguf0xnmVnAv1s6RH8FzUyCjxmF/view?usp=sharing",
  },
];

/* ------------------------------------------------------------ Education */

export type CourseGroup = {
  title: "Programming Foundations" | "Software Engineering" | "AI & Data" | "Application Development";
  courses: string[];
};

export type EducationEntry = {
  level: string;
  degree: string;
  institution: string;
  startYear: number;
  endYear: number;
  note?: string;
  courseGroups: CourseGroup[];
};

export const education: EducationEntry[] = [
  {
    level: "Bachelor's degree",
    degree: "BS Software Engineering",
    institution: "Sukkur IBA University",
    startYear: 2022,
    endYear: 2026,
    note: "Academic focus on scalable systems and software architecture.",
    courseGroups: [
      {
        title: "Programming Foundations",
        courses: ["Programming Fundamentals", "Object-Oriented Programming", "Data Structures"],
      },
      {
        title: "Software Engineering",
        courses: [
          "Software Architecture & Design",
          "Software Testing",
          "Software Quality Assurance",
          "Software Project Management",
        ],
      },
      {
        title: "AI & Data",
        courses: ["Artificial Intelligence", "Machine Learning", "Data Science"],
      },
      {
        title: "Application Development",
        courses: ["Web Development", "App Development"],
      },
    ],
  },
  {
    level: "Higher secondary",
    degree: "Higher Secondary Education",
    institution: "Superior Science College Khairpur",
    startYear: 2020,
    endYear: 2022,
    courseGroups: [],
  },
];
