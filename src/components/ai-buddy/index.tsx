import { useEffect, useId, useRef, useState } from "react";
import { FiArrowUp, FiArrowUpRight, FiBox, FiBriefcase, FiMail, FiRotateCcw, FiSquare, FiX } from "react-icons/fi";
import { askPortfolio, localReply, type Reply, type Turn } from "./chat";
import { QUESTION_LIMIT } from "../../utils/portfolioAnswers";
import "./buddy.css";
import Panda, { type Mood } from "./Panda";
import { useScrollFlight } from "./useScrollFlight";

const prompts = [
  { icon: FiBox, text: "Which projects should I see?" },
  { icon: FiBriefcase, text: "Where has Hasnat worked?" },
  { icon: FiMail, text: "How can I reach him?" },
];

export default function AIBuddy({ reply = askPortfolio }: { reply?: Reply }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState(false);
  const [draft, setDraft] = useState("");
  const [turns, setTurns] = useState<Turn[]>([]);
  const [phase, setPhase] = useState<Mood>("idle");
  const launcher = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const feed = useRef<HTMLDivElement>(null);
  const request = useRef<AbortController>();
  useScrollFlight(launcher, open);
  const busy = phase === "thinking";
  const mood = phase === "idle" && draft ? "listening" : phase;
  const status = { idle: "Ready", hover: "Hello", listening: "Listening", thinking: "Thinking",
    speaking: "Answering", happy: "Answered" }[mood];

  function dismiss(restore = true) {
    setOpen(false);
    setHover(false);
    if (restore) launcher.current?.focus({ preventScroll: true });
  }

  useEffect(() => {
    function key(event: KeyboardEvent) {
      if (event.defaultPrevented || event.isComposing || document.querySelector("dialog[open]")) return;
      if ((event.metaKey || event.ctrlKey) && !event.altKey && !event.shiftKey && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (event.repeat) return;
        if (open) dismiss();
        else setOpen(true);
      } else if (open && event.key === "Escape") {
        event.preventDefault();
        dismiss();
      }
    }
    function outside(event: Event) {
      if (open && event.target instanceof Node && !panel.current?.contains(event.target)
        && !launcher.current?.contains(event.target)) dismiss(false);
    }
    document.addEventListener("keydown", key);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("keydown", key);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [open]);

  useEffect(() => () => {
    request.current?.abort();
    request.current = undefined;
  }, []);
  useEffect(() => {
    if (panel.current) panel.current.inert = !open;
    if (open) input.current?.focus({ preventScroll: true });
  }, [open]);
  useEffect(() => {
    if (phase !== "speaking" && phase !== "happy") return;
    const timer = window.setTimeout(() => setPhase(phase === "speaking" ? "happy" : "idle"),
      phase === "speaking" ? 1250 : 1600);
    return () => window.clearTimeout(timer);
  }, [phase]);
  useEffect(() => {
    if (!open || !feed.current) return;
    const log = feed.current;
    const last = log.querySelector('[role="log"]')?.lastElementChild;
    if (!last) log.scrollTop = 0;
    else log.scrollTop = Math.min(log.scrollHeight - log.clientHeight,
      last.getBoundingClientRect().top - log.getBoundingClientRect().top + log.scrollTop - 12);
  }, [open, turns, busy]);

  function reset(stopOnly = false) {
    request.current?.abort();
    request.current = undefined;
    setDraft(stopOnly ? turns[turns.length - 1]?.content ?? "" : "");
    setTurns(stopOnly ? turns.slice(0, -1) : []);
    setPhase("idle");
    input.current?.focus({ preventScroll: true });
  }

  async function ask(value: string) {
    const content = value.trim();
    if (!content || request.current) return;
    const history: Turn[] = [...turns, { role: "user", content }];
    const controller = new AbortController();
    request.current = controller;
    setTurns(history);
    setDraft("");
    setPhase("thinking");
    input.current?.focus({ preventScroll: true });
    const timeout = window.setTimeout(() => controller.abort(), 20000);
    let result: Turn;
    try {
      result = await reply(history, controller.signal);
    } catch {
      result = localReply(content);
    } finally {
      window.clearTimeout(timeout);
    }
    if (request.current !== controller) return;
    request.current = undefined;
    setTurns([...history, result]);
    setPhase("speaking");
  }

  return (
    <aside className="ai-buddy" data-open={open} aria-label="Portfolio assistant">
      <button type="button" className="buddy-launch" ref={launcher}
        onPointerEnter={e => setHover(e.pointerType === "mouse")} onPointerLeave={() => setHover(false)}
        onClick={() => setOpen(true)} aria-expanded={open} aria-controls={id}
        tabIndex={open ? -1 : 0} aria-label="Ask AI Buddy" aria-haspopup="dialog"
        aria-keyshortcuts="Control+k Meta+k">
        <Panda active={!open} mood={busy ? "thinking" : hover ? "hover" : "idle"} />
        <span className="buddy-tip" aria-hidden="true">AI Buddy <kbd>{/Mac|iPhone|iPad/.test(navigator.platform) ? "⌘" : "Ctrl"} K</kbd></span>
      </button>

      <section role="dialog" aria-labelledby={id + "-name"} id={id} ref={panel}
        className="buddy-panel" aria-hidden={!open}>
        <header className="buddy-head">
          <span className="buddy-portrait"><Panda portrait active={open} mood={mood} /></span>
          <div>
            <h2 id={id + "-name"}>AI Buddy</h2>
            <span className="buddy-status" role="status">{status}</span>
          </div>
          <button type="button" className="buddy-key" aria-label="Clear conversation" title="Clear conversation"
            disabled={!turns.length && !draft} onClick={() => reset()}><FiRotateCcw /></button>
          <button type="button" className="buddy-key" aria-label="Close AI Buddy" title="Close (Esc)"
            onClick={() => dismiss()}><FiX /></button>
        </header>
        <div className="buddy-display" ref={feed} tabIndex={turns.length ? 0 : undefined} aria-label="Buddy messages" role="region">
          {!turns.length ? (
            <div className="buddy-start">
              <p>What would you like to know about Hasnat?</p>
              {prompts.map(({ icon: Icon, text }) => (
                <button key={text} type="button" onClick={() => ask(text)}>
                  <Icon aria-hidden="true" />{text}<FiArrowUpRight aria-hidden="true" />
                </button>
              ))}
            </div>
          ) : (
            <div role="log" aria-label="Conversation" aria-live="polite">
              {turns.map((turn, index) => (
                <article key={index} className="buddy-turn" data-role={turn.role} data-local={turn.local}>
                  <span>{turn.role === "user" ? "You" : turn.local ? "Portfolio · offline" : "AI Buddy"}</span>
                  <p>{turn.content}</p>
                  {turn.link && <a href={turn.link.href}>{turn.link.label} <FiArrowUpRight /></a>}
                </article>
              ))}
              {busy && <span className="buddy-wait">Thinking<i /><i /><i /></span>}
            </div>
          )}
        </div>
        <form className="buddy-compose" onSubmit={e => {
          e.preventDefault();
          if (!busy) void ask(draft);
        }}>
          <input ref={input} value={draft} aria-label="Ask about Hasnat" maxLength={QUESTION_LIMIT}
            readOnly={busy} placeholder={busy ? "Waiting for a reply…" : "Ask about Hasnat…"}
            onChange={e => { setDraft(e.target.value); setPhase("idle"); }} />
          {busy ? (
            <button key="stop" className="buddy-key buddy-send" type="button" aria-label="Stop response"
              onClick={() => reset(true)}><FiSquare /></button>
          ) : (
            <button key="send" className="buddy-key buddy-send" type="submit" aria-label="Send question"
              disabled={!draft.trim()}><FiArrowUp /></button>
          )}
        </form>
      </section>
    </aside>
  );
}
