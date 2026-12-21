import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight, Check, X, ChevronDown,
  BrainCircuit, Network, Cpu, Code2, ShieldCheck, Workflow,
  Layers, TerminalSquare, Star, Users, Clock, BookOpen,
  Award, Target, Zap, TrendingUp, Briefcase, Globe, Database, GitBranch
} from "lucide-react";
import AdvancedApplyPopup from "../Components/AdvancedApplyPopup";
import PaymentPlanWidget from "../Components/PaymentPlanWidget";
import MeetYourMentors from "../Components/MeetYourMentors";
import AuthorityMarquee from "../Components/AuthorityMarquee";
import ProgramStatsBar from "../Components/ProgramStatsBar";
import PremiumCurriculum from "../Components/PremiumCurriculum";
import ApplyNowButton from "./AdvanceCourse/Components/ApplyNowButton";
import cyberTechBg from "../assets/cyber_tech_bg.png";
import cyberTechBg2 from "../assets/cyber_tech_bg_2.png";
import cyberTechBg3 from "../assets/cyber_tech_bg_3.png";
import { Helmet } from "react-helmet-async";
import AgenticGenAISeoContent, { agenticSummaryRows } from "../Components/AgenticGenAISeoContent";
import "./AgenticAndGenAI.css";

const heroImages = [cyberTechBg, cyberTechBg2, cyberTechBg3];

const trustStats = [
  { value: "24 Weeks", label: "Duration (8–12 hrs/week)" },
  { value: "20 Guaranteed Calls", label: "Interview Call Opportunities" },
  { value: "60 Students", label: "Cohort Batch Size" },
  { value: "5 Capstones", label: "Enterprise AI Projects" },
];

const agenticMentors = [
  {
    id: 1,
    name: "Dr. Rhea Mukherjee",
    role: "Principal AI & LLM Engineer",
    company: "NovaMind Labs",
    bio: "Dr. Rhea Mukherjee brings 9+ years of experience building LLM applications, hybrid RAG retrieval pipelines, and production-grade AI workflows.",
    rating: "4.9",
    reviews: "Excellent reviews",
    image: "/newimages/piece_87.png",
  },
  {
    id: 2,
    name: "Karthik Subramanian",
    role: "Senior Data Scientist & MLOps Lead",
    company: "Atorax",
    bio: "Karthik specialises in vector search, model routing, and deploying scalable inference services with observability and cost controls.",
    rating: "5.0",
    reviews: "Top rated mentor",
    image: "/newimages/piece_88.png",
  },
  {
    id: 3,
    name: "Siddharth Menon",
    role: "Agentic Systems Architect",
    company: "ScaleOps AI",
    bio: "Siddharth architects multi-agent CrewAI and LangGraph systems with human-in-the-loop guardrails, guiding learners through all 5 enterprise capstones.",
    rating: "4.9",
    reviews: "Highly recommended",
    image: "/newimages/piece_89.png",
  },
];

/* ──────── DATA ──────── */
const STATS = [
  { n: "4,500+", l: "Career Transitions" },
  { n: "₹28 LPA", l: "Avg. CTC After" },
  { n: "350%", l: "Avg. Salary Hike" },
  { n: "200+", l: "Hiring Partners" },
  { n: "4.9 / 5", l: "Student Rating" },
];

const COMPANIES = ["Google", "Microsoft", "Amazon", "Meta", "Flipkart", "Razorpay", "Swiggy", "PhonePe", "Zomato", "Zepto", "CRED", "Infosys", "TCS", "Wipro", "Meesho"];

const FEATURES = [
  { icon: BrainCircuit, t: "LLM Engineering", d: "Master OpenAI, Gemini, Claude, LangChain — from API basics to production-grade systems." },
  { icon: Network, t: "Agentic AI Systems", d: "Build autonomous multi-agent workflows with CrewAI, LangGraph, and persistent memory." },
  { icon: Cpu, t: "AI Infrastructure", d: "Deploy and scale AI services with enterprise observability, cost engineering, and SLAs." },
  { icon: Database, t: "RAG & Vector Databases", d: "Hybrid retrieval systems combining semantic search with structured knowledge graphs." },
  { icon: ShieldCheck, t: "AI Safety & Governance", d: "Guardrails AI, RBAC, PII scrubbing, and enterprise AI compliance frameworks." },
  { icon: GitBranch, t: "Production Deployment", d: "FastAPI microservices, Docker, CI/CD pipelines — the full engineering lifecycle." },
];

