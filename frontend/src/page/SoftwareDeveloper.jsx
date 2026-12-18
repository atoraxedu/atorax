import React, { useState, useEffect, useRef } from "react";
import { Helmet } from "react-helmet-async";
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
import MncReviews from "../Components/MncReviews";
import Certification from "./AdvanceCourse/Components/Certification";
import MeetYourMentors from "../Components/MeetYourMentors";
import { courseMentors } from "../data/courseMentors";
import PaymentPlanWidget from "../Components/PaymentPlanWidget";
import SoftwareDeveloperSeoContent, { programmeSummaryRows } from "../Components/SoftwareDeveloperSeoContent";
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
    exp: "Graduates & Beginners",
    title: "Graduates and Beginners",
    desc: "Start with coding basics, OOP, DSA and databases to build a strong foundation in software development.",
    benefits: [
      "Master Java and Python syntax, variables, loops, functions, and OOP",
      "Build problem-solving skills with Arrays, Linked Lists, Trees, Graphs, and Recursion",
      "Learn SQL, NoSQL, and MongoDB with real-world database use cases",
    ],
    quote: "Strong Software Development Courses always begin with clear coding fundamentals and step-by-step practice.",
    image: alumni1,
  },
  {
    exp: "1–3 Years Experience",
    title: "Professionals with 1–3 Years of Experience",
    desc: "Add microservices, cloud deployment, full-stack integration, and modern AI engineering skills.",
    benefits: [
      "Build React & Next.js frontends integrated with Spring Boot & FastAPI REST APIs",
      "Deploy applications using AWS, Docker, Kubernetes, and GitHub Actions CI/CD",
      "Use GitHub Copilot, Cursor AI, Claude, OpenAI APIs, RAG, and LangChain",
    ],
    quote: "Online Software Engineering Courses should show how code moves from your laptop to the live web.",
    image: alumni2,
  },
  {
    exp: "Experienced Developers",
    title: "Experienced Developers",
    desc: "Focus on system design, scalable architecture, and real enterprise capstones to grow into senior roles.",
    benefits: [
      "Practise High-Level Design (HLD), Low-Level Design (LLD), and SOLID principles",
      "Lead architecture and sprint delivery across CRM, FinTech, Healthcare, EdTech, and AI capstones",
      "Prepare with 150+ coding problems and 10+ mock technical and HR interviews",
    ],
    quote: "Working developers can use Software Engineering Online Courses to grow into senior engineering and architecture roles.",
    image: alumni3,
  },
];

