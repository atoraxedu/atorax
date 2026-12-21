import PaymentPlanWidget from "../Components/PaymentPlanWidget";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  ChevronDown, CheckCircle2, TerminalSquare, Network, BrainCircuit,
  ShieldCheck, Workflow, Layers, ArrowRight,
  Briefcase, TrendingUp, Landmark, Code2, Database, Layout, Smartphone, Cloud
} from "lucide-react";
import AdvancedApplyPopup from "../Components/AdvancedApplyPopup";
import PremiumCurriculum from "../Components/PremiumCurriculum";
import ProgramStatsBar from "../Components/ProgramStatsBar";
import Certification from "./AdvanceCourse/Components/Certification";
import ApplyNowButton from "./AdvanceCourse/Components/ApplyNowButton";
import MeetYourMentors from "../Components/MeetYourMentors";
import AuthorityMarquee from "../Components/AuthorityMarquee";
import MncReviews from "../Components/MncReviews";
import FloatingNav from "../Components/FloatingNav";
import { Helmet } from "react-helmet-async";
import AIFullStackSeoContent, { aiFullStackSummaryRows } from "../Components/AIFullStackSeoContent";
import "./AIFullStack.css"; // Silver scoped CSS

// We reuse the career path images
import careerPath0 from "../assets/career_path_0_2.png";
import careerPath1 from "../assets/career_path_2_6.png";
import careerPath2 from "../assets/career_path_6_10.png";

/* ─── Static Data ─── */
const trustStats = [
  { value: "16 Weeks", label: "Duration (8–10 hrs/week)" },
  { value: "10 Guaranteed Calls", label: "Interview Call Opportunities" },
  { value: "8+ Projects", label: "Hands-on Practice" },
  { value: "AI Integration", label: "Core Focus" },
];

const fullStackMentors = [
  {
    id: 1,
    name: "Aditya Verma",
    role: "Lead Full Stack Engineer",
    company: "InnovateTech",
    bio: "Aditya brings 8+ years of experience in React, Next.js, TypeScript and scalable cloud deployments, mentoring learners on full-stack architecture and production workflows.",
    rating: "4.9",
    reviews: "Highly recommended",
    image: "/newimages/piece_89.png",
  },
  {
    id: 2,
    name: "Dr. Rhea Mukherjee",
    role: "Principal AI Integration Engineer",
    company: "NovaMind Labs",
    bio: "Dr. Rhea Mukherjee specialises in integrating OpenAI and Gemini APIs, prompt workflows and safe AI features into production SaaS applications.",
    rating: "4.9",
    reviews: "Excellent reviews",
    image: "/newimages/piece_87.png",
  },
  {
    id: 3,
    name: "Karthik Subramanian",
    role: "Senior Backend & Cloud Architect",
    company: "Atorax",
    bio: "Karthik leads backend systems with Node.js, PostgreSQL, Prisma, Docker and AWS CI/CD pipelines, guiding learners from REST APIs to live deployment.",
    rating: "5.0",
    reviews: "Top rated mentor",
    image: "/newimages/piece_88.png",
  },
];


