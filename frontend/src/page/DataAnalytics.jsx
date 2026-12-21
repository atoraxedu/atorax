import PaymentPlanWidget from "../Components/PaymentPlanWidget";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  ChevronDown, CheckCircle2, TerminalSquare, Network, BrainCircuit,
  ShieldCheck, Workflow, Layers, ArrowRight,
  Briefcase, TrendingUp, Landmark, BarChart3, UserCheck, Code, LineChart, PieChart, Database
} from "lucide-react";
import AdvancedApplyPopup from "../Components/AdvancedApplyPopup";
import PremiumCurriculum from "../Components/PremiumCurriculum";
import ProgramStatsBar from "../Components/ProgramStatsBar";
import Certification from "./AdvanceCourse/Components/Certification";
import ApplyNowButton from "./AdvanceCourse/Components/ApplyNowButton";
import MeetYourMentors from "../Components/MeetYourMentors";
import AuthorityMarquee from "../Components/AuthorityMarquee";
import MncReviews from "../Components/MncReviews";
import { Helmet } from "react-helmet-async";
import DataAnalyticsSeoContent, { dataAnalyticsSummaryRows } from "../Components/DataAnalyticsSeoContent";
import "./DataAnalytics.css";

import heroDaGraphic from "../assets/da_hero_cyan_1.png";
import heroDaGraphic2 from "../assets/da_hero_cyan_2.png";
import heroDaGraphic3 from "../assets/da_hero_cyan_3.png";

const heroImages = [heroDaGraphic, heroDaGraphic2, heroDaGraphic3];

// We reuse the career path images
import careerPath0 from "../assets/career_path_0_2.png";
import careerPath1 from "../assets/career_path_2_6.png";
import careerPath2 from "../assets/career_path_6_10.png";

/* ─── Static Data ─── */
const trustStats = [
  { value: "16 Weeks", label: "Duration (8–10 hrs/week)" },
  { value: "10 Guaranteed Calls", label: "Interview Call Opportunities" },
  { value: "8+ Projects", label: "Hands-on Portfolio" },
  { value: "AI Analytics", label: "Core Focus" },
];

const analyticsMentors = [
  {
    id: 1,
    name: "Karthik Subramanian",
    role: "Senior Data Scientist",
    company: "Atorax",
    bio: "Karthik specialises in statistical modelling, Python EDA, churn prediction and production analytics pipelines, mentoring learners across retail and finance use cases.",
    rating: "5.0",
    reviews: "Top rated mentor",
    image: "/newimages/piece_88.png",
  },
  {
    id: 2,
    name: "Ananya Deshmukh",
    role: "Lead BI & SQL Architect",
    company: "FinEdge Analytics",
    bio: "Ananya brings 9+ years of experience designing enterprise SQL warehouses, Power BI DAX models and executive KPI dashboards for consumer and fintech teams.",
    rating: "4.9",
    reviews: "Excellent reviews",
    image: "/newimages/piece_87.png",
  },
  {
    id: 3,
    name: "Vikramaditya Rao",
    role: "Principal Analytics & AI Lead",
    company: "InsightGrid",
    bio: "Vikramaditya leads AI-assisted analytics and automated reporting initiatives, guiding analysts on prompt verification, Excel/Power Query workflows and stakeholder storytelling.",
    rating: "4.9",
    reviews: "Highly recommended",
    image: "/newimages/piece_89.png",
  },
];

