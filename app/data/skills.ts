import type { ComponentType } from "react";
import {
  Brain,
  ChartColumn,
  CodeXml,
  Database,
  Monitor,
  Server,
  ShieldCheck,
  SquareKanban,
  Wrench,
} from "lucide-react";
import {
  FaBrain,
  FaChartBar,
  FaChartLine,
  FaCss3Alt,
  FaDatabase,
  FaJava,
  FaNetworkWired,
  FaProjectDiagram,
  FaTable,
} from "react-icons/fa";
import { PiMicrosoftExcelLogoFill } from "react-icons/pi";
import { TbBrandMonday, TbBrandOauth } from "react-icons/tb";
import { VscVscode } from "react-icons/vsc";
import {
  SiClickup,
  SiCplusplus,
  SiExpress,
  SiFirebase,
  SiGit,
  SiGithub,
  SiGoogle,
  SiGooglecolab,
  SiHtml5,
  SiHuggingface,
  SiJavascript,
  SiJira,
  SiJsonwebtokens,
  SiJunit5,
  SiJupyter,
  SiKeras,
  SiKotlin,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiNotion,
  SiNumpy,
  SiPandas,
  SiPostman,
  SiPython,
  SiPytorch,
  SiReact,
  SiScikitlearn,
  SiSelenium,
  SiSqlite,
  SiSupabase,
  SiTailwindcss,
  SiTensorflow,
  SiTrello,
  SiTypescript,
} from "react-icons/si";

type IconType = ComponentType<{ className?: string; "aria-hidden"?: boolean }>;

/**
 * Icon colour:
 * - a hex string: the brand colour, used in both themes
 * - [light, dark]: brand colour tuned per theme (for very dark or very light brands)
 * - "accent": a concept rather than a brand (uses the site accent)
 * - omitted: a monochrome brand (Next.js, GitHub…), follows the text colour
 */
export type SkillColor = string | readonly [light: string, dark: string];

export type Skill = { name: string; icon: IconType; color?: SkillColor };

export type SkillGroup = {
  category: string;
  icon: IconType;
  skills: Skill[];
};

const ACCENT = "accent";

export const skillGroups: SkillGroup[] = [
  {
    category: "Frontend Development",
    icon: Monitor,
    skills: [
      { name: "React.js", icon: SiReact, color: ["#087EA4", "#61DAFB"] },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "JavaScript", icon: SiJavascript, color: ["#E5B800", "#F7DF1E"] },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
      { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
      { name: "CSS3", icon: FaCss3Alt, color: "#1572B6" },
    ],
  },
  {
    category: "Backend Development",
    icon: Server,
    skills: [
      { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
      { name: "Express.js", icon: SiExpress },
      { name: "REST APIs", icon: FaNetworkWired, color: ACCENT },
      { name: "API Integration", icon: FaNetworkWired, color: ACCENT },
      { name: "CRUD Operations", icon: FaProjectDiagram, color: ACCENT },
      { name: "JWT", icon: SiJsonwebtokens, color: ["#D63AFF", "#E07BFF"] },
      { name: "OAuth", icon: TbBrandOauth },
    ],
  },
  {
    category: "Programming Languages",
    icon: CodeXml,
    skills: [
      { name: "JavaScript", icon: SiJavascript, color: ["#E5B800", "#F7DF1E"] },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "Python", icon: SiPython, color: ["#3776AB", "#5A9FD4"] },
      { name: "Java", icon: FaJava, color: "#ED8B00" },
      { name: "C++", icon: SiCplusplus, color: ["#00599C", "#3D8FD1"] },
      { name: "Kotlin", icon: SiKotlin, color: "#7F52FF" },
    ],
  },
  {
    category: "Databases",
    icon: Database,
    skills: [
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
      { name: "MySQL", icon: SiMysql, color: ["#4479A1", "#5C9BD1"] },
      { name: "Supabase", icon: SiSupabase, color: "#3FCF8E" },
      { name: "SQLite", icon: SiSqlite, color: ["#003B57", "#0F80CC"] },
    ],
  },
  {
    category: "Machine Learning / AI",
    icon: Brain,
    skills: [
      { name: "TensorFlow", icon: SiTensorflow, color: "#FF6F00" },
      { name: "PyTorch", icon: SiPytorch, color: "#EE4C2C" },
      { name: "Keras", icon: SiKeras, color: ["#D00000", "#FF4D4D"] },
      { name: "Scikit-Learn", icon: SiScikitlearn, color: "#F7931E" },
      { name: "Pandas", icon: SiPandas, color: ["#150458", "#A79BFF"] },
      { name: "NumPy", icon: SiNumpy, color: ["#013243", "#4DABCF"] },
      { name: "Matplotlib", icon: FaChartLine, color: ["#11557C", "#4C9BD6"] },
      { name: "Transformers", icon: SiHuggingface, color: ["#E6A800", "#FFD21E"] },
      { name: "NLP", icon: FaBrain, color: ACCENT },
      { name: "Vector DBs", icon: FaDatabase, color: ACCENT },
      { name: "Pinecone", icon: FaDatabase },
      { name: "Chroma", icon: FaProjectDiagram, color: "#FF6446" },
      { name: "Jupyter", icon: SiJupyter, color: "#F37626" },
      { name: "Google Colab", icon: SiGooglecolab, color: "#F9AB00" },
      { name: "NotebookLM", icon: SiGoogle, color: "#4285F4" },
    ],
  },
  {
    category: "Tools & Platforms",
    icon: Wrench,
    skills: [
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "GitHub", icon: SiGithub },
      { name: "Postman", icon: SiPostman, color: "#FF6C37" },
      { name: "VS Code", icon: VscVscode, color: "#007ACC" },
      { name: "Firebase", icon: SiFirebase, color: "#FFCA28" },
    ],
  },
  {
    category: "Data Analytics",
    icon: ChartColumn,
    skills: [
      { name: "Power BI", icon: FaChartBar, color: ["#E8B800", "#F2C811"] },
      { name: "Tableau", icon: FaTable, color: "#E97627" },
      { name: "Microsoft Excel", icon: PiMicrosoftExcelLogoFill, color: ["#217346", "#33A367"] },
      { name: "Pandas", icon: SiPandas, color: ["#150458", "#A79BFF"] },
      { name: "Matplotlib", icon: FaChartLine, color: ["#11557C", "#4C9BD6"] },
    ],
  },
  {
    category: "Project Management",
    icon: SquareKanban,
    skills: [
      { name: "Jira", icon: SiJira, color: ["#0052CC", "#4C9AFF"] },
      { name: "Trello", icon: SiTrello, color: ["#0079BF", "#4BA3E3"] },
      { name: "Notion", icon: SiNotion },
      { name: "Monday", icon: TbBrandMonday, color: "#FF3D57" },
      { name: "ClickUp", icon: SiClickup, color: "#7B68EE" },
    ],
  },
  {
    category: "QA & Testing",
    icon: ShieldCheck,
    skills: [
      { name: "Selenium", icon: SiSelenium, color: "#43B02A" },
      { name: "JUnit", icon: SiJunit5, color: "#25A162" },
    ],
  },
];