const softwarePhases = [
  {
    id: "sd-phase-1",
    phase: "PHASE 1",
    duration: "WEEKS 1–8",
    title: "Foundations",
    focusLabel: "CURRICULUM",
    focus: [
      "Java and Python: Code using syntax, variables, loops, and functions",
      "OOP: Classes, Inheritance, and Design Patterns",
      "DSA: Problem-solving using Arrays, Trees, Graphs, and Recursion",
      "Databases: Data storage and retrieval using SQL, NoSQL, and MongoDB",
      "Backend: Creating REST APIs using Spring Boot and FastAPI"
    ],
    application: "Employee Management System, Inventory Database, and E-Commerce Backend"
  },
  {
    id: "sd-phase-2",
    phase: "PHASE 2",
    duration: "WEEKS 9–12",
    title: "Full-Stack Development",
    focusLabel: "CURRICULUM",
    focus: [
      "React and Next.js: Build fast, modern interfaces",
      "JavaScript and TypeScript: Write clean, organised code",
      "Integration: Connect screens to backend APIs",
      "Authentication and RBAC: Control user access and roles",
      "Payment gateways: Add online payments to apps"
    ],
    application: "Netflix Clone and Learning Management System (LMS)"
  },
  {
    id: "sd-phase-3",
    phase: "PHASE 3",
    duration: "WEEKS 13–14",
    title: "Cloud and DevOps",
    focusLabel: "CURRICULUM",
    focus: [
      "AWS: Explore EC2, S3, RDS, and IAM",
      "Git and GitHub: Track changes and work in teams",
      "Docker and Kubernetes: Package and manage apps",
      "CI/CD: Automate builds with GitHub Actions"
    ],
    application: "Deploy a live cloud application beyond your laptop"
  },
  {
    id: "sd-phase-4",
    phase: "PHASE 4",
    duration: "WEEKS 15–16",
    title: "AI Engineering",
    focusLabel: "CURRICULUM",
    focus: [
      "AI coding tools: GitHub Copilot, Cursor AI, and Claude",
      "Prompt engineering: Write clear prompts for code tasks",
      "OpenAI APIs: Connect apps with AI services",
      "LLMs and vector databases: Learn embeddings and vector search",
      "RAG, agents, and LangChain: Build smart AI apps and verify every output"
    ],
    application: "AI Resume Analyzer and AI Interview Coach"
  },
  {
    id: "sd-phase-5",
    phase: "PHASE 5",
    duration: "WEEKS 17–20",
    title: "Industry Projects",
    focusLabel: "CURRICULUM",
    focus: [
      "Planning requirements and software architecture",
      "Building full-stack frontend and backend features",
      "Testing, fixing, and deploying the production app",
      "Teamwork workflows across CRM, FinTech, healthcare, EdTech, and AI recruitment"
    ],
    application: "Enterprise Capstone across CRM, FinTech, Healthcare, EdTech, or AI Recruitment"
  },
  {
    id: "sd-phase-6",
    phase: "PHASE 6",
    duration: "WEEKS 21–24",
    title: "Interview Preparation",
    focusLabel: "CURRICULUM",
    focus: [
      "Solve 150+ coding problems across key patterns",
      "Practise HLD, LLD, and SOLID principles",
      "Attend 10+ mock technical and HR interviews",
      "Improve your resume, GitHub, and LinkedIn profile"
    ],
    application: "Interview readiness for SDE & AI roles (selection depends on skills, performance, and employer)"
  }
];

const capstoneProjects = [
  { icon: TerminalSquare, title: "AI Recruitment Platform", desc: "Manage hiring with resume and profile management, resume screening, candidate ranking, and application tracking.", tools: ["Backend", "Databases", "OpenAI API"] },
  { icon: HeartPulse, title: "Healthcare Management System", desc: "Keep patient data in one place with patient records, appointment booking, and staff and user roles.", tools: ["Database Design", "Login", "RBAC"] },
  { icon: Users, title: "Enterprise CRM Platform", desc: "Help teams manage customers and sales with customer profiles, sales pipelines, reports, and dashboards.", tools: ["Full-Stack", "APIs", "Dashboards"] },
  { icon: DollarSign, title: "FinTech Loan System", desc: "Track loan requests and payments with loan forms, KYC records, and payment and loan status flows.", tools: ["Backend Logic", "Databases", "Payments"] },
  { icon: GraduationCap, title: "Learning Management System", desc: "Manage courses and learners with course setup, student enrolment, and role-based course access.", tools: ["React", "APIs", "Databases"] },
  { icon: BrainCircuit, title: "AI Document Search Platform", desc: "Find facts across many files with document upload, text processing, embeddings, and vector search.", tools: ["AI Apps", "Vector Search", "Retrieval"] },
];