const toolsList = [
  { name: "Excel", img: "https://img.icons8.com/color/512/microsoft-excel-2019--v1.png" },
  { name: "SQL", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
  { name: "PostgreSQL", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
  { name: "Power BI", img: "https://upload.wikimedia.org/wikipedia/commons/c/cf/New_Power_BI_Logo.svg" },
  { name: "Tableau", img: "https://upload.wikimedia.org/wikipedia/commons/4/4b/Tableau_Logo.png" },
  { name: "Python", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
  { name: "Pandas", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg" },
  { name: "AWS", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg", invert: true },
  { name: "Snowflake", img: "https://www.vectorlogo.zone/logos/snowflake/snowflake-icon.svg" },
  { name: "ChatGPT", img: "https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg", invert: true },
];

const careerPaths = [
  {
    exp: "0–2 Years",
    title: "Junior Data & Business Analysts",
    desc: "Build the foundational Excel, SQL, and Power BI skills to step into a high-growth Analytics role.",
    benefits: [
      "Master Business Problem Solving & KPI Frameworks",
      "End-to-end workflows across Excel, SQL, and Power BI",
      "Build dynamic dashboards and generate AI-powered insights"
    ],
    quote: "I want to move beyond simple spreadsheets and start analyzing real business data dynamically.",
    image: careerPath0,
  },
  {
    exp: "2–6 Years",
    title: "Mid-Level Analysts & BI Developers",
    desc: "Move from a solid contributor to a predictive analyst leveraging Python and AI automation.",
    benefits: [
      "Advanced SQL Window Functions, CTEs, and Query Optimization",
      "Python for EDA, Pandas, and Machine Learning essentials",
      "Utilize AI tools (ChatGPT, Gemini) for automated reporting"
    ],
    quote: "I need to upgrade my skills from traditional BI to advanced analytics and predictive modeling.",
    image: careerPath1,
  },
  {
    exp: "6–10+ Years",
    title: "Analytics Managers & Data Leaders",
    desc: "Lead data transformation—design enterprise-scale reporting architecture and manage analytics teams.",
    benefits: [
      "Enterprise Data Modeling and Executive Leadership Dashboards",
      "Scaling AI-powered analytics pipelines in production",
      "Leading cross-functional BI teams and maximizing ROI"
    ],
    quote: "My focus is on strategy and scalability. I need to deliver executive insights that drive business decisions.",
    image: careerPath2,
  },
];

const daPhases = [
  {
    id: "phase-1",
    phase: "PHASE 1",
    duration: "WEEKS 1–4",
    title: "Analytics Foundations",
    focusLabel: "CURRICULUM",
    focus: [
      "Business analytics: Learn how teams use KPIs to track revenue, cost and customer activity",
      "Excel and Power Query: Formulas, filters, lookups, PivotTables and combining multi-file data",
      "SQL: SELECT, filters, grouping, joins, subqueries, CTEs and window functions",
      "Python: Use Pandas and NumPy to check, clean and explore data (EDA)"
    ],
    application: "Projects: Business performance analysis, a retail sales dashboard and a customer analytics database"
  },
  {
    id: "phase-2",
    phase: "PHASE 2",
    duration: "WEEKS 5–8",
    title: "Business Intelligence, Statistics and AI",
    focusLabel: "CURRICULUM",
    focus: [
      "Statistics: Averages, medians, variation, correlation, regression, hypothesis testing and A/B testing",
      "Power BI: Import data, build models, write DAX measures and design interactive dashboards",
      "AI for analytics: Explore ChatGPT and prompt engineering with human verification",
      "Machine learning: Simple prediction methods like regression, classification and churn analysis"
    ],
    application: "Projects: HR analytics dashboard, marketing analytics and a churn prediction model"
  },
  {
    id: "phase-3",
    phase: "PHASE 3",
    duration: "WEEKS 9–12",
    title: "Industry Capstone",
    focusLabel: "CURRICULUM",
    focus: [
      "Week 9 (Retail and e-commerce): Customer segments, sales trends and revenue dashboards",
      "Week 10 (Marketing): Campaign performance, conversion funnels and ROI",
      "Week 11 (Finance): Forecasting, profit measures and financial reports",
      "Week 12 (Capstone): End-to-end analysis with AI-assisted insights"
    ],
    application: "Apply extraction, cleaning, analysis and reporting to real business questions backed by evidence."
  },
  {
    id: "phase-4",
    phase: "PHASE 4",
    duration: "WEEKS 13–16",
    title: "Placement Preparation",
    focusLabel: "CURRICULUM",
    focus: [
      "Build an ATS-friendly resume and improve your LinkedIn profile and summary",
      "Organise your GitHub and Canva portfolio",
      "Practise 150+ SQL interview questions",
      "Join technical, HR and case-study mock interviews + recruiter outreach and salary talks"
    ],
    application: "Present your work clearly, answer role questions and plan your job search."
  }
];

const capstoneProjects = [
  { icon: LineChart, title: "Retail Sales Analytics Dashboard", desc: "Build dynamic, end-to-end sales performance dashboards analyzing huge retail datasets.", tools: ["Excel", "Power BI", "Data Cleaning"] },
  { icon: Database, title: "Customer Analytics Database", desc: "Design a relational customer database using advanced SQL, extracting actionable demographic insights.", tools: ["SQL", "MySQL", "Joins", "CTEs"] },
  { icon: UserCheck, title: "HR Analytics Dashboard", desc: "Perform deep Exploratory Data Analysis (EDA) on employee attrition, satisfaction, and performance metrics.", tools: ["Python", "Pandas", "NumPy"] },
  { icon: PieChart, title: "Marketing Analytics Dashboard", desc: "Analyze campaign ROI, funnel metrics, and customer acquisition costs across multiple marketing channels.", tools: ["SQL", "Power BI", "DAX"] },
  { icon: TerminalSquare, title: "Customer Churn Prediction Model", desc: "Train machine learning models to identify at-risk customers and deploy retention strategies.", tools: ["Python", "Scikit-Learn", "Machine Learning"] },
  { icon: BarChart3, title: "Financial Analytics & Exec Reports", desc: "Forecast revenue and present profitability tracking using executive-level storytelling.", tools: ["Excel", "Power BI", "Financial Modeling"] },
];

const faqData = [
  { q: "1. What Is AI Powered Data Analytics?", a: "AI Powered Data Analytics uses AI tools with analysis methods to find patterns and support reports. Analysts still verify the results." },
  { q: "2. Is a Data Analyst a High-Salary Job?", a: "Yes, it can pay well as skills grow. Pay depends on role, city and company. Choose Data Analyst Training Online that builds real skills." },
  { q: "3. Will AI Replace Data Analysts?", a: "AI will not replace the analysts but will only automate the repetitive tasks. The Data Analyst Training Course using the AI technology will equip you for this transformation." },
  { q: "4. Which Online Course Is Best for Data Analysts?", a: "Pick a Data Analyst Course Online that teaches Excel, SQL, statistics, Python and BI through projects." },
  { q: "5. Is This Data Analytics Course for Beginners Suitable for Non-Coders?", a: "Yes. It starts with Excel and SQL before Python. This Data Analytics Course for Beginners suits new learners." },
  { q: "6. What Is Taught in a Data Analyst Certification Course?", a: "A Data Analyst Certification Course may cover cleaning, databases, statistics, Python and dashboards. Atorax adds Generative AI and projects." },
  { q: "7. How Is Generative AI Used in AI Powered Data Analytics?", a: "It explains code, drafts SQL or Python and suggests questions. In AI Powered Data Analytics, analysts must check every output." },
  { q: "8. Can I Study Through Data Analytics Certification Online While Working?", a: "Yes. Check each Data Analytics Certification Online option for class timings, workload and recordings." },
  { q: "9. Does the Course Guarantee a Job?", a: "No. Atorax lists placement help and 10 guaranteed interview calls, subject to eligibility and terms." },
];

const DataAnalytics = () => {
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
    <div className="da-bg">
      <Helmet>
        <title>AI Powered Data Analytics Course Online | Atorax 16-Week Program</title>
        <meta
          name="description"
          content="Atorax offers a 16-week online AI Powered Data Analytics programme covering Excel, SQL, Python, Power BI, statistics, machine learning, and Generative AI with live classes and mentor support."
        />
        <meta
          name="keywords"
          content="Data Analyst Course Online, Data Analyst Certification Course, Data Analyst Training Online, Data Analytics Course for Beginners, Data Analytics Certification Online, Data Analyst Training Course, Ai Powered Data Analytics"
        />
        <link rel="canonical" href="https://www.atorax.com/DataAnalytics" />
      </Helmet>

      {/* ============================================================
          1. HERO
          ============================================================ */}
      <section id="overview" className="relative min-h-[100vh] flex flex-col items-center justify-center pt-32 pb-24 px-6 overflow-hidden bg-[#020617]">

        {/* 1. Full-Bleed Immersive Background */}
        <div className="absolute inset-0 z-0">
          {heroImages.map((img, idx) => (
            <img
              key={idx}
              src={img}
              alt=""
              aria-hidden="true"
              className={`absolute inset-0 w-full h-full object-cover mix-blend-screen transition-opacity duration-[2000ms] ease-in-out ${heroImageIdx === idx ? "opacity-50" : "opacity-0"}`}
            />
          ))}

          {/* Deep Vignette Mask */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(2,6,23,0.3)_0%,rgba(2,6,23,0.98)_100%)] pointer-events-none" />

          {/* Intense Floating Orbs for 3D Depth (Cyan/Blue Theme) */}
          <div
            className="absolute top-[10%] left-[20%] w-[500px] h-[500px] bg-[#06b6d4]/20 blur-[130px] rounded-full pointer-events-none mix-blend-screen animate-pulse"
          />
          <div
            className="absolute bottom-[10%] right-[15%] w-[600px] h-[600px] bg-[#3b82f6]/10 blur-[150px] rounded-full pointer-events-none mix-blend-screen animate-pulse"
            style={{ animationDelay: '1s' }}
          />
        </div>

        {/* 2. Floating God-Tier Hero Content */}
        <div className="relative z-10 w-full max-w-[1200px] mx-auto flex flex-col items-center text-center mt-[-8vh]">
          {/* Premium Glass Badge */}
          <div
            className="mb-10 inline-flex items-center gap-3 px-6 py-2.5 rounded-full text-[11px] font-bold tracking-[0.25em] uppercase border border-cyan-500/20 bg-cyan-900/10 backdrop-blur-2xl text-cyan-200 shadow-[0_10px_40px_rgba(6,182,212,0.3)]"
          >
            <div className="relative flex items-center justify-center w-2 h-2">
              <span className="absolute w-2 h-2 rounded-full bg-[#06b6d4] opacity-100" />
              <span className="absolute w-4 h-4 rounded-full bg-[#06b6d4]/40 animate-ping" />
            </div>
            16-Week AI Powered Data Analytics Programme
          </div>

          {/* Epic Metallic Typography */}
          <h1
            className="font-black ag-font-outfit mb-8 leading-[1.05] tracking-tight max-w-5xl"
            style={{ fontSize: "clamp(38px, 6.5vw, 84px)" }}
          >
            <span className="block text-transparent bg-clip-text bg-gradient-to-b from-white via-slate-200 to-slate-500 drop-shadow-[0_4px_10px_rgba(0,0,0,0.8)] pb-2">
              Build Your Career with
            </span>
            <span className="relative inline-block mt-2">
              <span className="relative text-transparent bg-clip-text bg-gradient-to-r from-[#67e8f9] via-[#06b6d4] to-[#2563eb] drop-shadow-md">
                AI Powered Data Analytics at Atorax
              </span>
            </span>
          </h1>

          {/* Subtitle */}
          <p
            className="text-base md:text-[20px] text-slate-300 mb-6 max-w-3xl leading-relaxed font-medium px-4 drop-shadow-lg"
          >
            Master Excel, SQL, Python, Power BI, statistics and AI-assisted workflows in a 16-week live online programme. Build 8+ portfolio projects with mentor feedback and structured interview preparation.
          </p>

          <p className="text-xs md:text-sm font-semibold text-cyan-300 tracking-wide mb-10 px-4">
            From ₹10,000 to reserve &bull; ₹45,999 + 18% GST total &bull; 16 weeks &bull; 8–10 hrs/week &bull; Live online
          </p>

          {/* Hyper-Premium Interactive Elements */}
          <div className="flex flex-col items-center gap-10 px-4">
            <div className="flex flex-wrap justify-center gap-4 md:gap-6">

              {/* Spinning Conic Gradient Button */}
              <div className="relative group rounded-full p-[2px] overflow-hidden shadow-[0_0_40px_rgba(6,182,212,0.4)] hover:shadow-[0_0_60px_rgba(6,182,212,0.7)] transition-shadow duration-500">
                <div className="absolute inset-0 bg-[conic-gradient(from_0deg,transparent_0_240deg,rgba(6,182,212,1)_360deg)] animate-[spin_3s_linear_infinite] opacity-100" />
                <div className="absolute inset-0 bg-[#06b6d4]/20 backdrop-blur-md" />
                <div className="relative">
                  <ApplyNowButton
                    courseValue="Data Analytics & Generative AI"
                    className="!px-10 !py-4 !text-[15px] !rounded-full !bg-[#020617]/90 hover:!bg-[#020617]/70 transition-colors backdrop-blur-2xl text-white font-black tracking-wide"
                    label="Apply Now"
                  />
                </div>
              </div>

              {/* Request a Callback */}
              <button
                type="button"
                onClick={() => setShowPopup(true)}
                className="px-8 py-4 text-[15px] font-black tracking-wide rounded-full border border-cyan-500/40 bg-cyan-500/10 backdrop-blur-2xl text-cyan-200 hover:bg-cyan-500/20 hover:border-cyan-400 transition-all shadow-[0_10px_30px_rgba(0,0,0,0.5)] cursor-pointer"
              >
                Request a Callback
              </button>
            </div>

            {/* Cyan Placement Banner */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="mt-6 mx-auto w-fit bg-[#082f49] rounded-[16px] py-3 px-8 md:px-14 flex flex-col md:flex-row items-center gap-8 md:gap-20 shadow-2xl border border-[#0369a1]"
            >
              {/* Placements */}
              <div className="flex items-center gap-3 text-left">
                <div className="w-10 h-10 rounded-lg bg-[#0ea5e9] flex items-center justify-center shadow-inner shrink-0">
                  <Briefcase className="text-white" size={18} strokeWidth={2.5} />
                </div>
                <div className="flex flex-col justify-center">
                  <p className="text-cyan-100/70 text-xs font-bold mb-0.5">Alumni Placed</p>
                  <p className="text-white text-[20px] font-bold leading-none">1,100+*</p>
                </div>
              </div>

              {/* Separator */}
              <div className="hidden md:block w-px h-10 bg-white/10"></div>

              {/* Salary Hike */}
              <div className="flex items-center gap-3 text-left">
                <div className="w-10 h-10 rounded-lg bg-[#0ea5e9] flex items-center justify-center shadow-inner shrink-0">
                  <TrendingUp className="text-white" size={18} strokeWidth={2.5} />
                </div>
                <div className="flex flex-col justify-center">
                  <p className="text-cyan-100/70 text-xs font-bold mb-0.5">Salary Hike</p>
                  <p className="text-white text-[18px] font-bold leading-[1.1]">Up to <br /> 350%*</p>
                </div>
              </div>

              {/* Separator */}
              <div className="hidden md:block w-px h-10 bg-white/10"></div>

              {/* ROI */}
              <div className="flex items-center gap-3 text-left">
                <div className="w-10 h-10 rounded-lg bg-[#0ea5e9] flex items-center justify-center shadow-inner shrink-0">
                  <Landmark className="text-white" size={18} strokeWidth={2.5} />
                </div>
                <div className="flex flex-col justify-center">
                  <p className="text-cyan-100/70 text-xs font-bold mb-0.5">Estimated ROI</p>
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
      <ProgramStatsBar stats={trustStats} labelColor="text-[#06b6d4]" />

      {/* COLLABORATION COMPANY MARQUEE */}
      <AuthorityMarquee theme="dark" />
      <MncReviews domain="DataAnalytics" />

      {/* CAREER TRACKS */}
      <section id="paths" className="py-24 px-6 bg-[#030712] border-t border-slate-800">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-block bg-[#06b6d4]/15 text-[#06b6d4] font-extrabold text-xs uppercase tracking-[1.5px] px-5 py-2 rounded-full mb-5">
              Career Tracks
            </span>
            <h2 className="text-3xl md:text-[44px] font-black ag-font-outfit text-white tracking-tight leading-tight">
              Find the right track for your role
            </h2>
            <p className="text-slate-400 text-lg mt-3">
              A dedicated data analytics track for every stage of your career.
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
                    className={`border rounded-2xl overflow-hidden transition-all duration-300 cursor-pointer ${isActive ? "border-cyan-500/30 bg-cyan-900/10" : "border-slate-800 bg-[#0f172a] hover:border-slate-700"
                      }`}
                    onClick={() => setActiveCareerPath(idx)}
                  >
                    <div className="p-6">
                      <div className="flex justify-between items-center mb-3">
                        <span className="bg-[#06b6d4] text-black text-[11px] font-bold px-3 py-1 rounded">
                          {path.exp}
                        </span>
                        <ChevronDown
                          size={18}
                          className={`text-slate-400 transition-transform duration-300 ${isActive ? "rotate-180 text-cyan-400" : ""}`}
                        />
                      </div>
                      <h3 className="text-lg font-bold text-white">{path.title}</h3>

                      <div
                        className={`transition-all duration-500 ease-in-out overflow-hidden`}
                        style={{ maxHeight: isActive ? '500px' : '0px', opacity: isActive ? 1 : 0 }}
                      >
                        <p className="text-slate-400 text-sm leading-relaxed mt-3 mb-5">{path.desc}</p>
                        <div className="pt-5 border-t border-slate-700">
                          <h4 className="text-white font-bold text-sm mb-3">What you'll gain</h4>
                          <ul className="flex flex-col gap-2.5">
                            {path.benefits.map((b, i) => (
                              <li key={i} className="flex items-start gap-2.5 text-slate-400 text-sm">
                                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#06b6d4] shrink-0" />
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
            <div className="relative rounded-2xl overflow-hidden h-[400px] lg:h-auto border border-slate-800">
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
                    <p className="text-white text-base md:text-lg font-medium leading-relaxed italic border-l-4 border-[#06b6d4] pl-5 drop-shadow-lg">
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
        phases={daPhases}
        title="16-Weeks Analytics Roadmap"
        accentColor="text-[#06b6d4]"
        bgColor="bg-[#020617]"
        cardBgColor="bg-[#0f172a]"
      />

      {/* TOOLS & TECHNOLOGIES */}
      <section id="tools" className="py-24 px-6 bg-[#030712] border-t border-slate-800">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block bg-[#06b6d4]/15 text-[#06b6d4] font-extrabold text-[11px] uppercase tracking-[1.5px] px-5 py-2 rounded-full mb-5">
              Tech Stack
            </span>
            <h2 className="text-3xl md:text-[40px] font-black ag-font-outfit text-white tracking-tight mb-3">
              Tools &amp; Technologies
            </h2>
            <p className="text-slate-400 text-lg">Master the modern data analytics &amp; AI business stack</p>
          </div>

          <div className="grid grid-cols-3 sm:flex sm:flex-wrap justify-items-center sm:justify-center gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10">
            {toolsList.map((tool, i) => (
              <div
                key={i}
                className="flex flex-col items-center gap-3 w-[90px] group cursor-default"
              >
                <div
                  className="w-16 h-16 bg-[#0f172a] rounded-2xl flex items-center justify-center overflow-hidden border border-slate-800 transition-all duration-300 group-hover:scale-110 group-hover:border-[#06b6d4]/50 group-hover:shadow-[0_0_20px_rgba(6,182,212,0.25)]"
                >
                  {tool.img ? (
                    <img src={tool.img} alt={tool.name} className={`w-9 h-9 object-contain ${tool.invert ? "invert opacity-80" : ""}`} />
                  ) : (
                    <span className="text-sm font-bold text-slate-400">{tool.name.substring(0, 2)}</span>
                  )}
                </div>
                <span className="text-[10px] font-bold text-slate-400 tracking-widest text-center leading-tight uppercase group-hover:text-[#06b6d4] transition-colors">
                  {tool.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="py-24 px-6 bg-[#030712] border-t border-slate-800">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-block bg-[#06b6d4]/15 text-[#06b6d4] font-extrabold text-xs uppercase tracking-[1.5px] px-5 py-2 rounded-full mb-5">
              Projects
            </span>
            <h2 className="text-3xl md:text-[44px] font-black ag-font-outfit text-white tracking-tight">
              Flagship Analytics Portfolios
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {capstoneProjects.map((project, i) => (
              <div
                key={i}
                className="glass-panel rounded-[28px] p-8 relative overflow-hidden group cursor-pointer border border-slate-800 hover:border-[#06b6d4]/30 transition-all duration-500 min-h-[380px] flex flex-col bg-[#0f172a]"
                onClick={() => setShowPopup(true)}
              >
                {/* Faded Background Image */}
                <div
                  className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-10 group-hover:opacity-30 mix-blend-luminosity transition-all duration-700 group-hover:scale-105"
                  style={{ backgroundImage: `url(${heroImages[i % heroImages.length]})` }}
                ></div>
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-[#0f172a]/60 to-transparent z-0 pointer-events-none"></div>

                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex justify-between items-start mb-8">
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-slate-900 border border-slate-700 text-white shadow-[0_0_20px_rgba(6,182,212,0.05)] group-hover:scale-110 transition-transform duration-500">
                      {React.createElement(project.icon, {
                        size: 24,
                        className: "text-slate-400 group-hover:text-[#06b6d4] transition-colors duration-500",
                        strokeWidth: 1.5,
                      })}
                    </div>
                    <span className="text-[11px] font-bold text-[#06b6d4] bg-[#06b6d4]/10 px-3 py-1.5 rounded-full border border-[#06b6d4]/20 backdrop-blur-md">Analytics Project</span>
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-4 leading-tight group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-[#06b6d4] transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-slate-400 text-sm leading-relaxed mb-8 flex-grow">
                    {project.desc}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-8 mt-auto">
                    {project.tools.map((t) => (
                      <span key={t} className="text-xs font-semibold bg-slate-800 border border-slate-700 text-slate-300 px-3 py-1.5 rounded-lg">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center text-sm font-bold text-white group-hover:translate-x-2 transition-transform duration-300 pt-4 border-t border-slate-700">
                    View Project Details <ArrowRight size={16} className="ml-2 text-slate-400 group-hover:text-white transition-colors" />
                  </div>
                </div>
              </div>
            ))}

            {/* 7th card: Clean CTA */}
            <div className="bg-gradient-to-br from-[#06b6d4]/10 to-transparent border border-cyan-500/20 rounded-3xl p-8 flex flex-col items-center justify-center text-center transition-all duration-500 hover:bg-[#06b6d4]/20">
              <div className="w-16 h-16 bg-[#06b6d4]/10 rounded-full flex items-center justify-center mb-6 border border-[#06b6d4]/30">
                <Layers size={28} className="text-[#06b6d4]" />
              </div>
              <h3 className="text-3xl font-black text-white mb-4 leading-tight ag-font-outfit">
                AI Analytics<br />Assistant & More
              </h3>
              <p className="text-slate-400 text-[15px] mb-8 max-w-[240px] leading-relaxed">
                Build 8 comprehensive portfolios incorporating ChatGPT, Gemini, and Python APIs.
              </p>
              <button
                onClick={() => setShowPopup(true)}
                className="bg-[#06b6d4] hover:bg-[#0891b2] text-black font-bold py-3.5 px-8 rounded-full transition-all duration-300 flex items-center gap-2 shadow-[0_4px_14px_rgba(6,182,212,0.4)] hover:shadow-[0_6px_20px_rgba(6,182,212,0.6)] hover:-translate-y-0.5"
              >
                Start Learning <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CERTIFICATION */}
      <section className="py-24 px-6 bg-[#020617]">
        <div className="max-w-6xl mx-auto">
          <Certification />
        </div>
      </section>

      {/* MEET YOUR MENTORS */}
      <MeetYourMentors mentorsData={analyticsMentors} />

      {/* SEO CONTENT SECTIONS */}
      <DataAnalyticsSeoContent onOpenModal={() => setShowPopup(true)} />

      {/* PRICING */}
      <section className="py-24 px-6 bg-[#030712] border-t border-white/5" id="pricing">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-block bg-[#0ea5e9]/15 text-[#0ea5e9] font-extrabold text-[11px] uppercase tracking-[1.5px] px-5 py-2 rounded-full mb-5">
              Programme Duration, Fee and Learning Support
            </span>
            <h2 className="text-3xl md:text-[44px] font-black text-white tracking-tight mb-3">
              Invest in your future
            </h2>
            <p className="text-gray-400 text-base md:text-lg leading-relaxed">
              Atorax offers a 16-week programme with live classes. Compare each Data Analytics Certification Online option by what the fee includes.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#020617] max-w-4xl mx-auto mb-8">
            <table className="w-full table-fixed text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.03]">
                  <th className="w-1/2 py-4 px-6 text-xs font-extrabold uppercase tracking-wider text-[#06b6d4]">
                    Detail
                  </th>
                  <th className="w-1/2 py-4 px-6 text-xs font-extrabold uppercase tracking-wider text-[#06b6d4]">
                    Information
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-sm">
                {dataAnalyticsSummaryRows.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                    <td className="w-1/2 py-4 px-6 font-bold text-white">{row.label}</td>
                    <td className="w-1/2 py-4 px-6 text-slate-300">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-center text-sm text-gray-400 max-w-3xl mx-auto mb-12 leading-relaxed">
            Check batch timings, payment terms and eligibility before you enrol. A Data Analyst Course Online should also offer recordings and career support.
          </p>

          <PaymentPlanWidget basePrice={45999} durationMonths={4} courseName="Data Analytics & Generative AI" themeColor="#0ea5e9" />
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
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(14,165,233,0.1)_0%,transparent_70%)] pointer-events-none" />
        <div className="relative z-10 w-full max-w-4xl mx-auto flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] font-bold tracking-[0.1em] uppercase border border-white/10 bg-white/5 text-gray-300 mb-6">
            <span className="w-2 h-2 rounded-full bg-[#0ea5e9]" />
            WHERE THE HUNGRY BUILD WHAT'S NEXT.
          </div>

          <h2 className="text-3xl md:text-[46px] leading-[1.2] font-black text-white tracking-tight mb-6 ag-font-outfit max-w-4xl mx-auto">
            Start Your AI Powered Data Analytics Journey with Atorax
          </h2>

          <p className="text-gray-300 text-base md:text-lg mb-10 max-w-4xl mx-auto leading-relaxed">
            Build data skills, create dashboards and explore AI-assisted work in a 16-week programme. Review the curriculum, fee and terms before you enrol. Start your AI Powered Data Analytics career with Atorax.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8 w-full sm:w-auto">
            <div onClick={() => setShowPopup(true)} className="w-full sm:w-auto cursor-pointer">
              <div className="px-8 py-4 text-[16px] rounded-xl bg-[#0ea5e9] hover:bg-[#0284c7] text-white font-bold flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(14,165,233,0.3)] w-full">
                Apply Now <ArrowRight size={18} />
              </div>
            </div>
            <button
              onClick={() => setShowPopup(true)}
              className="px-8 py-4 text-[16px] font-bold rounded-xl border border-cyan-500/40 bg-cyan-500/10 text-cyan-200 hover:bg-cyan-500/20 transition-colors w-full sm:w-auto cursor-pointer"
            >
              Request a Callback
            </button>
            <button
              onClick={() => setShowPopup(true)}
              className="px-8 py-4 text-[16px] font-bold rounded-xl border border-white/10 bg-[#161b22] text-white hover:bg-[#1f242c] transition-colors w-full sm:w-auto cursor-pointer"
            >
              Download Brochure
            </button>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-5 text-sm text-gray-400">
            <a
              href="https://api.whatsapp.com/send/?phone=919686398362&text=Hi+Atorax%2C+I+have+questions+regarding+the+program&type=phone_number&app_absent=0"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-400 font-bold hover:underline"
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

      {showPopup && <AdvancedApplyPopup onClose={() => setShowPopup(false)} initialDomain="Data Analytics & Generative AI" />}
    </div>
  );
};

export default DataAnalytics;