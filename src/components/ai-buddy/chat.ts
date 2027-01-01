import { answers, directTopic, REFUSAL } from "../../utils/portfolioAnswers.js";

export type Turn = {
  role: "user" | "assistant";
  content: string;
  topic?: string;
  local?: boolean;
  link?: { href: string; label: string };
};

export type Reply = (history: Turn[], signal: AbortSignal) => Promise<Turn>;

function fromCatalog(topic: unknown): Turn {
  const record = typeof topic === "string" ? answers.get(topic) : undefined;
  if (!record) return { role: "assistant", content: REFUSAL };
  return { role: "assistant", content: record.content, topic: record.topic, link: record.link };
}

export const askPortfolio: Reply = async (history, signal) => {
  const question = history[history.length - 1].content;
  const previous = history[history.length - 2]?.topic;
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ question, previous }),
    signal,
  });
  // Edge rate limits may return HTML instead of JSON.
  if (response.status === 429) {
    return { role: "assistant", content: "Chat is busy. Please wait a minute before trying again." };
  }
  if (!response.ok) throw new Error("Chat service unavailable");
  const data = await response.json();
  return fromCatalog(data?.topic);
};

export function localReply(question: string): Turn {
  const topic = directTopic(question) ?? (/\bprojects?\b/i.test(question) ? "projects" : "decline");
  return { ...fromCatalog(topic), local: true };
}
