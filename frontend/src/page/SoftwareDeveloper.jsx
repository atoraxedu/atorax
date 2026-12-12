import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  ChevronDown, CheckCircle2, TerminalSquare, BrainCircuit,
  ArrowRight, MonitorPlay, CalendarDays, BarChart3, FileSearch,
  Building2, BadgeCheck, UserCheck, TrendingUp, HeartPulse, Users,
  DollarSign, GraduationCap, Code, Layers, Briefcase, Landmark, PhoneCall
} from "lucide-react";
import AdvancedApplyPopup from "../Components/AdvancedApplyPopup";
import PremiumCurriculum from "../Components/PremiumCurriculum";
import ProgramStatsBar from "../Components/ProgramStatsBar";
import AuthorityMarquee from "../Components/AuthorityMarquee";
import NonTechReviewsMarquee from "../Components/NonTechReviewsMarquee";
import Certification from "./AdvanceCourse/Components/Certification";
import SalaryGrowth from "../Components/SalaryGrowth";
import CareerOutcomes from "../Components/CareerOutcomes";
import MarketLeaders from "../Components/MarketLeaders";
import MeetYourMentors from "../Components/MeetYourMentors";
import { courseMentors } from "../data/courseMentors";
import PaymentPlanWidget from "../Components/PaymentPlanWidget";
import FloatingNav from "../Components/FloatingNav";
import ApplyNowButton from "./AdvanceCourse/Components/ApplyNowButton";
import "./SoftwareDeveloper.css"; // Static CSS to prevent blinking

import cyberTechBg from "../assets/cyber_tech_bg.png";
import cyberTechBg2 from "../assets/cyber_tech_bg_2.png";
import cyberTechBg3 from "../assets/cyber_tech_bg_3.png";

const DottedHeroGlobe = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = 900;
    const H = 560;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.scale(dpr, dpr);

    // Generate dense concentric latitude-band dots with organic gaps (continent-like clusters)
    const points = [];
    const latSteps = 56;
    for (let i = 1; i < latSteps; i++) {
      const phi = (i / latSteps) * Math.PI;
      const sinPhi = Math.sin(phi);
      const cosPhi = Math.cos(phi);
      const lonSteps = Math.max(18, Math.round(135 * sinPhi));
      for (let j = 0; j < lonSteps; j++) {
        const theta = (j / lonSteps) * Math.PI * 2;
        // Deterministic wave mask to mimic continents & ocean gaps
        const mask =
          Math.sin(theta * 2.3 + phi * 1.9) * Math.cos(theta * 1.4 - phi * 2.2) +
          0.45 * Math.sin(theta * 5.1 + phi * 3.7);
        if (mask > -0.18) {
          points.push({
            x: sinPhi * Math.cos(theta),
            y: cosPhi,
            z: sinPhi * Math.sin(theta),
            bright: mask > 0.25,
          });
        }
      }
    }

    let angle = 0.6;
    let rafId;
    const tilt = 0.32;
    const cosTilt = Math.cos(tilt);
    const sinTilt = Math.sin(tilt);
    const radius = 340;
    const cx = W / 2;
    const cy = H * 0.72;

    const render = () => {
      ctx.clearRect(0, 0, W, H);
      const cosA = Math.cos(angle);
      const sinA = Math.sin(angle);

      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        // Rotate around Y axis
        const x1 = p.x * cosA - p.z * sinA;
        const z1 = p.x * sinA + p.z * cosA;
        // Tilt around X axis
        const y2 = p.y * cosTilt - z1 * sinTilt;
        const z2 = p.y * sinTilt + z1 * cosTilt;

        if (z2 < -0.15) continue;

        const px = cx + x1 * radius;
        const py = cy - y2 * radius;
        if (py > H - 10) continue;

        const depthAlpha = Math.max(0, Math.min(1, (z2 + 0.15) / 1.15));
        const bottomFade = Math.max(0, Math.min(1, (H - py) / (H * 0.55)));
        const alpha = depthAlpha * bottomFade * (p.bright ? 0.85 : 0.42);
        if (alpha <= 0.02) continue;

        ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
        ctx.fillRect(px, py, p.bright ? 1.5 : 1.1, p.bright ? 1.5 : 1.1);
      }

      angle += 0.0012;
      rafId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
    >
      <canvas
        ref={canvasRef}
        className="w-[760px] sm:w-[940px] h-auto opacity-90 -translate-y-6"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 44%, transparent 28%, rgba(0,0,0,0.72) 68%, #000000 94%), linear-gradient(to bottom, transparent 55%, #000000 96%)",
        }}
      />
    </div>
  );
};