const faqData = [
  { q: "1. Which Software Development Courses Are Best?", a: "Choose one that covers coding, DSA, databases, projects and interview prep. The best Software Development Courses also match your skills and goals." },
  { q: "2. What Is L1, L2, L3, L4 and L5 in Software Engineering?", a: "These levels show job seniority. Meanings differ by company. Good Software Engineering Courses help you prepare for them." },
  { q: "3. Is 3 Months Enough for Coding?", a: "Three months teach basics and small projects. Job-ready skills need more time. A full Online Software Engineering Course runs longer for this reason." },
  { q: "4. Is Coding a High-Paid Job?", a: "Coding can pay well. Pay depends on skills, role, city and company. Software Development Online Courses help you build skills employers value." },
  { q: "5. What Are the Best Online Software Development Courses for Beginners?", a: "Choose Online Software Development Courses that start with Java or Python. Look for guided projects and mentor support." },
  { q: "6. Can I Become a Developer Without a Computer Science Degree?", a: "Yes. Skills, projects and steady practice matter. Employers also check your portfolio. Software Engineering Online Courses can help you build both." },
  { q: "7. Which Programming Language Should I Learn First?", a: "Python is easy to read, so it is a good start. Java is great for learning OOP. A good Software Development Course Online often starts with one of these." },
  { q: "8. Do Software Development Programmes Include Real Projects?", a: "Some do. A good Online Software Engineering Course includes real projects. Atorax offers six projects in recruitment, healthcare, CRM, FinTech, education and AI search." },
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
      <Helmet>
        <title>Software Development Courses Online | Software Developer with AI | Atorax</title>
        <meta
          name="description"
          content="Atorax offers a 24-week online Software Developer with AI programme. Learn coding, full-stack skills, cloud tools, and AI with 120+ live hours, 6 capstone projects, and 1-year interview support."
        />
        <meta
          name="keywords"
          content="Software Engineering Online Courses, Online Software Engineering Courses, Online Software Development Courses, Software Engineering Courses, Software Development Online Courses, Software Development Courses, Software Developer Course Online, Software Development Course Online, Online Software Engineering Course"
        />
        <link rel="canonical" href="https://www.atorax.com/SoftwareDeveloper" />
      </Helmet>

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
            style={{ fontSize: "clamp(34px, 4.8vw, 58px)" }}
          >
            Build Job-Ready Skills with Software Development Courses
          </h1>

          {/* Subtitle */}
          <p className="text-[14.5px] sm:text-[16px] text-zinc-300 max-w-[700px] leading-[1.65] font-normal mb-5 px-2">
            Atorax offers a <strong className="text-white font-semibold">24-week</strong> online Software Developer with AI programme. Learn coding, full-stack skills, cloud tools, and AI in live classes with six capstone projects, senior engineer mentorship, and 1-year interview support. Call{" "}
            <a href="tel:+919686398362" className="text-white font-semibold underline underline-offset-2">
              +91 9686398362
            </a>{" "}
            to begin today.
          </p>

          <p className="text-xs sm:text-sm font-semibold text-[#00D2A8] tracking-wide mb-10 px-2">
            From ₹20,000 to reserve &bull; ₹1,11,999 + 18% GST total &bull; 24 weeks &bull; 120+ live hours &bull; Live online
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
                Who Can Join
              </span>
              <h2 className="text-3xl md:text-[44px] font-black sd-font-outfit text-white tracking-tight leading-tight">
                Who Can Join These Software Development Courses?
              </h2>
              <p className="text-gray-400 text-lg mt-3">
                The programme suits learners at every stage — from graduates to experienced developers.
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
              Tools &amp; Technologies in the Software Development Courses
            </h2>
            <p className="text-gray-400 text-lg">Work with Java, Python, React, Next.js, Spring Boot, FastAPI, AWS, Docker, Kubernetes, and AI tools</p>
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
        title="Complete 24-Week Software Development Course Curriculum"
        accentColor="text-[#6366f1]"
        bgColor="bg-[#0B0F13]"
        cardBgColor="bg-[#12161A]"
      />

      {/* PROJECTS */}
      <section id="projects" className="py-24 px-6 bg-[#050505] border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-block bg-[#6366f1]/15 text-[#818cf8] font-extrabold text-xs uppercase tracking-[1.5px] px-5 py-2 rounded-full mb-5">
              Projects
            </span>
            <h2 className="text-3xl md:text-[44px] font-black sd-font-outfit text-white tracking-tight">
              Six Hands-On Projects You Will Build
            </h2>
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
                    {project.tools.map((t) => (
                      <span key={t} className="text-xs font-semibold bg-white/5 border border-white/10 text-zinc-300 px-3 py-1.5 rounded-lg">
                        {t}
                      </span>
                    ))}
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



      {/* MEET YOUR MENTORS */}
      <MeetYourMentors mentorsData={courseMentors.SoftwareDeveloper} />

      {/* SOFTWARE DEVELOPER ALUMNI REVIEWS */}
      <MncReviews domain="SoftwareDeveloper" />

      {/* FULL SEO PROGRAMME OVERVIEW, TOOLS, BENEFITS & CAREER ROLES */}
      <SoftwareDeveloperSeoContent onOpenModal={() => setShowPopup(true)} />

      {/* PRICING */}
      <section className="py-24 px-6 bg-[#0B0F13] border-t border-white/5" id="pricing">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block bg-[#6366f1]/15 text-[#818cf8] font-extrabold text-[11px] uppercase tracking-[1.5px] px-5 py-2 rounded-full mb-5">
              Programme Duration &amp; Fee
            </span>
            <h2 className="text-3xl md:text-[44px] font-black text-white tracking-tight mb-3">
              Software Developer with AI — 24 Weeks
            </h2>
            <p className="text-gray-400 text-lg">Compare the fee and class details of Online Software Development Courses before you apply.</p>
          </div>

          <div className="max-w-3xl mx-auto mb-12 overflow-x-auto rounded-2xl border border-white/10 bg-[#0A0D12]">
            <table className="w-full table-fixed text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-white/10 text-gray-300 bg-white/[0.03]">
                  <th className="w-1/2 p-4 font-semibold">Programme Detail</th>
                  <th className="w-1/2 p-4 font-semibold">Information</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {programmeSummaryRows.map((row) => (
                  <tr key={row.label}>
                    <td className="w-1/2 p-4 font-semibold text-white">{row.label}</td>
                    <td className="w-1/2 p-4 text-gray-300">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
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
              <div key={i} className="sd-card" style={{ padding: "0" }}>
                <button
                  type="button"
                  aria-expanded={openFaqIdx === i}
                  onClick={() => setOpenFaqIdx(openFaqIdx === i ? null : i)}
                  style={{ width: "100%", textAlign: "left", background: "transparent", border: "none", padding: "20px 24px", display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer" }}
                >
                  <h4 style={{ fontWeight: 700, color: "var(--text)", fontSize: "16px", margin: 0 }}>{faq.q}</h4>
                  <ChevronDown size={18} style={{ color: "#64748b", transform: openFaqIdx === i ? "rotate(180deg)" : "none", transition: "transform 0.3s", flexShrink: 0 }} />
                </button>
                {openFaqIdx === i && (
                  <div style={{ padding: "0 24px 20px", color: "#94a3b8", fontSize: "15px", lineHeight: 1.7 }}>{faq.a}</div>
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

          <h2 className="text-4xl md:text-[60px] leading-[1.1] font-black text-white tracking-tight mb-6 sd-font-outfit">
            Start Your Software Development<br />
            <span className="text-[#818cf8]">Career with Atorax</span>
          </h2>

          <p className="text-gray-400 text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
            Take the next step in your tech career. Atorax Software Development Courses help you learn to code, build full-stack apps and use AI in the 24-week plan.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8 w-full sm:w-auto">
            <div onClick={() => setShowPopup(true)} className="w-full sm:w-auto cursor-pointer">
              <div className="px-8 py-4 text-[16px] rounded-xl bg-[#6366f1] hover:bg-[#4f46e5] text-white font-bold flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(99,102,241,0.3)] w-full">
                Apply Now <ArrowRight size={18} />
              </div>
            </div>
            <button
              onClick={() => setShowPopup(true)}
              className="px-8 py-4 text-[16px] font-bold rounded-xl border border-white/10 bg-[#161b22] text-white hover:bg-[#1f242c] transition-colors w-full sm:w-auto cursor-pointer"
            >
              Request a Callback
            </button>
          </div>

          <p className="text-[13px] text-gray-500 font-medium">
            Call +91 9686398362 &bull; 120+ Live Engineering Classes &bull; 1-Year Interview Support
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