const toolsList = [
  { name: "Python", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
  { name: "TypeScript", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
  { name: "React", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { name: "Next.js", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg", invert: true },
  { name: "Node.js", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
  { name: "PostgreSQL", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
  { name: "OpenAI", img: "https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg", invert: true },
  { name: "AWS", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg", invert: true },
  { name: "Docker", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
];

const careerPaths = [
  {
    exp: "0–2 Years",
    title: "Junior Full Stack Developers",
    desc: "Build a rock-solid foundation in modern web architecture. Transition from basic HTML/CSS to robust React and Node.js applications.",
    benefits: [
      "Master React, Next.js, Tailwind CSS, and DOM Manipulation",
      "Build production-grade REST APIs with Node.js and Express",
      "Deploy full-stack applications with databases (MongoDB/PostgreSQL)"
    ],
    quote: "I want to stop doing tutorials and start building and deploying real applications like a professional.",
    image: careerPath0,
  },
  {
    exp: "2–6 Years",
    title: "Senior AI & Full Stack Engineers",
    desc: "Level up your engineering by integrating powerful AI models into applications, handling complex states, and building scalable systems.",
    benefits: [
      "Integrate OpenAI, Gemini, and Prompt Engineering into applications",
      "Design complex database architectures with Prisma ORM",
      "Implement robust Authentication, Security, and CI/CD pipelines"
    ],
    quote: "I need to master AI integration and build complex SaaS products to reach the senior engineering level.",
    image: careerPath1,
  },
  {
    exp: "6–10+ Years",
    title: "Software Architects & Tech Leads",
    desc: "Learn to design highly scalable enterprise architectures, lead development teams, and oversee production deployments.",
    benefits: [
      "Enterprise System Design, Microservices, and Infrastructure",
      "Leading cross-functional full stack development teams",
      "Deploying scalable infrastructure with Docker and AWS"
    ],
    quote: "My focus is entirely on system architecture, security, and leading teams to build scalable enterprise platforms.",
    image: careerPath2,
  },
];

const sdPhases = [
  {
    id: "phase-1",
    phase: "PHASE 1",
    duration: "WEEKS 1–4",
    title: "Frontend Engineering",
    focusLabel: "CURRICULUM",
    focus: [
      "HTML5 and CSS: Structure pages with Flexbox, Grid and responsive layouts",
      "JavaScript: Use ES6+, DOM, Fetch and async code",
      "React: Build components with state, Hooks and Router",
      "Next.js and Tailwind CSS: Create fast pages and login screens"
    ],
    application: "Projects: Responsive business website, React task manager and SaaS dashboard"
  },
  {
    id: "phase-2",
    phase: "PHASE 2",
    duration: "WEEKS 5–8",
    title: "Backend, AI and DevOps",
    focusLabel: "CURRICULUM",
    focus: [
      "Node.js, Express & Python AI services: Create servers and REST APIs",
      "Databases: Store data in MongoDB and PostgreSQL with Prisma",
      "Security & AI APIs: Set up login, safe access, OpenAI and Gemini",
      "AI tools & DevOps: Cursor AI, GitHub Copilot, Docker, CI/CD and system design basics"
    ],
    application: "Projects: A full-stack CRM, a REST API project and an AI business assistant"
  },
  {
    id: "phase-3",
    phase: "PHASE 3",
    duration: "WEEKS 9–12",
    title: "Industry Capstone Projects",
    focusLabel: "CURRICULUM",
    focus: [
      "E-commerce platform: Login, cart, payments, admin panel and database work",
      "AI SaaS application: Chatbot, content generation and subscriptions",
      "Enterprise system: CRM, user roles and analytics",
      "Industry capstone: Planning, building and deploying an end-to-end app"
    ],
    application: "Bring your skills together in bigger end-to-end apps with real-world workflows."
  },
  {
    id: "phase-4",
    phase: "PHASE 4",
    duration: "WEEKS 13–16",
    title: "Career and Interview Preparation",
    focusLabel: "CURRICULUM",
    focus: [
      "Improve your resume, GitHub profile and LinkedIn page",
      "Solve 100+ LeetCode problems",
      "Prepare for frontend, backend and system design interviews",
      "Attend mock technical interviews & get referral guidance and job outreach support"
    ],
    application: "Practise explaining your project choices and data flow with real interview readiness."
  }
];

const capstoneProjects = [
  { icon: Layout, title: "Responsive Business Website", desc: "Build a pixel-perfect, highly responsive marketing website using semantic HTML and CSS Grid.", tools: ["HTML5", "CSS3", "Flexbox"] },
  { icon: Smartphone, title: "React Task Management", desc: "A robust Kanban-style task management app utilizing React state management and hooks.", tools: ["React", "Hooks", "Vite"] },
  { icon: Database, title: "Full Stack CRM System", desc: "Develop a CRM connecting a Next.js frontend to a secure Node.js and PostgreSQL backend.", tools: ["Next.js", "Node", "PostgreSQL"] },
  { icon: Cloud, title: "E-Commerce Platform", desc: "End-to-end shopping platform with product management, cart logic, and secure payment flow.", tools: ["React", "Express", "MongoDB"] },
  { icon: TerminalSquare, title: "AI Business Assistant", desc: "Integrate OpenAI/Gemini APIs to build an intelligent assistant that automates user workflows.", tools: ["OpenAI", "Node", "APIs"] },
  { icon: BrainCircuit, title: "AI SaaS Product", desc: "Launch an AI-powered content generator with subscription models and a prompt library.", tools: ["Next.js", "Tailwind", "Stripe"] },
];

const faqData = [
  { q: "1. Which Course Is Best for Full Stack Web Development?", a: "Pick a Full Stack Developer Course that covers frontend, backend, databases, APIs, deployment and projects. The Full Stack Web Development Course at Atorax also adds AI integration." },
  { q: "2. What Is the Salary of a Full Stack Developer in India?", a: "Pay depends on skills, role, company, city and experience. A Full Stack Web Development Course builds skills but cannot promise a salary." },
  { q: "3. Can I Learn Full Stack in 3 Months?", a: "You can learn the basics and build a small app in three months. Job-ready skills take longer. Treat a Full Stack Developer Course Online as structured learning, not an instant job promise." },
  { q: "4. Is Full Stack Development Difficult?", a: "It can feel hard at first because you learn two sides of an app. Small topics and regular projects make it easier. A good Full Stack Web Developer Course breaks the work into clear steps." },
  { q: "5. Do I Need Coding Experience to Join?", a: "Basic coding helps, but beginners can start with the fundamentals. Confirm the entry rules and ask about a skill check. Even great Full Stack Developer Training needs practice outside class." },
  { q: "6. What Projects Should a Beginner Build?", a: "Start with a responsive website, task manager or dashboard. Then build a CRM or e-commerce site. Every Full Stack Development Course should include a UI, backend and database project." },
  { q: "7. What Should I Check Before Choosing a Course?", a: "Check the curriculum, mentors, live format, project depth and interview prep. Also check the fee, recordings and placement terms. Compare each Full Stack Web Developer Course on these points." },
  { q: "8. Can I Study While Working?", a: "Yes, if the class timings and workload fit your day. Online learning removes travel. Compare each Full Stack Web Development Online Course by weekly hours and deadlines." },
  { q: "9. Does Atorax Provide Placement Support?", a: "Yes. Atorax lists placement help, mock interviews and 10 guaranteed interview calls. These depend on eligibility and partner availability. The Full Stack Web Development Course page explains the terms." },
];

const AIFullStack = () => {
  const [openFaqIdx, setOpenFaqIdx] = useState(null);
  const [showPopup, setShowPopup] = useState(false);
  const [activeCareerPath, setActiveCareerPath] = useState(0);
  const [isCareerPathHovered, setIsCareerPathHovered] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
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
        <title>Full Stack Web Development Course | Atorax 16-Week Online Program</title>
        <meta
          name="description"
          content="Atorax offers a 16-week Full Stack Web Development Course for learners in India. Learn React, Node.js, Next.js, databases, APIs, and AI tools with live classes and mentor support."
        />
        <meta
          name="keywords"
          content="Full Stack Developer Course, Full Stack Development Course, Full Stack Web Development Course, Full Stack Developer Course Online, Full Stack Web Developer Course, Full Stack Web Development Online Course, Full Stack Developer Training"
        />
        <link rel="canonical" href="https://www.atorax.com/AIFullStack" />
      </Helmet>
      <FloatingNav />
      {/* ============================================================
          1. HERO
          ============================================================ */}
      <section id="overview" className="relative min-h-[100vh] flex flex-col items-center justify-center pt-32 pb-24 px-6 overflow-hidden bg-black">

        {/* 1. Full-Bleed Minimalist Dark Background */}
        <div className="absolute inset-0 z-0 bg-[#050505]">
          {/* High-tech Grid Pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.07)_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none" />

          {/* Vignette Mask */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.2)_0%,rgba(0,0,0,0.95)_100%)] pointer-events-none" />

          {/* Bright Glowing Silver Orbs for Depth */}
          <div
            className="absolute top-[5%] left-[20%] w-[500px] h-[500px] bg-slate-300/15 blur-[120px] rounded-full pointer-events-none mix-blend-screen"
          />
          <div
            className="absolute bottom-[10%] right-[15%] w-[600px] h-[600px] bg-white/10 blur-[150px] rounded-full pointer-events-none mix-blend-screen"
            style={{ animationDelay: '1s' }}
          />
        </div>

        {/* 2. Floating God-Tier Hero Content */}
        <div className="relative z-10 w-full max-w-[1200px] mx-auto flex flex-col items-center text-center mt-[-8vh]">
          {/* Premium Glass Badge */}
          <div
            className="mb-10 inline-flex items-center gap-3 px-6 py-2.5 rounded-full text-[11px] font-bold tracking-[0.25em] uppercase border border-slate-600/30 bg-slate-800/20 backdrop-blur-2xl text-slate-300 shadow-[0_10px_40px_rgba(255,255,255,0.05)]"
          >
            <div className="relative flex items-center justify-center w-2 h-2">
              <span className="absolute w-2 h-2 rounded-full bg-slate-300 opacity-100" />
              <span className="absolute w-4 h-4 rounded-full bg-slate-100/40 animate-ping" />
            </div>
            16-Week Full Stack Web Development Course
          </div>

          {/* Epic Metallic Typography */}
          <h1
            className="font-black ag-font-outfit mb-8 leading-[1.05] tracking-tight max-w-5xl"
            style={{ fontSize: "clamp(38px, 6.5vw, 84px)" }}
          >
            <span className="block text-transparent bg-clip-text bg-gradient-to-b from-white via-slate-300 to-slate-500 pb-2">
              Build Job-Ready Skills with Atorax
            </span>
            <span className="relative inline-block mt-2">
              <span className="relative text-transparent bg-clip-text bg-gradient-to-r from-slate-100 via-white to-slate-400 drop-shadow-md">
                Full Stack Web Development Course
              </span>
            </span>
          </h1>

          {/* Subtitle */}
          <p
            className="text-base md:text-[20px] text-slate-300 mb-6 max-w-3xl leading-relaxed font-medium px-4"
          >
            Learn React, Node.js, Next.js, databases, APIs and AI integration in a 16-week live online programme. Build 8+ portfolio projects with mentor support and interview preparation.
          </p>

          <div className="flex flex-wrap justify-center gap-2.5 mb-10 px-4 max-w-3xl">
            {[
              "From ₹10,000 to reserve",
              "₹45,999 + 18% GST total",
              "16 weeks · 8–10 hrs/week",
              "100% Live online",
            ].map((chip) => (
              <span
                key={chip}
                className="px-3.5 py-1.5 rounded-full text-xs md:text-sm font-semibold text-emerald-300 bg-emerald-500/10 border border-emerald-500/30 whitespace-nowrap"
              >
                {chip}
              </span>
            ))}
          </div>

          {/* Hyper-Premium Interactive Elements */}
          <div className="flex flex-col items-center gap-12 px-4">
            <div className="flex flex-wrap justify-center gap-4 md:gap-6">

              {/* Spinning Conic Gradient Button */}
              <div className="relative group rounded-full p-[2px] overflow-hidden shadow-[0_0_30px_rgba(255,255,255,0.1)] hover:shadow-[0_0_50px_rgba(255,255,255,0.2)] transition-shadow duration-500">
                <div className="absolute inset-0 bg-[conic-gradient(from_0deg,transparent_0_240deg,rgba(255,255,255,0.8)_360deg)] animate-[spin_3s_linear_infinite] opacity-100" />
                <div className="absolute inset-0 bg-slate-500/20 backdrop-blur-md" />
                <div className="relative">
                  <ApplyNowButton
                    courseValue="Full Stack Development + AI"
                    className="!px-10 !py-4 !text-[15px] !rounded-full !bg-black hover:!bg-[#0a0a0a] transition-colors backdrop-blur-2xl text-white font-black tracking-wide"
                    label="Apply Now"
                  />
                </div>
              </div>

              {/* Request a Callback */}
              <button
                onClick={() => setShowPopup(true)}
                className="px-8 py-4 text-[15px] font-black tracking-wide rounded-full border border-emerald-500/50 bg-emerald-500/10 backdrop-blur-2xl text-emerald-300 hover:bg-emerald-500/20 hover:border-emerald-400 transition-all shadow-[0_10px_30px_rgba(0,0,0,0.5)] cursor-pointer"
              >
                Request a Callback
              </button>

              {/* View Curriculum */}
              <a
                href="#curriculum"
                className="px-8 py-4 text-[15px] font-black tracking-wide rounded-full border border-slate-600 bg-white/5 backdrop-blur-2xl text-slate-300 hover:bg-white/10 hover:border-slate-400 transition-all shadow-[0_10px_30px_rgba(0,0,0,0.5)] inline-flex items-center justify-center"
              >
                View Curriculum
              </a>
            </div>

            {/* Ice White Placement Banner */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="mt-10 mx-auto w-fit bg-[#111] rounded-[16px] py-3 px-8 md:px-14 flex flex-col md:flex-row items-center gap-8 md:gap-20 shadow-2xl border border-slate-800"
            >
              {/* Placements */}
              <div className="flex items-center gap-3 text-left">
                <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center shadow-inner shrink-0 border border-slate-700">
                  <Briefcase className="text-white" size={18} strokeWidth={2.5} />
                </div>
                <div className="flex flex-col justify-center">
                  <p className="text-slate-400 text-xs font-bold mb-0.5">Alumni Placed</p>
                  <p className="text-white text-[20px] font-bold leading-none">1,100+*</p>
                </div>
              </div>

              {/* Separator */}
              <div className="hidden md:block w-px h-10 bg-slate-800"></div>

              {/* Salary Hike */}
              <div className="flex items-center gap-3 text-left">
                <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center shadow-inner shrink-0 border border-slate-700">
                  <TrendingUp className="text-white" size={18} strokeWidth={2.5} />
                </div>
                <div className="flex flex-col justify-center">
                  <p className="text-slate-400 text-xs font-bold mb-0.5">Salary Hike</p>
                  <p className="text-white text-[18px] font-bold leading-[1.1]">Up to <br /> 350%*</p>
                </div>
              </div>

              {/* Separator */}
              <div className="hidden md:block w-px h-10 bg-slate-800"></div>

              {/* ROI */}
              <div className="flex items-center gap-3 text-left">
                <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center shadow-inner shrink-0 border border-slate-700">
                  <Landmark className="text-white" size={18} strokeWidth={2.5} />
                </div>
                <div className="flex flex-col justify-center">
                  <p className="text-slate-400 text-xs font-bold mb-0.5">Estimated ROI</p>
                  <p className="text-white text-[20px] font-bold leading-none">10x to 20x*</p>
                </div>
              </div>
            </motion.div>

            <p className="text-xs text-slate-400 max-w-xl">
              *Historical alumni outcomes vary by prior experience, portfolio quality and interview performance. Interview calls are not job guarantees.
            </p>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <ProgramStatsBar stats={trustStats} labelColor="text-white" />

      {/* COLLABORATION COMPANY MARQUEE */}
      <AuthorityMarquee theme="dark" />
      <MncReviews domain="AIFullStack" />

      {/* CAREER TRACKS */}
      <section id="paths" className="py-12 md:py-24 px-6 bg-[#0a0a0a] border-t border-slate-900">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-block bg-slate-800 text-white border border-slate-700 font-extrabold text-xs uppercase tracking-[1.5px] px-5 py-2 rounded-full mb-5">
              Career Tracks
            </span>
            <h2 className="text-3xl md:text-[44px] font-black ag-font-outfit text-white tracking-tight leading-tight">
              Find the right track for your role
            </h2>
            <p className="text-slate-400 text-lg mt-3">
              A dedicated software engineering track for every stage of your career.
            </p>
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
                    className={`border rounded-2xl overflow-hidden transition-all duration-300 cursor-pointer ${isActive ? "border-slate-600 bg-slate-900/50" : "border-slate-800 bg-[#111] hover:border-slate-700"
                      }`}
                    onClick={() => setActiveCareerPath(idx)}
                  >
                    <div className="p-6">
                      <div className="flex justify-between items-center mb-3">
                        <span className="bg-slate-800 text-white border border-slate-700 text-[11px] font-bold px-3 py-1 rounded">
                          {path.exp}
                        </span>
                        <ChevronDown
                          size={18}
                          className={`text-slate-500 transition-transform duration-300 ${isActive ? "rotate-180 text-white" : ""}`}
                        />
                      </div>
                      <h3 className="text-lg font-bold text-white">{path.title}</h3>

                      <div
                        className={`transition-all duration-500 ease-in-out overflow-hidden`}
                        style={{ maxHeight: isActive ? '500px' : '0px', opacity: isActive ? 1 : 0 }}
                      >
                        <p className="text-slate-400 text-sm leading-relaxed mt-3 mb-5">{path.desc}</p>
                        <div className="pt-5 border-t border-slate-800">
                          <h4 className="text-white font-bold text-sm mb-3">What you'll gain</h4>
                          <ul className="flex flex-col gap-2.5">
                            {path.benefits.map((b, i) => (
                              <li key={i} className="flex items-start gap-2.5 text-slate-400 text-sm">
                                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-white shrink-0" />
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
            <div className="relative rounded-2xl overflow-hidden h-[400px] lg:h-auto border border-slate-800 grayscale">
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
                    <p className="text-white text-base md:text-lg font-medium leading-relaxed italic border-l-4 border-white pl-5 drop-shadow-lg">
                      "{path.quote}"
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CURRICULUM */}
      <PremiumCurriculum
        phases={sdPhases}
        title="16-Weeks Engineering Roadmap"
        accentColor="text-white"
        bgColor="bg-black"
        cardBgColor="bg-[#0f0f0f]"
      />

      {/* PROJECTS */}
      <section id="projects" className="py-12 md:py-24 px-6 bg-[#0a0a0a] border-t border-slate-900">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-block bg-slate-800 text-white border border-slate-700 font-extrabold text-xs uppercase tracking-[1.5px] px-5 py-2 rounded-full mb-5">
              Projects
            </span>
            <h2 className="text-3xl md:text-[44px] font-black ag-font-outfit text-white tracking-tight">
              Flagship Engineering Portfolios
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {capstoneProjects.map((project, i) => (
              <div
                key={i}
                className="glass-panel rounded-[28px] p-8 relative overflow-hidden group cursor-pointer border border-slate-800 hover:border-slate-500 transition-all duration-500 min-h-[380px] flex flex-col bg-[#111]"
                onClick={() => setShowPopup(true)}
              >
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent z-0 pointer-events-none"></div>

                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex justify-between items-start mb-8">
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-black border border-slate-700 text-white shadow-[0_0_20px_rgba(255,255,255,0.05)] group-hover:scale-110 transition-transform duration-500">
                      {React.createElement(project.icon, {
                        size: 24,
                        className: "text-slate-400 group-hover:text-white transition-colors duration-500",
                        strokeWidth: 1.5,
                      })}
                    </div>
                    <span className="text-[11px] font-bold text-white bg-slate-800 px-3 py-1.5 rounded-full border border-slate-700 backdrop-blur-md">Software Project</span>
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-4 leading-tight group-hover:text-slate-300 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-slate-400 text-sm leading-relaxed mb-8 flex-grow">
                    {project.desc}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-8 mt-auto">
                    {project.tools.map((t) => (
                      <span key={t} className="text-xs font-semibold bg-black border border-slate-700 text-slate-300 px-3 py-1.5 rounded-lg">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center text-sm font-bold text-white group-hover:translate-x-2 transition-transform duration-300 pt-4 border-t border-slate-800">
                    View Project Details <ArrowRight size={16} className="ml-2 text-slate-400 group-hover:text-white transition-colors" />
                  </div>
                </div>
              </div>
            ))}

            {/* 7th card: Clean CTA */}
            <div className="bg-gradient-to-br from-slate-900 to-black border border-slate-700 rounded-3xl p-8 flex flex-col items-center justify-center text-center transition-all duration-500 hover:border-slate-500">
              <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mb-6 border border-slate-700">
                <Layers size={28} className="text-white" />
              </div>
              <h3 className="text-3xl font-black text-white mb-4 leading-tight ag-font-outfit">
                Enterprise<br />Architecture
              </h3>
              <p className="text-slate-400 text-[15px] mb-8 max-w-[240px] leading-relaxed">
                Build 8 comprehensive portfolios incorporating Next.js, Node, and AI capabilities.
              </p>
              <button
                onClick={() => setShowPopup(true)}
                className="bg-white hover:bg-slate-200 text-black font-bold py-3.5 px-8 rounded-full transition-all duration-300 flex items-center gap-2 shadow-[0_4px_14px_rgba(255,255,255,0.2)] hover:shadow-[0_6px_20px_rgba(255,255,255,0.4)] hover:-translate-y-0.5"
              >
                Start Engineering <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CERTIFICATION */}
      <section className="py-12 md:py-24 px-6 bg-black">
        <div className="max-w-6xl mx-auto">
          <Certification />
        </div>
      </section>


      {/* TOOLS & TECHNOLOGIES */}
      <section id="tools" className="py-12 md:py-24 px-6 bg-[#0a0a0a] border-t border-slate-900">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block bg-[#10b981]/15 text-[#10b981] font-extrabold text-[11px] uppercase tracking-[1.5px] px-5 py-2 rounded-full mb-5">
              Tech Stack
            </span>
            <h2 className="text-3xl md:text-[40px] font-black ag-font-outfit text-white tracking-tight mb-3">
              Tools &amp; Technologies
            </h2>
            <p className="text-slate-400 text-lg">Master the modern AI &amp; Web development stack</p>
          </div>

          <div className="grid grid-cols-3 sm:flex sm:flex-wrap justify-items-center sm:justify-center gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10">
            {toolsList.map((tool, i) => (
              <div
                key={i}
                className="flex flex-col items-center gap-3 w-[90px] group cursor-default"
              >
                <div
                  className="w-16 h-16 bg-[#000000] rounded-2xl flex items-center justify-center overflow-hidden border border-slate-900 transition-all duration-300 group-hover:scale-110 group-hover:border-[#10b981]/50 group-hover:shadow-[0_0_20px_rgba(16,185,129,0.25)]"
                >
                  {tool.img ? (
                    <img src={tool.img} alt={tool.name} className={`w-9 h-9 object-contain ${tool.invert ? "invert opacity-80" : ""}`} />
                  ) : (
                    <span className="text-sm font-bold text-slate-400">{tool.name.substring(0, 2)}</span>
                  )}
                </div>
                <span className="text-[10px] font-bold text-slate-400 tracking-widest text-center leading-tight uppercase group-hover:text-[#10b981] transition-colors">
                  {tool.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MEET YOUR MENTORS */}
      <MeetYourMentors mentorsData={fullStackMentors} />

      {/* SEO CONTENT SECTIONS */}
      <AIFullStackSeoContent onOpenModal={() => setShowPopup(true)} />

      {/* PRICING */}
      <section className="py-12 md:py-24 px-6 bg-[#0a0a0a] border-t border-white/5" id="pricing">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-block bg-[#10b981]/15 text-[#10b981] font-extrabold text-[11px] uppercase tracking-[1.5px] px-5 py-2 rounded-full mb-5">
              Programme Format, Support and Fee
            </span>
            <h2 className="text-3xl md:text-[44px] font-black text-white tracking-tight mb-3">
              Invest in your future
            </h2>
            <p className="text-gray-400 text-base md:text-lg leading-relaxed">
              The Full Stack Web Development Course runs for 16 weeks with 100% live interactive classes.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#050505] max-w-4xl mx-auto mb-10">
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
                {aiFullStackSummaryRows.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                    <td className="w-1/2 py-4 px-6 font-bold text-white">{row.label}</td>
                    <td className="w-1/2 py-4 px-6 text-gray-300">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-center text-sm text-gray-400 max-w-3xl mx-auto mb-12 leading-relaxed">
            This Full Stack Development Course suits working learners too. Check batch timings, weekly workload and deadlines first. A Full Stack Developer Course Online needs steady time each week. Placement help depends on eligibility and partner availability. Interview calls are not job offers. Confirm payment terms with admissions.
          </p>

          <PaymentPlanWidget basePrice={45999} durationMonths={4} courseName="Full Stack Development + AI" themeColor="#10b981" />
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: "96px 24px", background: "var(--bg)", borderTop: "1px solid var(--border)" }}>
        <div style={{ maxWidth: "700px", margin: "0 auto" }}>
          <h2 className="ag-font-outfit" style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 900, color: "var(--text)", letterSpacing: "-0.02em", textAlign: "center", marginBottom: "48px" }}>Common Questions</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {faqData.map((faq, i) => (
              <div key={i} className="ag-card" style={{ padding: "0" }}>
                <button
                  type="button"
                  aria-expanded={openFaqIdx === i}
                  onClick={() => setOpenFaqIdx(openFaqIdx === i ? null : i)}
                  style={{ width: "100%", textAlign: "left", background: "transparent", border: "none", padding: "20px 24px", display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer" }}
                >
                  <h4 style={{ fontWeight: 700, color: "var(--text)", fontSize: "16px", margin: 0 }}>{faq.q}</h4>
                  <ChevronDown size={18} style={{ color: "#a1a1aa", transform: openFaqIdx === i ? "rotate(180deg)" : "none", transition: "transform 0.3s", flexShrink: 0 }} />
                </button>
                {openFaqIdx === i && (
                  <div style={{ padding: "0 24px 20px", color: "#a1a1aa", fontSize: "15px", lineHeight: 1.7 }}>{faq.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-24 px-6 bg-[#050505] border-t border-slate-900 relative overflow-hidden flex flex-col items-center text-center">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.05)_0%,transparent_70%)] pointer-events-none" />
        <div className="relative z-10 w-full max-w-4xl mx-auto flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] font-bold tracking-[0.1em] uppercase border border-slate-700 bg-slate-800 text-slate-300 mb-6">
            <span className="w-2 h-2 rounded-full bg-slate-300" />
            WHERE THE HUNGRY BUILD WHAT'S NEXT.
          </div>

          <h2 className="text-3xl md:text-[46px] leading-[1.2] font-black text-white tracking-tight mb-6 ag-font-outfit max-w-4xl mx-auto">
            Enrol in the Full Stack Web Development Course Today!
          </h2>

          <p className="text-slate-300 text-base md:text-lg mb-10 max-w-4xl mx-auto leading-relaxed">
            Build web skills and add AI features to your work. Explore the Full Stack Web Development Course and review the 16-week curriculum. A Full Stack Web Development Online Course like this gives you live classes, projects and career support. Join the Full Stack Web Development Course today.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8 w-full sm:w-auto">
            <div onClick={() => setShowPopup(true)} className="w-full sm:w-auto cursor-pointer">
              <div className="px-8 py-4 text-[16px] rounded-xl bg-white hover:bg-slate-200 text-black font-bold flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(255,255,255,0.1)] w-full">
                Apply Now <ArrowRight size={18} />
              </div>
            </div>
            <button
              onClick={() => setShowPopup(true)}
              className="px-8 py-4 text-[16px] font-bold rounded-xl border border-emerald-500/60 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20 transition-colors w-full sm:w-auto cursor-pointer"
            >
              Request a Callback
            </button>
            <button
              onClick={() => setShowPopup(true)}
              className="px-8 py-4 text-[16px] font-bold rounded-xl border border-slate-700 bg-[#111] text-white hover:bg-slate-800 transition-colors w-full sm:w-auto cursor-pointer"
            >
              Download Brochure
            </button>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-5 text-sm text-slate-400">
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

      {showPopup && <AdvancedApplyPopup onClose={() => setShowPopup(false)} initialDomain="Full Stack Development + AI" />}
    </div>
  );
};

export default AIFullStack;