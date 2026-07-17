"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowDown, ArrowUpRight, BriefcaseBusiness, Check, ChevronRight, Code2, Command,
  Download, ExternalLink, Github, Linkedin, Mail, MapPin, Send, Sparkles, Terminal,
} from "lucide-react";

const projects = [
  {
    name: "ARA",
    label: "AI Resource Assistant",
    kind: "FEATURED SYSTEM",
    description: "An AI-powered resource management platform for intelligent discovery and organised workflows.",
    detail: "Modular FastAPI services, role-based access control, and relational data models designed for a clean path to scale.",
    stack: ["FastAPI", "PostgreSQL", "Docker", "JWT"],
    href: "https://github.com/AngulaBadrinath/ARA",
    tone: "green",
  },
  {
    name: "Voice Translator",
    label: "Real-Time Voice Translator",
    kind: "DESKTOP APPLICATION",
    description: "A multi-language spoken-word translation workflow built for more natural conversations.",
    detail: "Connects speech recognition and translation services while focusing on latency and usability.",
    stack: ["Python", "Speech Recognition", "APIs"],
    href: "https://github.com/AngulaBadrinath/RealTime-VoiceTranslator",
    tone: "cyan",
  },
  {
    name: "Live Data",
    label: "Real-Time Data Visualisation",
    kind: "INTERACTIVE DASHBOARD",
    description: "An evolving dashboard experience for continuously updating data streams.",
    detail: "Uses performant rendering patterns for larger, frequently refreshed datasets.",
    stack: ["Vue.js", "D3.js", "Data Viz"],
    href: "https://github.com/AngulaBadrinath/RealTime_SampleData-amazon",
    tone: "violet",
  },
];

const experience = [
  { period: "MAR 2025 — JUN 2025", role: "Web Development Intern", company: "Versaero Private Limited", note: "Contributed frontend components and API integrations for a real-time voice translator desktop product." },
  { period: "DEC 2024 — FEB 2025", role: "Python Developer Intern", company: "Programmica", note: "Built automation utilities and backend business logic for third-party API and data processing integrations." },
  { period: "JUN 2024 — OCT 2024", role: "Full-Stack Web Development Intern", company: "K2 Edtech", note: "Shipped React and Node experiences with WebSocket collaboration, CMS functionality, testing, and deployment support." },
];

const terminalResponses: Record<string, string[]> = {
  help: ["available commands: about, skills, projects, contact, clear"],
  about: ["Full Stack Developer. FastAPI · React · Node.js · AI systems."],
  skills: ["Python  JavaScript  TypeScript  React  Next.js  FastAPI  Docker  PostgreSQL"],
  projects: ["ARA / Real-Time Voice Translator / Real-Time Data Visualisation"],
  contact: ["badrinathonly1@gmail.com", "+91 93921 94760"],
};

const contactDetails = {
  email: "badrinathonly1@gmail.com",
  linkedin: "https://www.linkedin.com/in/angulabadrinath/",
};

function SectionHeading({ eyebrow, title, copy }: { eyebrow: string; title: string; copy?: string }) {
  return <div className="section-heading"><p className="eyebrow">{eyebrow}</p><h2>{title}</h2>{copy && <p className="lede">{copy}</p>}</div>;
}

