import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FaLaptopCode, FaDatabase, FaRobot, FaPaintBrush, FaArrowRight, FaCheckCircle, FaClock, FaSuitcase, FaShieldAlt, FaChartLine } from "react-icons/fa";

const tracks = [
  {
    id: "da-genai",
    title: "Data Analytics & Generative AI",
    icon: <FaDatabase />,
    desc: "Combine traditional business intelligence with Generative AI-driven analytics. Extract actionable insights and automate reporting using modern data tools.",
    duration: "4 Months",
    role: "Data Analyst / BI Developer",
    outcomes: [
      "Advanced SQL & Python",
      "Power BI & Tableau Dashboards",
      "Generative AI-assisted analytics",
      "Real-world business capstones"
    ],
    link: "/DataAnalytics"
  },
  {
    id: "ai-fsd",
    title: "Full Stack Development + AI",
    icon: <FaLaptopCode />,
    desc: "Build secure, scalable MERN & Next.js applications augmented with AI integrations. Learn to code faster with AI assistants and build intelligent features.",
    duration: "4 Months",
    role: "Full Stack AI Engineer",
    outcomes: [
      "React, Next.js, Node.js, MongoDB",
      "Integrate OpenAI & LLM APIs",
      "System Design & Cloud Deployment",
      "Production-grade web apps"
    ],
    link: "/AIFullStack"
  },
  {
    id: "sde",
    title: "Software Developer with AI",
    icon: <FaLaptopCode />,
    desc: "Master full-stack software engineering, data structures, SOLID system design, and cloud-native architecture for top-tier product engineering roles.",
    duration: "6 Months",
    role: "Software Development Engineer",
    outcomes: [
      "DSA & Problem Solving Mastery",
      "High-Level & Low-Level System Design",
      "Scalable Microservices & Cloud",
      "Enterprise Capstone Projects"
    ],
    link: "/SoftwareDeveloper"
  },
  {
    id: "agentic-genai",
    title: "Agentic AI And Generative AI",
    icon: <FaRobot />,
    desc: "Master LLMs, Multi-Agent systems, and production AI infrastructure. Architect autonomous enterprise workflows with LangGraph, CrewAI, and RAG.",
    duration: "6 Months",
    role: "Agentic & GenAI Engineer",
    outcomes: [
      "LLM Engineering & Fine-Tuning",
      "Multi-Agent Systems (LangGraph, CrewAI)",
      "Hybrid RAG & Vector Databases",
      "Production LLMOps & Deployment"
    ],
    link: "/AgenticAndGenAI"
  }
];

const CareerTracks = () => {
  const [activeTrack, setActiveTrack] = useState(tracks[0]);

  return (
    <section className="cine-programs-chapter">
      <div className="cine-container">
        <motion.span 
          className="cine-eyebrow"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Career Tracks
        </motion.span>
        
        <motion.h2 
          className="cine-h2"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          Choose your <span className="cine-text-electric">transformation.</span>
        </motion.h2>

        <div className="cine-programs-layout">
          <div className="cine-program-tabs">
            {tracks.map((track) => (
              <button 
                key={track.id}
                className={`cine-program-tab ${activeTrack.id === track.id ? 'active' : ''}`}
                onClick={() => setActiveTrack(track)}
              >
                {track.title}
              </button>
            ))}
          </div>

          <div style={{ position: "relative" }}>
            <AnimatePresence mode="wait">
              <motion.div 
                key={activeTrack.id}
                className="cine-program-content-card"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
              >
                <div className="cine-program-meta">
                  <div className="cine-meta-item">
                    <FaClock /> {activeTrack.duration}
                  </div>
                  <div className="cine-meta-item">
                    <FaSuitcase /> {activeTrack.role}
                  </div>
                </div>

                <h3 className="cine-program-title">{activeTrack.title}</h3>
                <p className="cine-program-desc">{activeTrack.desc}</p>

                <div className="cine-program-outcomes">
                  {activeTrack.outcomes.map((outcome, idx) => (
                    <div key={idx} className="cine-outcome-item">
                      <FaCheckCircle className="cine-outcome-icon" />
                      <span className="cine-outcome-text">{outcome}</span>
                    </div>
                  ))}
                </div>

                <Link to={activeTrack.link} className="cine-btn-primary" style={{ display: "inline-flex" }}>
                  View Program Curriculum <FaArrowRight />
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CareerTracks;