const heroImages = [cyberTechBg, cyberTechBg2, cyberTechBg3];

import alumni1 from "../assets/alumni/alumni_1.png";
import alumni2 from "../assets/alumni/alumni_2.png";
import alumni3 from "../assets/alumni/alumni_3.png";

/* ─── Tools Data ─── */
const toolsList = [
  { name: "Java", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
  { name: "Python", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
  { name: "Spring Boot", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg" },
  { name: "Next.js", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg", invert: true },
  { name: "React", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { name: "TypeScript", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
  { name: "Node.js", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
  { name: "MongoDB", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
  { name: "PostgreSQL", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
  { name: "AWS", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg", invert: true },
  { name: "Docker", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
  { name: "Kubernetes", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg" },
  { name: "Git", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
  { name: "OpenAI API", img: "https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg", invert: true },
];

/* ─── Static Data ─── */
const trustStats = [
  { value: "24 Weeks", label: "Duration" },
  { value: "30 Interviews", label: "Interview Call Opportunities Guaranteed" },
  // { value: "20", label: "Interview Opportunities" },
  { value: "120+ Hours", label: "Hands-on Practice" },
  { value: "6 Capstones", label: "Real Projects" },

];

const careerPaths = [
  {
    exp: "0–1 Years",
    title: "Recent Graduates & Aspiring Developers",
    desc: "Build strong software engineering foundations in Java/Python, DSA, database engineering, and full-stack integration.",
    benefits: [
      "Master clean code principles, OOP, and data structures",
      "Build production-grade microservices and frontend applications",
      "Ready for high-paying Software Engineer & Developer roles",
    ],
    quote: "I want a program that bridges the gap between academic theories and industry-standard production development.",
    image: alumni1,
  },
  {
    exp: "1–3 Years",
    title: "Early Career Professionals & Backend/Frontend Developers",
    desc: "Scale up your engineering skills with Cloud-Native tools, distributed systems, and AI workflows.",
    benefits: [
      "Architect microservices with Spring Boot/FastAPI and integrate REST APIs",
      "Deploy apps with Docker, Kubernetes, and CI/CD pipelines on AWS",
      "Elevate your design patterns and database query optimization",
    ],
    quote: "I need to transition from basic scripting to building scalable, secure, and distributed enterprise applications.",
    image: alumni2,
  },
  {
    exp: "3–5 Years",
    title: "Experienced Engineers & Technical Leads",
    desc: "Transition to AI Engineering and System Design. Combine GenAI, LLMs, and System Design.",
    benefits: [
      "Master High-Level and Low-Level System Design (SOLID, design patterns)",
      "Build AI application architectures using RAG, Vector DBs, and LangChain",
      "Optimise distributed systems for high availability and low latency",
    ],
    quote: "I want to integrate AI engineering and advanced system design to step into Tech Lead and Architect roles.",
    image: alumni3,
  },
];

const softwarePhases = [
  {
    id: "sd-phase-1",
    phase: "PHASE 1",
    duration: "WEEKS 1–8",
    title: "Software Engineering Foundations",
    focusLabel: "CURRICULUM",
    focus: [
      "Advanced Java / Python, OOP, and Design Patterns",
      "Collections framework, Multithreading, Clean Code, Exception Handling",
      "Data Structures & Algorithms (Arrays, Linked Lists, Trees, Graphs, Recursion, DP)",
      "Database Engineering (SQL, NoSQL, MongoDB, Joins, Window Functions, Optimization)",
      "Backend Engineering (Spring Boot / FastAPI, REST APIs, Microservices, API Gateway)"
    ],
    application: "Enterprise Employee Management System, Inventory Management Database, E-Commerce Backend System"
  },
  {
    id: "sd-phase-2",
    phase: "PHASE 2",
    duration: "WEEKS 9–12",
    title: "Modern Full Stack Development",
    focusLabel: "CURRICULUM",
    focus: [
      "Frontend Engineering (React.js & Next.js, Modern JS, TypeScript)",
      "State Management (React Hooks, Redux Toolkit)",
      "Full Stack Product Integration, Authentication, RBAC",
      "Payment Gateway Integration and Application Deployment"
    ],
    application: "Netflix Clone, Learning Management System (LMS)"
  },
  {
    id: "sd-phase-3",
    phase: "PHASE 3",
    duration: "WEEKS 13–14",
    title: "Cloud-Native Engineering & DevOps",
    focusLabel: "CURRICULUM",
    focus: [
      "Cloud Engineering (AWS, EC2, S3, RDS, IAM, CloudWatch)",
      "DevOps Foundations (Git, GitHub, Docker, Kubernetes Basics)",
      "CI/CD Pipelines and GitHub Actions"
    ],
    application: "Cloud-Native Application Deployment"
  },
  {
    id: "sd-phase-4",
    phase: "PHASE 4",
    duration: "WEEKS 15–16",
    title: "AI Engineering & Modern Development",
    focusLabel: "CURRICULUM",
    focus: [
      "AI Development Tools (GitHub Copilot, Cursor AI, Claude, AI Code Review)",
      "Generative AI Engineering (Prompt Engineering, OpenAI APIs)",
      "LLM Integration, Vector Databases, Embeddings, RAG",
      "AI Agents and LangChain Fundamentals"
    ],
    application: "AI Resume Analyzer, AI Interview Coach, AI Customer Support Agent, AI Knowledge Assistant"
  },
  {
    id: "sd-phase-5",
    phase: "PHASE 5",
    duration: "WEEKS 17–20",
    title: "Industry Implementation",
    focusLabel: "CURRICULUM",
    focus: [
      "Enterprise Capstone Project: Agile Teams & real software development practices",
      "Sprint cycles: Sprint 1 (Requirements) & Sprint 2 (Architecture)",
      "Sprint cycles: Sprint 3 (Development & Testing) & Sprint 4 (Deployment)"
    ],
    application: "Capstone Project Options: AI Recruitment, CRM, FinTech, EdTech, Healthcare, AI Document Search"
  },
  {
    id: "sd-phase-6",
    phase: "PHASE 6",
    duration: "WEEKS 21–24",
    title: "Placement & Interview Preparation",
    focusLabel: "CURRICULUM",
    focus: [
      "Advanced DSA (Top 150+ Coding Problems & Pattern Recognition)",
      "System Design Interview Prep (HLD/LLD, SOLID, Real-world Case Studies)",
      "10+ Mock Technical & HR Interviews with Industry Experts",
      "Resume Building, GitHub & LinkedIn Profile Optimization",
      "Salary Negotiation Strategies & Direct Placement Referrals"
    ],
    application: "Complete interview readiness and direct positioning for top-tier SDE/AI roles"
  }
];

const capstoneProjects = [
  { icon: TerminalSquare, title: "AI-Powered Recruitment Platform", desc: "Autonomous screening, resume ranking, and placement coordination with real-time feedback loops.", tools: ["React", "FastAPI", "OpenAI APIs", "PostgreSQL"] },
  { icon: HeartPulse, title: "Healthcare Management System", desc: "Multi-tenant medical records, appointment scheduling, role-based access, and patient health charts.", tools: ["Next.js", "Spring Boot", "MongoDB", "Docker"] },
  { icon: Users, title: "Enterprise CRM Platform", desc: "Highly scalable sales CRM with dashboard reporting, pipeline tracking, and customer contact management.", tools: ["React", "Python", "PostgreSQL", "AWS S3"] },
  { icon: DollarSign, title: "FinTech Loan Management System", desc: "Distributed payment flows, loan application processing, KYC document verification, and ledger storage.", tools: ["Java", "Spring Boot", "PostgreSQL", "AWS EC2"] },
  { icon: GraduationCap, title: "Learning Management System (LMS)", desc: "Interactive course modules, video streaming, student enrollment trackers, and payment integration.", tools: ["Next.js", "FastAPI", "MongoDB", "Docker"] },
  { icon: BrainCircuit, title: "AI Document Search & Knowledge Platform", desc: "RAG system indexing corporate documents using embeddings and vector search for QA automation.", tools: ["LangChain", "Vector DB", "OpenAI", "Python"] },
];

const faqData = [
  { q: "Is this a job guarantee or an interview guarantee?", a: "An interview guarantee — up to 30 real interview opportunities with vetted hiring partners. Whether you convert depends on your performance, which is exactly why prep is built into the program." },
  { q: "What happens if I don't clear the skill evaluation?", a: "You'll get clear, specific feedback on what to improve, so you know exactly what to work on before you re-attempt it." },

  { q: "What is the duration of the program?", a: "The program runs for 24 weeks (6 months) consisting of 16 weeks of core technical training, 4 weeks of enterprise capstone projects, and 4 weeks of career branding & interview prep." },
  { q: "Who is this program designed for?", a: "Recent engineering or computer science graduates and working professionals (0–5 years of experience) looking to fast-track their development skills and break into elite SDE or AI roles." },
  { q: "What is the format of the classes?", a: "The program is 100% online with live mentor-led weekend masterclasses, weekly progress tracking, asynchronous lab assignments, and active Discord community support." },
  { q: "Will I get certified upon completion?", a: "Yes, you earn a professional-grade verifiable Software Engineering and AI Application Developer certification recognized by 500+ corporate hiring partners." },
  { q: "What projects will I build?", a: "You will build over 6 real-world enterprise projects including a Netflix clone, an LMS platform, and a comprehensive AI-powered capstone project such as a recruitment CRM or FinTech solution." },
  { q: "Does the program include placement support?", a: "Yes, the last 4 weeks are entirely dedicated to advanced DSA prep, SOLID system design, resume review, LinkedIn profiling, and mock technical & HR interviews, backed by direct placement support." },
    { q: "Are these real, active job openings?", a: "Yes. We work directly with hiring partners on live mandates — not scraped or expired listings." },
];

const Tag = ({ children }) => (
  <span style={{ display: "inline-block", background: "rgba(99,102,241,0.15)", color: "#6366f1", fontWeight: 700, fontSize: "11px", textTransform: "uppercase", letterSpacing: "1.5px", padding: "6px 16px", borderRadius: "999px", marginBottom: "20px" }}>{children}</span>
);

const SoftwareDeveloper = () => {
  const [openFaqIdx, setOpenFaqIdx] = useState(null);
  const [showPopup, setShowPopup] = useState(false);
  const [activeCareerPath, setActiveCareerPath] = useState(0);
  const [isCareerPathHovered, setIsCareerPathHovered] = useState(false);
  const [heroImageIdx, setHeroImageIdx] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Auto-rotate Hero Images
  useEffect(() => {
    const timer = setInterval(() => {
      setHeroImageIdx((prev) => (prev + 1) % heroImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  // Auto-rotate Career Paths
  useEffect(() => {
    if (isCareerPathHovered) return;
    const timer = setInterval(() => {
      setActiveCareerPath((prev) => (prev + 1) % careerPaths.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isCareerPathHovered]);

  return (
    <div className="sd-bg">

      {/* ============================================================
          1. HERO
          ============================================================ */}
      <section
        id="overview"
        className="relative min-h-[92vh] flex flex-col items-center justify-center pt-32 pb-20 px-6 overflow-hidden bg-[#000000]"
      >
        {/* 3D Dotted Particle Globe Background */}
        <DottedHeroGlobe />

        {/* Centered Hero Content */}
        <div className="relative z-10 w-full max-w-[1040px] mx-auto flex flex-col items-center text-center">
          {/* Serif Eyebrow */}
          <p
            className="text-[22px] sm:text-[26px] text-[#00D2A8] mb-2 tracking-tight"
            style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
          >
            AI-first
          </p>

          {/* Main Title */}
          <h1
            className="font-bold text-[#8CC4FF] tracking-[-0.03em] leading-[1.08] mb-5"
            style={{ fontSize: "clamp(36px, 5.4vw, 64px)" }}
          >
            Software Developer with AI
          </h1>

          {/* Subtitle */}
          <p className="text-[14.5px] sm:text-[16px] text-zinc-300 max-w-[680px] leading-[1.65] font-normal mb-14 px-2">
            Master full-stack development, cloud-native architecture, and system design in a{" "}
            <strong className="text-white font-semibold">24-week</strong> online program. Join live classes, work on production projects, and get mentorship from Senior Engineers.
          </p>

          {/* 4-Column Stats Row with Slanted Dividers */}
          <div className="w-full max-w-[880px] grid grid-cols-2 md:flex md:items-center md:justify-between gap-y-8 gap-x-6 mb-14 text-left">
            <div className="px-2">
              <div
                className="text-[22px] sm:text-[26px] text-white leading-tight mb-1"
                style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
              >
                120+ Hours
              </div>
              <p className="text-[12px] text-zinc-400 leading-snug m-0">
                Live Engineering
                <br />
                Classes
              </p>
            </div>

            <span className="hidden md:inline-block text-zinc-700 text-4xl font-extralight select-none">
              /
            </span>

            <div className="px-2">
              <div
                className="text-[22px] sm:text-[26px] text-white leading-tight mb-1"
                style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
              >
                24 Weeks
              </div>
              <p className="text-[12px] text-zinc-400 leading-snug m-0">
                Program
                <br />
                Duration
              </p>
            </div>

            <span className="hidden md:inline-block text-zinc-700 text-4xl font-extralight select-none">
              /
            </span>

            <div className="px-2">
              <div
                className="text-[22px] sm:text-[26px] text-white leading-tight mb-1"
                style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
              >
                Mentorship
              </div>
              <p className="text-[12px] text-zinc-400 leading-snug m-0">
                With Senior
                <br />
                Engineers
              </p>
            </div>

            <span className="hidden md:inline-block text-zinc-700 text-4xl font-extralight select-none">
              /
            </span>

            <div className="px-2">
              <div
                className="text-[22px] sm:text-[26px] text-white leading-tight mb-1"
                style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
              >
                Career Support
              </div>
              <p className="text-[12px] text-zinc-400 leading-snug m-0">
                1-Year Interview Support &amp;
                <br />
                access to exclusive Openings
              </p>
            </div>
          </div>

          {/* 2 CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
            <ApplyNowButton
              courseValue="Software Developer"
              className="!w-full sm:!w-auto !px-7 !py-3.5 !rounded-[6px] !bg-[#0070F3] hover:!bg-[#0060D6] !text-white !text-[14px] !font-medium !inline-flex !items-center !justify-center !gap-2 !transition-colors !shadow-none"
              label={
                <span className="inline-flex items-center gap-2">
                  Apply Now <ArrowRight size={15} />
                </span>
              }
            />

            <button
              type="button"
              onClick={() => setShowPopup(true)}
              className="w-full sm:w-auto px-7 py-3.5 rounded-[6px] border border-[#2563EB]/70 bg-transparent hover:bg-[#2563EB]/10 text-white text-[14px] font-medium inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              Connect 1:1 with Mentors <PhoneCall size={14} />
            </button>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <ProgramStatsBar stats={trustStats} labelColor="text-[#d4af37]" />

      {/* COLLABORATION COMPANY MARQUEE */}
      <AuthorityMarquee theme="dark" />

      {/* CAREER TRACKS */}
      <section id="paths" className="py-24 px-6 bg-[#050505] border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
            <div>
              <span className="inline-block bg-[#6366f1]/15 text-[#818cf8] font-extrabold text-[11px] uppercase tracking-[1.5px] px-5 py-2 rounded-full mb-5">
                Career Tracks
              </span>
              <h2 className="text-3xl md:text-[44px] font-black sd-font-outfit text-white tracking-tight leading-tight">
                Find the right path for your role
              </h2>
              <p className="text-gray-400 text-lg mt-3">
                A dedicated track for every stage of your career.
              </p>
            </div>
            <ApplyNowButton
              courseValue="Software Developer"
              className="!px-6 !py-3 !text-sm !rounded-xl whitespace-nowrap !bg-[#6366f1] hover:!bg-[#4f46e5] !text-white"
              label="Start Your SD Career →"
            />
          </div>

          <div
            className="grid grid-cols-1 lg:grid-cols-2 gap-8"
            onMouseEnter={() => setIsCareerPathHovered(true)}
            onMouseLeave={() => setIsCareerPathHovered(false)}
          >
            {/* Accordions */}
            <div className="flex flex-col gap-4">
              {careerPaths.map((path, idx) => {
                const isActive = activeCareerPath === idx;
                return (
                  <div
                    key={idx}
                    className={`border rounded-2xl overflow-hidden transition-all duration-300 cursor-pointer ${isActive ? "border-white/20 bg-white/[0.04]" : "border-white/5 bg-[#0A0A0A] hover:border-white/10"
                      }`}
                    onClick={() => setActiveCareerPath(idx)}
                  >
                    <div className="p-6">
                      <div className="flex justify-between items-center mb-3">
                        <span className="bg-[#6366f1] text-white text-[11px] font-bold px-3 py-1 rounded">
                          {path.exp}
                        </span>
                        <ChevronDown
                          size={18}
                          className={`text-gray-400 transition-transform duration-300 ${isActive ? "rotate-180" : ""}`}
                        />
                      </div>
                      <h3 className="text-lg font-bold text-white">{path.title}</h3>

                      <div
                        className={`transition-all duration-500 ease-in-out overflow-hidden`}
                        style={{ maxHeight: isActive ? '500px' : '0px', opacity: isActive ? 1 : 0 }}
                      >
                        <p className="text-gray-400 text-sm leading-relaxed mt-3 mb-5">{path.desc}</p>
                        <div className="pt-5 border-t border-white/10">
                          <h4 className="text-white font-bold text-sm mb-3">What you'll gain</h4>
                          <ul className="flex flex-col gap-2.5">
                            {path.benefits.map((b, i) => (
                              <li key={i} className="flex items-start gap-2.5 text-gray-400 text-sm">
                                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#6366f1] shrink-0" />
                                {b}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Image */}
            <div className="relative rounded-2xl overflow-hidden h-[400px] lg:h-auto border border-white/10">
              {careerPaths.map((path, idx) => (
                <div
                  key={idx}
                  className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${activeCareerPath === idx ? "opacity-100 z-10" : "opacity-0 z-0"}`}
                >
                  <img
                    src={path.image}
                    alt={path.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-8">
                    <p className="text-white text-base md:text-lg font-medium leading-relaxed italic border-l-4 border-white/60 pl-5 drop-shadow-lg">
                      "{path.quote}"
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TECH STACK */}
      <section className="py-24 px-6 bg-[#020408] border-t border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.05)_0%,transparent_70%)] pointer-events-none" />
        <div className="max-w-[1000px] mx-auto relative z-10">
          <div className="text-center mb-16">
            <span className="inline-block bg-[#6366f1]/15 text-[#818cf8] font-extrabold text-[11px] uppercase tracking-[1.5px] px-5 py-2 rounded-full mb-5">
              Tech Stack
            </span>
            <h2 className="text-3xl md:text-[40px] font-black sd-font-outfit text-white tracking-tight mb-3">
              Tools &amp; Technologies
            </h2>
            <p className="text-gray-400 text-lg">Master the modern software &amp; AI engineering stack</p>
          </div>

          <div className="grid grid-cols-3 sm:flex sm:flex-wrap justify-items-center sm:justify-center gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10">
            {toolsList.map((tool, i) => (
              <div
                key={i}
                className="flex flex-col items-center gap-3 w-[90px] group cursor-default"
              >
                <div
                  className="w-16 h-16 bg-[#0A0A0A] rounded-2xl flex items-center justify-center overflow-hidden border border-white/5 transition-all duration-300 group-hover:scale-110 group-hover:border-[#6366f1]/50 group-hover:shadow-[0_0_20px_rgba(99,102,241,0.25)]"
                >
                  {tool.img ? (
                    <img src={tool.img} alt={tool.name} className={`w-9 h-9 object-contain ${tool.invert ? "invert opacity-80" : ""}`} />
                  ) : (
                    <span className="text-sm font-bold text-gray-400">{tool.name.substring(0, 2)}</span>
                  )}
                </div>
                <span className="text-[10px] font-bold text-gray-400 tracking-widest text-center leading-tight uppercase group-hover:text-[#818cf8] transition-colors">
                  {tool.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CURRICULUM */}
      <PremiumCurriculum
        phases={softwarePhases}
        title="24-WEEKS Engineering Roadmap"
        accentColor="text-[#6366f1]"
        bgColor="bg-[#0B0F13]"
        cardBgColor="bg-[#12161A]"
      />

      {/* PROJECTS */}
      <section id="projects" className="py-24 px-6 bg-[#050505] border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
            <div>
              <span className="inline-block bg-[#6366f1]/15 text-[#818cf8] font-extrabold text-[11px] uppercase tracking-[1.5px] px-5 py-2 rounded-full mb-5">
                Projects
              </span>
              <h2 className="text-3xl md:text-[44px] font-black sd-font-outfit text-white tracking-tight">
                Production Capstones
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {capstoneProjects.map((project, i) => (
              <div
                key={i}
                className="glass-panel rounded-[28px] p-8 relative overflow-hidden group cursor-pointer border border-white/5 hover:border-white/20 transition-all duration-500 min-h-[380px] flex flex-col bg-[#0a0a0a]"
                onClick={() => setShowPopup(true)}
              >
                {/* Faded Background Image */}
                <div
                  className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-10 group-hover:opacity-30 mix-blend-luminosity transition-all duration-700 group-hover:scale-105"
                  style={{ backgroundImage: `url(${heroImages[i % heroImages.length]})` }}
                ></div>
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B] via-[#0A0A0B]/60 to-transparent z-0 pointer-events-none"></div>

                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex justify-between items-start mb-8">
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-zinc-900 border border-white/10 text-white shadow-[0_0_20px_rgba(255,255,255,0.05)] group-hover:scale-110 transition-transform duration-500">
                      {React.createElement(project.icon, {
                        size: 24,
                        className: "text-gray-400 group-hover:text-[#818cf8] transition-colors duration-500",
                        strokeWidth: 1.5,
                      })}
                    </div>
                    <span className="text-[11px] font-bold text-zinc-300 bg-white/5 px-3 py-1.5 rounded-full border border-white/10 backdrop-blur-md">Enterprise Project</span>
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-4 leading-tight group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-[#818cf8] transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-zinc-400 text-sm leading-relaxed mb-8 flex-grow">
                    {project.desc}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-8 mt-auto">
                    {project.tools.slice(0, 3).map(t => (
                      <span key={t} className="text-[10px] font-semibold bg-white/5 border border-white/5 text-zinc-300 px-3 py-1.5 rounded-lg">
                        {t}
                      </span>
                    ))}
                    {project.tools.length > 3 && (
                      <span className="text-[10px] font-semibold bg-white/5 border border-white/5 text-zinc-400 px-3 py-1.5 rounded-lg">
                        +{project.tools.length - 3}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center text-sm font-bold text-white group-hover:translate-x-2 transition-transform duration-300 pt-4 border-t border-white/5">
                    View Project Details <ArrowRight size={16} className="ml-2 text-zinc-400 group-hover:text-white transition-colors" />
                  </div>
                </div>
              </div>
            ))}

            {/* 6th card: Clean CTA */}
            <div className="bg-gradient-to-br from-[#6366f1]/5 to-transparent border border-white/10 rounded-3xl p-8 flex flex-col items-center justify-center text-center transition-all duration-500 hover:bg-[#6366f1]/10">
              <div className="w-16 h-16 bg-[#6366f1]/10 rounded-full flex items-center justify-center mb-6 border border-[#6366f1]/30">
                <Layers size={28} className="text-[#818cf8]" />
              </div>
              <h3 className="text-3xl font-black text-white mb-4 leading-tight sd-font-outfit">
                More projects<br />waiting for you
              </h3>
              <p className="text-gray-400 text-[15px] mb-8 max-w-[240px] leading-relaxed">
                Build a portfolio that proves your expertise and gets you hired.
              </p>
              <button
                onClick={() => setShowPopup(true)}
                className="bg-[#6366f1] hover:bg-[#4f46e5] text-white font-bold py-3.5 px-8 rounded-full transition-all duration-300 flex items-center gap-2 shadow-[0_4px_14px_rgba(99,102,241,0.4)] hover:shadow-[0_6px_20px_rgba(99,102,241,0.6)] hover:-translate-y-0.5"
              >
                Start Learning <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>



      {/* SALARY GROWTH */}
      <SalaryGrowth domain="SoftwareDeveloper" />

      {/* CAREER OUTCOMES */}
      <CareerOutcomes domain="SoftwareDeveloper" />

      {/* MARKET LEADERS */}
      <MarketLeaders />

      {/* MEET YOUR MENTORS */}
      <MeetYourMentors mentorsData={courseMentors.SoftwareDeveloper} />

      {/* NON TECH REVIEWS */}
      <NonTechReviewsMarquee />

      {/* PRICING */}
      <section className="py-24 px-6 bg-[#0B0F13] border-t border-white/5" id="pricing">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block bg-[#6366f1]/15 text-[#818cf8] font-extrabold text-[11px] uppercase tracking-[1.5px] px-5 py-2 rounded-full mb-5">
              Pricing & Financing
            </span>
            <h2 className="text-3xl md:text-[44px] font-black text-white tracking-tight mb-3">
              Invest in your future
            </h2>
            <p className="text-gray-400 text-lg">Transparent pricing. Flexible payment options.</p>
          </div>
          <PaymentPlanWidget basePrice={111999} durationMonths={6} courseName="Software Developer with AI" themeColor="#6366f1" bookingAmount={20000} />
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: "96px 24px", background: "var(--surface)", borderTop: "1px solid var(--border)" }}>
        <div style={{ maxWidth: "700px", margin: "0 auto" }}>
          <h2 className="sd-font-outfit" style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 900, color: "var(--text)", letterSpacing: "-0.02em", textAlign: "center", marginBottom: "48px" }}>Common Questions</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {faqData.map((faq, i) => (
              <div key={i} className="sd-card" style={{ cursor: "pointer", padding: "0" }} onClick={() => setOpenFaqIdx(openFaqIdx === i ? null : i)}>
                <div style={{ padding: "20px 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <h4 style={{ fontWeight: 700, color: "var(--text)", fontSize: "15px", margin: 0 }}>{faq.q}</h4>
                  <ChevronDown size={18} style={{ color: "#64748b", transform: openFaqIdx === i ? "rotate(180deg)" : "none", transition: "transform 0.3s" }} />
                </div>
                {openFaqIdx === i && (
                  <div style={{ padding: "0 24px 20px", color: "#94a3b8", fontSize: "14px", lineHeight: 1.7 }}>{faq.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-24 px-6 bg-[#020408] border-t border-white/5 relative overflow-hidden flex flex-col items-center text-center">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.1)_0%,transparent_70%)] pointer-events-none" />
        <div className="relative z-10 w-full max-w-4xl mx-auto flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] font-bold tracking-[0.1em] uppercase border border-white/10 bg-white/5 text-gray-300 mb-6">
            <span className="w-2 h-2 rounded-full bg-[#6366f1]" />
            WHERE THE HUNGRY BUILD WHAT'S NEXT.
          </div>

          <h2 className="text-4xl md:text-[64px] leading-[1.1] font-black text-white tracking-tight mb-6 sd-font-outfit">
            Your Next 30 Interviews Calls<br />
            <span className="text-[#818cf8]">Guaranteed.*</span>
          </h2>

          <p className="text-gray-400 text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
            Skip the endless applications. Get direct access to 500+ hiring partners<br />
            and accelerate your path to your next career opportunity.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8 w-full sm:w-auto">
            <div onClick={() => setShowPopup(true)} className="w-full sm:w-auto cursor-pointer">
              <div className="px-8 py-4 text-[16px] rounded-xl bg-[#6366f1] hover:bg-[#4f46e5] text-white font-bold flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(99,102,241,0.3)] w-full">
                Apply Now <ArrowRight size={18} />
              </div>
            </div>
            <button
              onClick={() => { }}
              className="px-8 py-4 text-[16px] font-bold rounded-xl border border-white/10 bg-[#161b22] text-white hover:bg-[#1f242c] transition-colors w-full sm:w-auto"
            >
              Download Brochure
            </button>
          </div>

          <p className="text-[13px] text-gray-500 font-medium">
            No application fee &bull; Limited to 60 seats per cohort &bull; Results in 48 hours
          </p>
        </div>
      </section>

      {/* Apply Popup */}
      {showPopup && (
        <AdvancedApplyPopup
          onClose={() => setShowPopup(false)}
          initialDomain="Software Developer"
        />
      )}

      {/* Floating Sticky Navigation Bar */}
      <FloatingNav onApplyClick={() => setShowPopup(true)} />
    </div>
  );
};

export default SoftwareDeveloper;