export default function Home() {
  const [booting, setBooting] = useState(true);
  const [command, setCommand] = useState("");
  const [terminalLines, setTerminalLines] = useState<string[]>(["Type help to explore."]);
  const [sent, setSent] = useState(false);
  const bootLines = useMemo(() => ["INITIALISING PORTFOLIO", "LOADING MODULES", "AUTHENTICATING DEVELOPER", "CONNECTING SYSTEMS", "READY"], []);

  useEffect(() => { const timer = window.setTimeout(() => setBooting(false), 2200); return () => window.clearTimeout(timer); }, []);
  useEffect(() => {
    const handler = (event: KeyboardEvent) => { if (event.key === "Escape") document.getElementById("home")?.focus(); };
    window.addEventListener("keydown", handler); return () => window.removeEventListener("keydown", handler);
  }, []);

  function runCommand(event: React.FormEvent) {
    event.preventDefault();
    const value = command.trim().toLowerCase();
    if (!value) return;
    if (value === "clear") setTerminalLines([]);
    else setTerminalLines((lines) => [...lines, `guest@badrinath:~$ ${value}`, ...(terminalResponses[value] ?? ["command not found. try: help"])]);
    setCommand("");
  }

  function openEmailClient(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const senderName = String(formData.get("name") ?? "").trim();
    const senderEmail = String(formData.get("email") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const subject = `Portfolio enquiry from ${senderName || "a visitor"}`;
    const body = `Name: ${senderName}\nEmail: ${senderEmail}\n\n${message}`;

    window.location.href = `mailto:${contactDetails.email}?${new URLSearchParams({ subject, body }).toString()}`;
    setSent(true);
  }

  return <main id="home" tabIndex={-1}>
    {booting && <div className="boot-screen" role="status" aria-label="Loading portfolio"><div className="boot-box"><p className="terminal-label">SYSTEM / BOOT.SEQUENCE</p>{bootLines.map((line, i) => <p className="boot-line" key={line} style={{ animationDelay: `${i * 0.32}s` }}><Check size={14}/>{line}<span>{i === 4 ? "100%" : "OK"}</span></p>)}<div className="loading-bar"><i /></div></div></div>}
    <div className="ambient-grid" aria-hidden="true" />
    <header className="topbar"><a href="#home" className="brand" aria-label="Go to home">AB<span>/</span></a><nav aria-label="Primary navigation"><a href="#work">Work</a><a href="#experience">Experience</a><a href="#stack">Stack</a><a href="#contact">Contact</a></nav><a className="availability" href={`mailto:${contactDetails.email}`}><i /> Open to work</a></header>

    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy"><p className="eyebrow"><Sparkles size={14}/> FULL STACK DEVELOPER / 2026</p><p className="prompt">&gt; hello_world<span className="caret">_</span></p><h1 id="hero-title">I build <em>reliable</em><br />software for the<br /><strong>real world.</strong></h1><p className="hero-lede">Full Stack Developer building scalable APIs, real-time applications, and AI-powered systems with a production-minded approach.</p><div className="hero-actions"><a className="button primary" href="#work">View selected work <ArrowDown size={16}/></a><a className="button ghost" href="/resume.pdf" download><Download size={16}/> Resume</a></div><div className="social-links"><a href="https://github.com/AngulaBadrinath" target="_blank" rel="noopener noreferrer"><Github size={17}/> GitHub <ArrowUpRight size={14}/></a><a href={contactDetails.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={17}/> LinkedIn <ArrowUpRight size={14}/></a></div></div>
      <div className="hero-console" aria-label="Developer profile">
        <div className="console-bar"><span><i/><i/><i/></span><p>profile.ts</p><Code2 size={15}/></div>
        <pre><code><span className="code-dim">01</span> <b>const</b> developer = {'{'}{`\n`}<span className="code-dim">02</span>   name: <mark>"ANGULA BADRINATH"</mark>,{`\n`}<span className="code-dim">03</span>   role: <mark>"FULL STACK DEVELOPER"</mark>,{`\n`}<span className="code-dim">04</span>   focus: [<mark>"APIs"</mark>, <mark>"AI"</mark>, <mark>"REAL-TIME"</mark>],{`\n`}<span className="code-dim">05</span>   shipping: <b>true</b>{`\n`}{'}'};</code></pre>
        <div className="console-status"><span><i/> SYSTEMS ONLINE</span><span>IN · 28.6139° N</span></div>
      </div>
      <a href="#about" className="scroll-cue">SCROLL TO EXPLORE <ArrowDown size={14}/></a>
    </section>

    <section className="about section" id="about"><div><SectionHeading eyebrow="01 / ABOUT" title="A builder with a backend instinct." copy="I work across the product stack - from responsive interfaces to RESTful services, data models, authentication, and containerised deployment." /><div className="facts"><span><b>03</b> internships</span><span><b>03</b> shipped projects</span><span><b>2026</b> B.Tech expected</span></div></div><div className="terminal-card"><div className="console-bar"><span><i/><i/><i/></span><p>zsh — 80×24</p><Terminal size={15}/></div><div className="terminal-body">{terminalLines.map((line, index) => <p key={`${line}-${index}`}>{line}</p>)}<form onSubmit={runCommand}><label className="sr-only" htmlFor="terminal-command">Terminal command</label><span>guest@badrinath:~$</span><input id="terminal-command" value={command} onChange={(e) => setCommand(e.target.value)} autoComplete="off" /><i className="caret">_</i></form></div></div></section>

    <section className="section work" id="work"><SectionHeading eyebrow="02 / SELECTED WORK" title="Systems with a job to do." copy="A selection of projects grounded in useful architecture, clear interfaces, and practical delivery." /><div className="projects">{projects.map((project, index) => <article className={`project-card ${project.tone}`} key={project.name}><div className="project-visual"><span>{String(index + 1).padStart(2, "0")}</span><div className="orb"/><p>{project.kind}</p></div><div className="project-content"><div><p className="project-label">{project.label}</p><h3>{project.name}</h3></div><p>{project.description}</p><p className="project-detail">{project.detail}</p><div className="tags">{project.stack.map((tech) => <span key={tech}>{tech}</span>)}</div><a href={project.href} target="_blank" rel="noreferrer" className="project-link">Explore repository <ArrowUpRight size={17}/></a></div></article>)}</div></section>

    <section className="section experience" id="experience"><SectionHeading eyebrow="03 / EXPERIENCE" title="Learning by shipping." /><div className="timeline">{experience.map((item, index) => <article key={item.company}><div className="timeline-dot">0{index + 1}</div><p className="period">{item.period}</p><div><h3>{item.role}</h3><p className="company"><BriefcaseBusiness size={15}/>{item.company}</p></div><p className="experience-note">{item.note}</p><ChevronRight className="timeline-arrow" size={20}/></article>)}</div></section>

    <section className="section stack" id="stack"><SectionHeading eyebrow="04 / TECHNICAL TOOLKIT" title="Tools I reach for." /><div className="stack-grid"><div><p className="stack-number">01</p><h3>Frontend</h3><p>React.js · Next.js · Vue.js · TypeScript · Tailwind CSS</p></div><div><p className="stack-number">02</p><h3>Backend</h3><p>FastAPI · Node.js · Express.js · REST APIs · JWT</p></div><div><p className="stack-number">03</p><h3>Data</h3><p>PostgreSQL · MongoDB · SQL · Database modelling</p></div><div><p className="stack-number">04</p><h3>Delivery</h3><p>Docker · Docker Compose · Git · GitHub · Postman</p></div></div></section>

    <section className="contact section" id="contact"><div><p className="eyebrow">05 / CONTACT</p><h2>Have a system<br />worth <em>building?</em></h2><p className="lede">I’m open to full-stack and backend opportunities where thoughtful engineering has an impact.</p><a className="email-link" href={`mailto:${contactDetails.email}`}>{contactDetails.email} <ArrowUpRight size={20}/></a></div><form className="contact-form" onSubmit={openEmailClient}><label>Name<input required name="name" placeholder="Your name" /></label><label>Email<input required type="email" name="email" placeholder="you@company.com" /></label><label>Message<textarea required name="message" rows={4} placeholder="Tell me about the opportunity..." /></label><button className="button primary" type="submit">{sent ? <>Email client opened <Check size={16}/></> : <>Send message <Send size={16}/></>}</button><p className="form-note">Submitting opens the visitor’s email app with the message addressed to you.</p></form></section>

    <footer><a href="#home" className="brand">AB<span>/</span></a><p><Command size={14}/> Built with intent, systems thinking, and a little neon.</p><div><a href="https://github.com/AngulaBadrinath" target="_blank" rel="noopener noreferrer">GitHub</a><a href={contactDetails.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a><a href={`mailto:${contactDetails.email}`}>Email</a></div></footer>
  </main>;
}