const CURRICULUM = [
  {
    id: "P0", tag: "Pre-course", dur: "Pre-recorded",
    title: "Software Engineering Foundations",
    topics: ["Python: Learn programming basics", "APIs: Understand backend basics", "Git: Track code and work in teams"],
    project: "A Generative AI Course Online can start with the basics. These modules are pre-recorded."
  },
  {
    id: "P1", tag: "Foundation", dur: "Weeks 1–3",
    title: "AI Product Builder",
    topics: ["LLM architecture: See how models work", "Prompt design: Write and test prompts", "Enterprise RAG: Retrieve facts from documents", "Model routing: Score and pick responses"],
    project: "Project: A document copilot with retrieval and audit logging."
  },
  {
    id: "P2", tag: "Architecture", dur: "Weeks 4–6",
    title: "Enterprise Intelligence Architect",
    topics: ["Hybrid retrieval: Use GraphRAG", "Knowledge flows: Connect many sources", "Vector databases: Store and search embeddings"],
    project: "Project: An executive dashboard with AI summaries."
  },
  {
    id: "P3", tag: "Agentic AI", dur: "Weeks 7–10",
    title: "Autonomous Workflow Architect",
    topics: ["Orchestration: Design agent workflows", "Frameworks: Use CrewAI and LangGraph", "Memory: Manage state", "Human review: Add approval steps"],
    project: "Project: A sales agent for lead scoring and CRM updates."
  },
  {
    id: "P4", tag: "Infrastructure", dur: "Weeks 11–14",
    title: "AI Infrastructure Manager",
    topics: ["Backend: Serve model inference", "Observability: Track performance", "Cost: Route models wisely", "Architecture: Plan multi-tenant systems"],
    project: "Project: A governance platform with cost reports."
  },
  {
    id: "P5", tag: "Capstone", dur: "Weeks 15–16",
    title: "Enterprise AI Platform Strategist",
    topics: ["Platform design: Plan the architecture", "SLA engineering: Benchmark performance"],
    project: "Project: An enterprise automation platform plan."
  },
  {
    id: "P6", tag: "Placement", dur: "Weeks 17–24",
    title: "Placement and Interview Preparation",
    topics: [
      "Solve advanced LLM, RAG and agent problems",
      "Practise AI system design",
      "Attend 10+ mock technical and HR interviews",
      "Polish your GitHub, portfolio and LinkedIn",
      "Practise salary talks and get referral support"
    ],
    project: "A good Agentic AI Course Online includes interview prep. Hiring still depends on your skills."
  }
];

const agenticPhases = CURRICULUM.map((c, i) => ({
  id: `agentic-phase-${i}`,
  phase: c.id === "P0" ? "PHASE 0" : `PHASE ${i}`,
  duration: c.dur,
  title: c.title,
  focusLabel: "CURRICULUM",
  focus: c.topics,
  application: c.project
}));

