import type { IconType } from "react-icons";
import { FiGitBranch, FiPieChart } from "react-icons/fi";
import {
  SiPython, SiCplusplus, SiC, SiRust, SiJavascript, SiTypescript,
  SiHtml5, SiCss3, SiGnubash, SiReact, SiNextdotjs, SiNodedotjs,
  SiPytorch, SiTensorflow, SiKeras, SiScikitlearn, SiNumpy, SiPandas,
  SiSpacy, SiOpencv, SiHuggingface, SiFastapi,
  SiStreamlit, SiMongodb, SiMariadb, SiVite, SiExpress, SiTailwindcss,
  SiDocker, SiGithubactions, SiGit, SiGithub, SiLinux, SiVercel,
  SiJupyter, SiVisualstudiocode, SiPostman, SiPytest, SiLatex, SiKaggle,
} from "react-icons/si";

const icons: Record<string, IconType> = {
  "Python": SiPython,
  "C++": SiCplusplus,
  "C": SiC,
  "Rust": SiRust,
  "JavaScript": SiJavascript,
  "TypeScript": SiTypescript,
  "HTML": SiHtml5,
  "CSS": SiCss3,
  "Bash": SiGnubash,
  "React": SiReact,
  "Next.js": SiNextdotjs,
  "Node.js": SiNodedotjs,
  "PyTorch": SiPytorch,
  "TensorFlow": SiTensorflow,
  "Keras": SiKeras,
  "scikit-learn": SiScikitlearn,
  "NumPy": SiNumpy,
  "Pandas": SiPandas,
  "spaCy": SiSpacy,
  "XGBoost": FiGitBranch,
  "OpenCV": SiOpencv,
  "Hugging Face": SiHuggingface,
  "FastAPI": SiFastapi,
  "Matplotlib": FiPieChart,
  "Streamlit": SiStreamlit,
  "MongoDB": SiMongodb,
  "MariaDB": SiMariadb,
  "Vite": SiVite,
  "Express": SiExpress,
  "Tailwind": SiTailwindcss,
  "Docker": SiDocker,
  "GitHub Actions": SiGithubactions,
  "Git": SiGit,
  "GitHub": SiGithub,
  "Linux": SiLinux,
  "Vercel": SiVercel,
  "Jupyter": SiJupyter,
  "VS Code": SiVisualstudiocode,
  "Postman": SiPostman,
  "pytest": SiPytest,
  "LaTeX": SiLatex,
  "Kaggle": SiKaggle,
};

export default function TechIcon({ name }: { name: string }) {
  const Icon = icons[name];
  return Icon ? <Icon aria-hidden /> : null;
}
