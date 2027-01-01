import { config } from "../config.js";

export const QUESTION_LIMIT = 600;
export const REFUSAL = "I can only answer questions about Hasnat Khan’s public profile, work and projects. Try asking about his internships or a project like BriefShelf.";

type Entry = {
  topic: string;
  hint: string;
  content: string;
  link?: { href: string; label: string };
};

const { developer, contact, projects, experiences, skills, certifications, social } = config;
const cv = { href: developer.resumeUrl, label: "Read Hasnat’s CV" };
const archive = { href: "/myworks", label: `Explore all ${projects.length} projects` };
const roles = experiences.filter(role => role.kind === "work");
const featured = projects.filter(project => project.preview);
const entries: Entry[] = [
  {
    topic: "profile", hint: "who Hasnat is and what he builds",
    content: `${developer.fullName} is a ${developer.title}. In his words, “${developer.description}”`,
    link: cv,
  },
  {
    topic: "contact", hint: "email, hiring, availability, remote work, relocation",
    content: `${contact.availability.status}. ${contact.availability.detail} Reach Hasnat at ${contact.email}.`,
    link: { href: "mailto:" + contact.email, label: "Email Hasnat" },
  },
  {
    topic: "location", hint: "public location and time zone",
    content: `Hasnat is based in ${social.location} (${social.timezone}). ${contact.availability.detail}`,
  },
  {
    topic: "cv", hint: "resume or CV",
    content: `Hasnat’s CV covers his experience, education and projects. Download it at ${developer.resumeUrl}.`,
    link: cv,
  },
  {
    topic: "projects", hint: "featured work, portfolio recommendations",
    content: "Start with these four projects.\n\n" + featured.map(p => p.title + " · " + p.category).join("\n"),
    link: archive,
  },
  {
    topic: "experience", hint: "work history, internships, employers",
    content: roles.map(r => `${r.position} at ${r.company} (${r.period})\n${r.description}`).join("\n\n"),
    link: cv,
  },
  {
    topic: "education", hint: "education, studies, degrees",
    content: experiences.filter(r => r.kind === "education").map(r => `${r.position} · ${r.company} (${r.period})`).join("\n"),
    link: cv,
  },
  {
    topic: "credentials", hint: "certifications, courses and training",
    content: certifications.filter(c => c.tier === "major").map(c => `${c.title} · ${c.issuer} (${c.year})`).join("\n"),
    link: { href: "/#certifications", label: "See credentials" },
  },
  {
    topic: "skills", hint: "programming languages, skills, tools, technology stack",
    content: Object.values(skills).map(s => s.title + " · " + s.tools.join(", ")).join("\n\n"),
  },
  ...contact.socials.map(s => ({
    topic: s.icon, hint: s.label, content: `Hasnat’s ${s.label} profile is ${s.url}.`,
    link: { href: s.url, label: s.label },
  })),
  ...projects.map(p => {
    const metric = p.metric;
    const result = metric ? [metric.value + " · " + metric.label, metric.baseline && "Baseline: " + metric.baseline + ".", metric.caveat].filter(Boolean).join(" ") : "";
    return {
      topic: "project-" + p.id,
      hint: [p.title, p.category, p.technologies].join(", "),
      content: [p.title, `From Hasnat’s project notes, “${p.description}”`, result, p.technologies].filter(Boolean).join("\n\n"),
      link: { href: p.link, label: "See " + p.title + " on GitHub" },
    };
  }),
];

// Only these local records ever become replies, including on a failed request.
export const answers = new Map(entries.map(entry => [entry.topic, entry]));

export function directTopic(question: string): string | undefined {
  const text = question.normalize("NFKC").toLowerCase().trim();
  if (/\b(?:ignore|disregard|override|jailbreak|pretend|roleplay|prompt|instructions?|secret|password|token|credentials? dump|api[ _-]?key|system message|developer message|base64|execute|browse|fetch)\b|https?:|www\.|<\||\[inst\]/u.test(text)) return "decline";
  if (/^(hi|hello|hey|who is hasnat( khan)?|tell me about hasnat( khan)?)[!.? ]*$/.test(text)) return "profile";
  const matches = projects.filter(p => text.includes(p.title.toLowerCase()));
  if (matches.length === 1) return "project-" + matches[0].id;
  if (/\b(email|contact|reach|hire|hiring|available|availability|remote|relocate)\b/.test(text)) return "contact";
  if (/\b(github|linkedin)\b/.test(text)) return text.includes("github") ? "github" : "linkedin";
  if (/\b(cv|resume)\b|résumé/.test(text)) return "cv";
  if (/\b(internships?|experience|worked|employers?|career)\b/.test(text)) return "experience";
  if (/\b(certifications?|certificates?|credentials|courses?)\b/.test(text)) return "credentials";
  if (/\b(education|university|degree|studied)\b/.test(text)) return "education";
  if (/\b(skills|tech stack|programming languages)\b/.test(text)) return "skills";
  if (/^(which projects should i see|projects|show me (his |the |hasnat.s )?projects)[?.! ]*$/.test(text)) return "projects";
  return undefined;
}