const toolsList = [
  { name: "Python", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
  { name: "OpenAI", img: "https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg", invert: true },
  { name: "Hugging Face", img: "https://cdn.worldvectorlogo.com/logos/huggingface-2.svg", invert: true },
  { name: "Pinecone", img: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="%23ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/></svg>' },
  { name: "PyTorch", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg" },
  { name: "Docker", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
  { name: "FastAPI", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg" },
];

const PROJECTS = [
  { icon: TerminalSquare, n: "01", title: "Autonomous Code Assistant", tools: ["LangChain", "OpenAI", "GitHub API"], d: "LLM-powered dev tool reading entire repositories, suggesting architectural improvements, and generating production-ready pull requests with test coverage." },
  { icon: Network, n: "02", title: "Omnichannel Support Agent", tools: ["CrewAI", "FastAPI", "Azure"], d: "Multi-modal customer service agent that autonomously handles 85% of support tickets across text, voice, and vision — without human escalation." },
  { icon: BrainCircuit, n: "03", title: "Predictive Market Analyst", tools: ["LlamaIndex", "PostgreSQL", "Python"], d: "RAG system combining live financial APIs with historical data for real-time market insights, automated risk scoring, and portfolio recommendations." },
  { icon: ShieldCheck, n: "04", title: "Enterprise Data Sanitizer", tools: ["Guardrails AI", "LangFuse", "AWS"], d: "Production AI pipeline detecting, classifying, and scrubbing PII from enterprise datasets before model training — fully GDPR & SOC2 compliant." },
  { icon: Workflow, n: "05", title: "Multi-Agent DevOps Orchestrator", tools: ["LangGraph", "Azure", "FastAPI"], d: "Autonomous agent network collaborating to deploy, monitor, and auto-heal cloud infrastructure with zero-downtime rolling deployments." },
];

const COMPARE = [
  { f: "Live 1:1 Mentorship from working AI Engineers", a: true, o: false },
  { f: "5 Production-Grade Capstone Projects", a: true, o: false },
  { f: "Anthropic SDE Certification (Industry Recognised)", a: true, o: false },
  { f: "Dedicated Placement Team + 20 Guaranteed Interview Calls", a: true, o: false },
  { f: "Real Enterprise Use Cases — not toy tutorials", a: true, o: false },
  { f: "LangChain + LangGraph + CrewAI coverage", a: true, o: false },
  { f: "AI Infrastructure, Observability & Cost Engineering", a: true, o: false },
  { f: "200+ Verified Hiring Partner Network", a: true, o: false },
  { f: "Lifetime Curriculum Access + Alumni Network", a: true, o: true },
];

const TRACKS = [
  {
    exp: "0 – 2 Yrs", icon: Code2,
    title: "Engineers & Tech Analysts",
    roles: ["AI Engineer", "Prompt Engineer", "ML Ops Associate", "AI Product Analyst"],
    before: "₹4–8 LPA", after: "₹12–20 LPA", hike: "~3×",
    wins: [
      "End-to-end AI workflows: Python → LangChain → production APIs",
      "GenAI fluency from prompt engineering to RAG and fine-tuning",
      "Build and ship full-stack AI apps in a real engineering environment",
    ],
  },
  {
    exp: "2 – 6 Yrs", icon: BrainCircuit,
    title: "Mid-Level Engineers & Tech Leads",
    roles: ["Senior AI Engineer", "LLM Architect", "AI Solutions Engineer", "Tech Lead (AI)"],
    before: "₹10–18 LPA", after: "₹24–42 LPA", hike: "~2.5×",
    wins: [
      "Architect hybrid RAG and multi-source decision intelligence systems",
      "Design autonomous, memory-driven multi-agent workflows at enterprise scale",
      "Master AI infrastructure — inference serving, model routing, reliability",
    ],
  },
  {
    exp: "6+ Yrs", icon: Network,
    title: "Tech Leaders & Engineering Managers",
    roles: ["Head of AI", "VP Engineering", "AI Platform Architect", "CTO"],
    before: "₹25–40 LPA", after: "₹55–90 LPA", hike: "~2×",
    wins: [
      "Enterprise AI strategy, governance, and measurable ROI delivery",
      "Scale LLM and autonomous agent systems across entire departments",
      "Lead AI engineering teams and manage cross-functional delivery",
    ],
  },
];

const FAQS = [
  { q: "1. Which Certification Is Best for GenAI?", a: "Pick one that covers models, RAG, safety and projects. The Generative AI Certification Course at Atorax covers these in 24 weeks." },
  { q: "2. Can I Learn GenAI in 3 Months?", a: "You can learn the basics. A Generative AI Course Online needs more time for reliable apps." },
  { q: "3. What Are the Top 5 AI Certifications?", a: "No single ranking fits everyone. Check each AI Certification Course Online for projects and assessment." },
  { q: "4. Which AI Job Is Highly Paid?", a: "Roles like AI Engineer and Agentic AI Engineer can pay well. Check what Agentic AI Courses Online teach first." },
  { q: "5. Is GenAI in Demand?", a: "Yes, many firms now use AI. Compare Agentic AI Online Courses by the skills employers ask for." },
  { q: "6. Is a Generative AI Course Worth It?", a: "Yes, if it has projects and feedback. Judge each Generative AI Course Online by its capstones." },
  { q: "7. Do I Need Coding Skills for Agentic AI?", a: "Yes, basic coding helps. Agents use APIs and data, so check any Agentic AI Course Online for prerequisites." },
  { q: "8. What Is Covered in an Agentic AI Programme?", a: "It covers tool use, memory, retrieval and deployment. Good Agentic AI Training also covers testing." },
  { q: "9. Is This Programme Only for Developers?", a: "No. It suits learners with programming skills. Compare Generative AI Courses by their entry rules." },
  { q: "10. Does Atorax Guarantee a Job?", a: "No. Atorax lists interview calls, not offers. Read the placement terms before you enrol." },
];

/* ──────── COMPONENT ──────── */
const AgenticAndGenAI = () => {
  const [open, setOpen] = useState(false);
  const [phase, setPhase] = useState(0);
  const [track, setTrack] = useState(0);
  const [faq, setFaq] = useState(null);
  const [heroImageIdx, setHeroImageIdx] = useState(0);

  useEffect(() => { window.scrollTo(0, 0); }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroImageIdx((prev) => (prev + 1) % heroImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const apply = () => setOpen(true);

  return (
    <div className="ato-page">
      <Helmet>
        <title>Agentic AI and Generative AI Certification Course | Atorax 24-Week Program</title>
        <meta
          name="description"
          content="Atorax offers a 24-week Generative AI Certification Course covering LLM engineering, RAG, agent workflows, and deployment with five enterprise projects and mentor support."
        />
        <meta
          name="keywords"
          content="Generative Ai Course Online, Agentic Ai Course Online, Generative AI Certification Course, Agentic Ai Training, Generative Ai Training, Ai Agent Development Course, Generative Ai and Agentic Ai Course, Ai Certification Course Online, Generative Ai Courses, Agentic Ai Online Courses, Agentic Ai Courses Online"
        />
        <link rel="canonical" href="https://www.atorax.com/AgenticAndGenAI" />
      </Helmet>

      {/* ── FLOATING NAV ── */}
      <nav className="ato-floatnav hidden md:flex">
        {["Overview", "Curriculum", "Projects", "Pricing"].map((label, i) => {
          const ids = ["overview", "curriculum", "projects", "pricing"];
          return (
            <button key={i} onClick={() => document.getElementById(ids[i])?.scrollIntoView({ behavior: "smooth", block: "start" })}
              style={{ padding: "9px 18px", borderRadius: 40, fontSize: 13, fontWeight: 600, color: "var(--txt-main)", background: "transparent", border: "none", cursor: "pointer", transition: "color 0.15s" }}
              onMouseEnter={e => e.currentTarget.style.color = "var(--green)"}
              onMouseLeave={e => e.currentTarget.style.color = "var(--txt-main)"}
            >
              {label}
            </button>
          );
        })}
        <button onClick={apply}
          style={{ marginLeft: 6, padding: "9px 22px", borderRadius: 40, fontSize: 13, fontWeight: 700, color: "white", background: "var(--green)", border: "none", cursor: "pointer", boxShadow: "0 2px 12px rgba(5,150,105,0.3)" }}
        >
          Apply Now
        </button>
      </nav>

      {/* ══════════════════════════════════════════
          HERO (IMMERSIVE TECH)
          ══════════════════════════════════════════ */}
      <section id="overview" className="relative min-h-[100vh] flex flex-col items-center justify-center pt-32 pb-24 px-6 overflow-hidden bg-[#020408]">

        {/* 1. Full-Bleed Immersive Background */}
        <div className="absolute inset-0 z-0">
          {/* Deep Vignette Mask */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(2,4,8,0.3)_0%,rgba(2,4,8,0.95)_100%)] pointer-events-none" />
        </div>

        {/* 2. Floating God-Tier Hero Content */}
        <div className="relative z-10 w-full max-w-[1200px] mx-auto flex flex-col items-center text-center mt-[-8vh]">
          {/* Premium Glass Badge */}
          <div
            className="mb-10 inline-flex items-center gap-3 px-6 py-2.5 rounded-full text-[11px] font-bold tracking-[0.25em] uppercase border border-white/15 bg-white/[0.03] backdrop-blur-2xl text-gray-300 shadow-[0_10px_40px_rgba(0,0,0,0.6)]"
          >
            <div className="relative flex items-center justify-center w-2 h-2">
              <span className="absolute w-2 h-2 rounded-full bg-[#10b981] opacity-100" />
              <span className="absolute w-4 h-4 rounded-full bg-[#10b981]/40 animate-ping" />
            </div>
            24-Week Generative AI &amp; Agentic AI Programme
          </div>

          {/* Epic Metallic Typography */}
          <h1
            className="font-black sd-font-outfit mb-8 leading-[1.05] tracking-tight max-w-5xl"
            style={{ fontSize: "clamp(38px, 6.2vw, 82px)" }}
          >
            <span className="block text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-200 to-gray-500 drop-shadow-[0_4px_10px_rgba(0,0,0,0.8)] pb-2">
              Agentic AI and Generative AI
            </span>
            <span className="relative inline-block mt-2">
              <span className="relative text-transparent bg-clip-text bg-gradient-to-r from-[#6ee7b7] via-[#10b981] to-[#047857] drop-shadow-[0_0_60px_rgba(16,185,129,0.8)]">
                Certification Course at Atorax
              </span>
            </span>
          </h1>

          {/* Subtitle */}
          <p
            className="text-base md:text-[20px] text-gray-300 mb-6 max-w-3xl leading-relaxed font-medium px-4 drop-shadow-lg"
          >
            Learn LLM engineering, RAG, agent workflows and deployment in a 24-week live online programme. Build five enterprise capstones with mentor reviews and structured interview preparation.
          </p>

          <p className="text-xs md:text-sm font-semibold text-emerald-300 tracking-wide mb-10 px-4">
            From ₹20,000 to reserve &bull; ₹1,21,999 + 18% GST total &bull; 24 weeks &bull; 8–12 hrs/week &bull; Live online
          </p>

          {/* Hyper-Premium Interactive Elements */}
          <div className="flex flex-col items-center gap-12 px-4">
            <div className="flex flex-wrap justify-center gap-4 md:gap-6">

              {/* Spinning Conic Gradient Button */}
              <div className="relative group rounded-full p-[2px] overflow-hidden shadow-[0_0_40px_rgba(16,185,129,0.4)] hover:shadow-[0_0_60px_rgba(16,185,129,0.7)] transition-shadow duration-500">
                <div className="absolute inset-0 bg-[conic-gradient(from_0deg,transparent_0_240deg,rgba(16,185,129,1)_360deg)] animate-[spin_3s_linear_infinite] opacity-100" />
                <div className="absolute inset-0 bg-[#10b981]/20 backdrop-blur-md" />
                <div className="relative">
                  <ApplyNowButton
                    courseValue="Agentic AI And Generative AI"
                    className="!px-10 !py-4 !text-[15px] !rounded-full !bg-[#05070a]/90 hover:!bg-[#05070a]/70 transition-colors backdrop-blur-2xl text-white font-black tracking-wide"
                    label="Apply Now"
                  />
                </div>
              </div>

              {/* Glass Outline Button */}
              <button
                onClick={() => document.getElementById("curriculum")?.scrollIntoView({ behavior: "smooth", block: "start" })}
                className="px-8 py-4 text-[15px] font-black tracking-wide rounded-full border border-white/20 bg-white/5 backdrop-blur-2xl text-gray-200 hover:bg-white/15 hover:border-white/40 transition-all shadow-[0_10px_30px_rgba(0,0,0,0.5)] cursor-pointer"
              >
                View Curriculum
              </button>

              {/* Request a Callback */}
              <button
                onClick={apply}
                className="px-8 py-4 text-[15px] font-black tracking-wide rounded-full border border-emerald-500/40 bg-emerald-500/10 backdrop-blur-2xl text-emerald-300 hover:bg-emerald-500/20 hover:border-emerald-400 transition-all shadow-[0_10px_30px_rgba(0,0,0,0.5)] cursor-pointer"
              >
                Request a Callback
              </button>
            </div>

            {/* Ultra-Compact Green Placement Banner */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="mt-6 mx-auto w-fit bg-[#091C11] rounded-[16px] py-3 px-8 md:px-14 flex flex-col md:flex-row items-center gap-8 md:gap-20 shadow-2xl border border-[#144A2D]"
            >
              {/* Placements */}
              <div className="flex items-center gap-3 text-left">
                <div className="w-10 h-10 rounded-lg bg-[#12764F] flex items-center justify-center shadow-inner shrink-0">
                  <Briefcase className="text-white" size={18} strokeWidth={2.5} />
                </div>
                <div className="flex flex-col justify-center">
                  <p className="text-emerald-50/70 text-[10px] font-bold mb-0.5">Hiring Partners</p>
                  <p className="text-white text-[20px] font-bold leading-none">200+</p>
                </div>
              </div>

              {/* Separator */}
              <div className="hidden md:block w-px h-10 bg-white/10"></div>

              {/* Salary Hike */}
              <div className="flex items-center gap-3 text-left">
                <div className="w-10 h-10 rounded-lg bg-[#12764F] flex items-center justify-center shadow-inner shrink-0">
                  <TrendingUp className="text-white" size={18} strokeWidth={2.5} />
                </div>
                <div className="flex flex-col justify-center">
                  <p className="text-emerald-50/70 text-[10px] font-bold mb-0.5">Salary Hike</p>
                  <p className="text-white text-[18px] font-bold leading-[1.1]">Up to <br /> 350%*</p>
                </div>
              </div>

              {/* Separator */}
              <div className="hidden md:block w-px h-10 bg-white/10"></div>

              {/* Capstones */}
              <div className="flex items-center gap-3 text-left">
                <div className="w-10 h-10 rounded-lg bg-[#12764F] flex items-center justify-center shadow-inner shrink-0">
                  <TerminalSquare className="text-white" size={18} strokeWidth={2.5} />
                </div>
                <div className="flex flex-col justify-center">
                  <p className="text-emerald-50/70 text-[10px] font-bold mb-0.5">Enterprise Projects</p>
                  <p className="text-white text-[20px] font-bold leading-none">5 Capstones</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <ProgramStatsBar stats={trustStats} labelColor="text-[#10b981]" />

      {/* COLLABORATION COMPANY MARQUEE */}
      <AuthorityMarquee theme="dark" />


      {/* ══════════════════════════════════════════
          TECH STACK
          ══════════════════════════════════════════ */}
      <section id="tools" className="py-24 px-6 bg-[#0b0b0f] border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block bg-[#7c3aed]/15 text-[#a78bfa] font-extrabold text-[11px] uppercase tracking-[1.5px] px-5 py-2 rounded-full mb-5">
              Tech Stack
            </span>
            <h2 className="text-3xl md:text-[40px] font-black ag-font-outfit text-white tracking-tight mb-3">
              Tools &amp; Technologies
            </h2>
            <p className="text-slate-400 text-lg">Master the modern Generative AI &amp; Agentic automation stack</p>
          </div>

          <div className="grid grid-cols-3 sm:flex sm:flex-wrap justify-items-center sm:justify-center gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10">
            {toolsList.map((tool, i) => (
              <div
                key={i}
                className="flex flex-col items-center gap-3 w-[90px] group cursor-default"
              >
                <div
                  className="w-16 h-16 bg-[#13131A] rounded-2xl flex items-center justify-center overflow-hidden border border-white/5 transition-all duration-300 group-hover:scale-110 group-hover:border-[#7c3aed]/50 group-hover:shadow-[0_0_20px_rgba(124,58,237,0.25)]"
                >
                  {tool.img ? (
                    <img src={tool.img} alt={tool.name} className={`w-9 h-9 object-contain ${tool.invert ? "invert opacity-80" : ""}`} />
                  ) : (
                    <span className="text-sm font-bold text-slate-400">{tool.name.substring(0, 2)}</span>
                  )}
                </div>
                <span className="text-[10px] font-bold text-slate-400 tracking-widest text-center leading-tight uppercase group-hover:text-[#a78bfa] transition-colors">
                  {tool.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          WHAT YOU'LL LEARN (LIGHT BACKGROUND)
          ══════════════════════════════════════════ */}
      <section className="ato-sec-alt">
        <div className="ato-wrap">
          <div style={{ textAlign: "center", marginBottom: 52 }}>
            <div className="ato-badge" style={{ marginBottom: 18 }}>Curriculum Overview</div>
            <h2 className="ato-h2" style={{ marginBottom: 14, marginTop: 16 }}>Everything you will master</h2>
            <p className="ato-lead" style={{ maxWidth: 520, margin: "0 auto" }}>A comprehensive 24-Weeks journey from LLM fundamentals to enterprise AI architecture.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))", gap: 16 }}>
            {FEATURES.map((f, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }} className="ato-feat-card" style={{ position: "relative", zIndex: 1 }}>
                <div className="ato-icon">
                  {React.createElement(f.icon, { size: 22, color: "var(--green)", strokeWidth: 2 })}
                </div>
                <h3 style={{ fontSize: 17, fontWeight: 700, color: "var(--txt-main)", marginBottom: 8 }}>{f.t}</h3>
                <p className="ato-body">{f.d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          CURRICULUM (PREMIUM STYLE)
          ══════════════════════════════════════════ */}
      <div id="curriculum">
        <PremiumCurriculum
          phases={agenticPhases}
          title="24-Weeks Agentic AI Roadmap"
          accentColor="text-[#10b981]"
          bgColor="bg-[#0B1120]"
          cardBgColor="bg-[#151B2B]"
        />
      </div>

      {/* ══════════════════════════════════════════
          PROJECTS (LIGHT BACKGROUND)
          ══════════════════════════════════════════ */}
      <section id="projects" className="ato-sec-alt">
        <div className="ato-wrap">
          <div style={{ textAlign: "center", marginBottom: 52 }}>
            <div className="ato-badge" style={{ marginBottom: 18 }}>Portfolio Projects</div>
            <h2 className="ato-h2" style={{ marginBottom: 14, marginTop: 16 }}>5 Enterprise Capstone Projects</h2>
            <p className="ato-lead" style={{ maxWidth: 500, margin: "0 auto" }}>Real-world systems — not toy tutorials. Projects you can show in your next interview.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))", gap: 16 }}>
            {PROJECTS.map((p, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.09 }}
                className="ato-feat-card" style={{ cursor: "pointer", padding: 32 }} onClick={apply}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
                  <div className="ato-icon">
                    {React.createElement(p.icon, { size: 22, color: "var(--green)", strokeWidth: 2 })}
                  </div>
                  <span style={{ fontSize: 42, fontWeight: 900, color: "var(--bg-subtle)", fontFamily: "'Bricolage Grotesque',sans-serif", lineHeight: 1 }}>{p.n}</span>
                </div>
                <h3 style={{ fontSize: 18, fontWeight: 700, color: "var(--txt-main)", marginBottom: 12 }}>{p.title}</h3>
                <p className="ato-body" style={{ marginBottom: 22, fontSize: 14 }}>{p.d}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8, paddingTop: 16, borderTop: "1px solid var(--border)" }}>
                  {p.tools.map(t => (
                    <span key={t} style={{ fontSize: 12, fontWeight: 600, color: "var(--txt-mut)", background: "var(--bg-subtle)", border: "1px solid var(--border)", padding: "5px 10px", borderRadius: 6 }}>{t}</span>
                  ))}
                </div>
              </motion.div>
            ))}

            {/* CTA card */}
            <div style={{ background: "var(--green-bg)", border: "1px solid var(--green-brd)", borderRadius: 12, padding: 32, display: "flex", flexDirection: "column", justifyContent: "center", cursor: "pointer" }} onClick={apply}>
              <div className="ato-icon" style={{ marginBottom: 20 }}>
                <Layers size={22} color="var(--green)" strokeWidth={2} />
              </div>
              <h3 className="ato-h3" style={{ color: "var(--green)", marginBottom: 12, fontSize: 22 }}>View the complete project syllabus</h3>
              <p className="ato-body" style={{ marginBottom: 24, fontSize: 14 }}>Every project, dataset, tool, and deliverable — detailed in the full guide.</p>
              <button onClick={apply} className="ato-btn-p">Download Syllabus <ArrowRight size={16} /></button>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          COMPARE TABLE
          ══════════════════════════════════════════ */}
      <section className="ato-sec">
        <div className="ato-wrap-s">
          <div style={{ textAlign: "center", marginBottom: 44 }}>
            <div className="ato-badge" style={{ marginBottom: 18 }}>Why Atorax</div>
            <h2 className="ato-h2" style={{ marginBottom: 14, marginTop: 16 }}>Atorax vs. Other Programs</h2>
            <p className="ato-lead" style={{ maxWidth: 460, margin: "0 auto" }}>We're not another online course. We're an engineering program with real outcomes.</p>
          </div>

          <div style={{ background: "var(--bg-white)", border: "1px solid var(--border)", borderRadius: 12, overflow: "hidden", boxShadow: "0 4px 12px rgba(0,0,0,0.02)" }}>
            <div className="ato-table-header">
              <p className="ato-label">Feature</p>
              <p className="ato-label" style={{ textAlign: "center", color: "var(--green)" }}>Atorax</p>
              <p className="ato-label" style={{ textAlign: "center" }}>Others</p>
            </div>
            {COMPARE.map((row, i) => (
              <div key={i} className="ato-row">
                <p style={{ fontSize: 14, color: "var(--txt-main)", fontWeight: 600 }}>{row.f}</p>
                <div style={{ display: "flex", justifyContent: "center" }}>
                  <div style={{ width: 28, height: 28, borderRadius: "50%", background: "var(--green-bg)", border: "1px solid var(--green-brd)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Check size={14} color="var(--green)" strokeWidth={3} />
                  </div>
                </div>
                <div style={{ display: "flex", justifyContent: "center" }}>
                  {row.o
                    ? <div style={{ width: 28, height: 28, borderRadius: "50%", background: "var(--bg-subtle)", border: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "center" }}><Check size={14} color="var(--txt-light)" strokeWidth={2.5} /></div>
                    : <div style={{ width: 28, height: 28, borderRadius: "50%", background: "rgba(239,68,68,0.06)", border: "1px solid rgba(239,68,68,0.14)", display: "flex", alignItems: "center", justifyContent: "center" }}><X size={14} color="#ef4444" strokeWidth={2.5} /></div>
                  }
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: 36 }}>
            <button onClick={apply} className="ato-btn-p" style={{ fontSize: 16, padding: "16px 44px" }}>Join the Next Cohort <ArrowRight size={18} /></button>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          CAREER TRACKS
          ══════════════════════════════════════════ */}
      <section id="paths" className="ato-sec-alt">
        <div className="ato-wrap">
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <div className="ato-badge" style={{ marginBottom: 18 }}>Career Transformation</div>
            <h2 className="ato-h2" style={{ marginBottom: 14, marginTop: 16 }}>A track built for your level</h2>
          </div>

          <div style={{ display: "flex", justifyContent: "center", gap: 10, marginBottom: 36, flexWrap: "wrap" }}>
            {TRACKS.map((t, i) => (
              <button key={i} onClick={() => setTrack(i)} className={`ato-track-btn ${track === i ? "on" : ""}`}>{t.exp}</button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div key={track} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }}
              style={{ background: "var(--bg-white)", border: "1px solid var(--border)", borderRadius: 12, padding: 40, boxShadow: "0 4px 16px rgba(0,0,0,0.03)" }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {/* LEFT */}
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 24 }}>
                    <div className="ato-icon" style={{ margin: 0 }}>
                      {React.createElement(TRACKS[track].icon, { size: 20, color: "var(--green)", strokeWidth: 2 })}
                    </div>
                    <div>
                      <p className="ato-label" style={{ marginBottom: 4 }}>{TRACKS[track].exp}</p>
                      <h3 style={{ fontSize: 20, fontWeight: 700, color: "var(--txt-main)" }}>{TRACKS[track].title}</h3>
                    </div>
                  </div>

                  <p className="ato-label" style={{ marginBottom: 12 }}>Target Roles After Completion</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 32 }}>
                    {TRACKS[track].roles.map((r, i) => <span key={i} className="ato-role-tag">{r}</span>)}
                  </div>

                  <p className="ato-label" style={{ marginBottom: 12 }}>What You'll Gain</p>
                  <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    {TRACKS[track].wins.map((w, i) => (
                      <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                        <div className="ato-check" style={{ marginTop: 3, width: 22, height: 22 }}>
                          <Check size={12} color="var(--green)" strokeWidth={3} />
                        </div>
                        <span style={{ fontSize: 15, color: "var(--txt-main)", lineHeight: 1.65, fontWeight: 500 }}>{w}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* RIGHT */}
                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  <div style={{ background: "var(--bg-subtle)", border: "1px solid var(--border)", borderRadius: 10, padding: 30 }}>
                    <p className="ato-label" style={{ marginBottom: 24 }}>Salary Transformation</p>
                    <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                      <div style={{ flex: 1, textAlign: "center" }}>
                        <p style={{ fontSize: 12, color: "var(--txt-mut)", marginBottom: 8, fontWeight: 600 }}>Before</p>
                        <p className="ato-display" style={{ fontSize: 28, fontWeight: 800, color: "var(--txt-main)" }}>{TRACKS[track].before}</p>
                      </div>
                      <div style={{ textAlign: "center" }}>
                        <ArrowRight size={22} color="var(--green)" />
                        <p style={{ fontSize: 12, fontWeight: 800, color: "var(--green)", marginTop: 4 }}>{TRACKS[track].hike}</p>
                      </div>
                      <div style={{ flex: 1, textAlign: "center" }}>
                        <p style={{ fontSize: 12, color: "var(--txt-mut)", marginBottom: 8, fontWeight: 600 }}>After</p>
                        <p className="ato-display" style={{ fontSize: 28, fontWeight: 800, color: "var(--green)" }}>{TRACKS[track].after}</p>
                      </div>
                    </div>
                  </div>

                  <div style={{ background: "var(--green-bg)", border: "1px solid var(--green-brd)", borderRadius: 10, padding: 28 }}>
                    <p style={{ fontSize: 14, fontWeight: 700, color: "var(--green)", marginBottom: 8 }}>🎯 Limited Seats — 60 per Cohort</p>
                    <p style={{ fontSize: 14, color: "var(--txt-main)", lineHeight: 1.7, marginBottom: 20, fontWeight: 500 }}>Apply early to secure your spot and access early-bird pricing before the cohort fills.</p>
                    <button onClick={apply} style={{ width: "100%", background: "var(--green)", color: "white", fontWeight: 700, fontSize: 15, padding: "16px 24px", borderRadius: 8, border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                      Apply Now <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* MENTORS */}
      <div style={{ borderTop: "1px solid var(--border)" }}><MeetYourMentors mentorsData={agenticMentors} /></div>

      {/* SEO CONTENT SECTIONS */}
      <AgenticGenAISeoContent onOpenModal={apply} />

      {/* ══════════════════════════════════════════
          PRICING
          ══════════════════════════════════════════ */}
      <section id="pricing" className="ato-sec bg-[#0b0b0f] border-t border-white/10" style={{ padding: '96px 24px' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-block bg-[#10b981]/15 text-[#10b981] font-extrabold text-[11px] uppercase tracking-[1.5px] px-5 py-2 rounded-full mb-4">
              Programme Duration, Fees and Learning Support
            </span>
            <h2 className="ato-h2 text-white" style={{ marginBottom: 14, marginTop: 8 }}>Transparent pricing. Zero surprises.</h2>
            <p className="ato-sub text-gray-400">Atorax lists a 24-week programme. Check every detail before you enrol.</p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#020408] max-w-4xl mx-auto mb-8">
            <table className="w-full table-fixed text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.03]">
                  <th className="w-1/2 py-4 px-6 text-xs font-extrabold uppercase tracking-wider text-[#10b981]">
                    Detail
                  </th>
                  <th className="w-1/2 py-4 px-6 text-xs font-extrabold uppercase tracking-wider text-[#10b981]">
                    Information
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-sm">
                {agenticSummaryRows.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                    <td className="w-1/2 py-4 px-6 font-bold text-white">{row.label}</td>
                    <td className="w-1/2 py-4 px-6 text-gray-300">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-center text-sm text-gray-400 max-w-3xl mx-auto mb-12 leading-relaxed">
            When choosing an AI Certification Course Online, ask how interview calls are shared. Full payment and instalments are listed. Confirm refund and eligibility terms first. Ask about batch timings and mentor access too. Compare Agentic AI Courses Online by batch size and recordings.
          </p>

          <PaymentPlanWidget basePrice={121999} durationMonths={6} courseName="Agentic AI And Generative AI" themeColor="#7c3aed" bookingAmount={20000} />
        </div>
      </section>

      {/* ══════════════════════════════════════════
          FAQ
          ══════════════════════════════════════════ */}
      <section className="ato-sec-alt">
        <div className="ato-wrap-s">
          <div style={{ textAlign: "center", marginBottom: 44 }}>
            <div className="ato-badge" style={{ marginBottom: 18 }}>FAQ</div>
            <h2 className="ato-h2" style={{ marginTop: 16 }}>Questions? We have answers.</h2>
          </div>
          <div style={{ background: "var(--bg-white)", border: "1px solid var(--border)", borderRadius: 12, overflow: "hidden", boxShadow: "0 2px 8px rgba(0,0,0,0.02)" }}>
            {FAQS.map((f, i) => (
              <div key={i} className="ato-faq-row">
                <button
                  type="button"
                  aria-expanded={faq === i}
                  onClick={() => setFaq(faq === i ? null : i)}
                  style={{ width: "100%", textAlign: "left", background: "transparent", border: "none", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, padding: "22px 28px", cursor: "pointer" }}
                >
                  <h4 style={{ fontSize: 16, fontWeight: 600, color: "var(--txt-main)", margin: 0 }}>{f.q}</h4>
                  <ChevronDown size={20} color={faq === i ? "var(--green)" : "var(--txt-light)"} style={{ flexShrink: 0, transform: faq === i ? "rotate(180deg)" : "none", transition: "transform 0.28s" }} />
                </button>
                <AnimatePresence>
                  {faq === i && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.22 }} style={{ overflow: "hidden" }}>
                      <p style={{ padding: "0 28px 24px", fontSize: 15, color: "var(--txt-mut)", lineHeight: 1.7, borderTop: "1px solid var(--border)", paddingTop: 18 }}>{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          FINAL CTA (DARK NAVY)
          ══════════════════════════════════════════ */}
      <section style={{ background: "var(--navy)", padding: "100px 28px", borderTop: "1px solid var(--border)", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "40%", left: "50%", transform: "translate(-50%,-50%)", width: 700, height: 700, borderRadius: "50%", background: "radial-gradient(circle,rgba(5,150,105,0.08) 0%,transparent 65%)", pointerEvents: "none" }} />
        <div style={{ maxWidth: 680, margin: "0 auto", textAlign: "center", position: "relative", zIndex: 1 }}>
          <div className="ato-badge" style={{ marginBottom: 24, display: "inline-flex", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "#10b981" }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#10b981", display: "inline-block" }} />
            WHERE THE HUNGRY BUILD WHAT'S NEXT.
          </div>
          <h2 className="ato-h1" style={{ color: "#ffffff", marginBottom: 20 }}>
            Start Your Generative AI Certification Course Journey with Atorax
          </h2>
          <p style={{ fontSize: 18, color: "#94a3b8", marginBottom: 40, lineHeight: 1.75, maxWidth: 620, margin: "0 auto 40px" }}>
            Build LLM apps, connect data sources and design safe agent workflows. Review the curriculum, fee and eligibility before you apply. Start your Generative AI Certification Course today.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: 14, flexWrap: "wrap", marginBottom: 28 }}>
            <button onClick={apply} className="ato-btn-p" style={{ fontSize: 16, padding: "16px 36px" }}>Apply Now <ArrowRight size={18} /></button>
            <button onClick={apply} style={{ display: "inline-flex", alignItems: "center", gap: 9, background: "rgba(16,185,129,0.12)", color: "#6ee7b7", fontSize: 16, fontWeight: 600, padding: "16px 32px", borderRadius: 8, border: "1px solid rgba(16,185,129,0.4)", cursor: "pointer" }}>
              Request a Callback
            </button>
            <button onClick={apply} style={{ display: "inline-flex", alignItems: "center", gap: 9, background: "rgba(255,255,255,0.05)", color: "white", fontSize: 16, fontWeight: 600, padding: "16px 32px", borderRadius: 8, border: "1px solid rgba(255,255,255,0.1)", cursor: "pointer" }}>
              Download Brochure
            </button>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-5 text-sm text-gray-400">
            <a
              href="https://api.whatsapp.com/send/?phone=919686398362&text=Hi+Atorax%2C+I+have+questions+regarding+the+program&type=phone_number&app_absent=0"
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-400 font-bold hover:underline"
            >
              WhatsApp Enquiries
            </a>
            <span>&bull;</span>
            <a
              href="https://www.facebook.com/people/AtoraX/61589077190793/?mibextid=wwXIfr&rdid=tp7oeVDBcZCUJrmk&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F18zArK79ac%2F%3Fmibextid%3DwwXIfr"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Facebook
            </a>
            <span>&bull;</span>
            <a
              href="https://www.instagram.com/atorax_?vrfl=MWVpOG95NXR3NW9iMQ%3D%3D&utm_source=qr"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Instagram
            </a>
            <span>&bull;</span>
            <a
              href="https://www.linkedin.com/company/atorax/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </section>

      {open && <AdvancedApplyPopup onClose={() => setOpen(false)} />}
    </div>
  );
};

export default AgenticAndGenAI;
