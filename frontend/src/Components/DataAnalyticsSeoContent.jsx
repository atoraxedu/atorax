import React, { useState } from "react";
import {
  CheckCircle2,
  Briefcase,
  Users,
  ChevronDown,
  ArrowRight,
  Lightbulb,
} from "lucide-react";

const programmeHighlights = [
  "100% live, interactive classes (8–10 hrs/week)",
  "16-week structured roadmap from Excel & SQL to AI",
  "Practising industry analytics mentors",
  "Case studies in retail, finance, HR and marketing",
  "8+ hands-on portfolio projects",
  "Mock interviews, resume reviews & lifetime recordings",
];

const audienceTracks = [
  {
    tag: "0–2 Years",
    title: "Junior Data & Business Analysts",
    desc: "Start with Excel and SQL to build confidence in core reporting before moving into Python and Power BI.",
  },
  {
    tag: "2–6 Years",
    title: "Analysts & BI Developers",
    desc: "Expand into Python, statistics, DAX data modelling and AI-assisted analytics workflows.",
  },
  {
    tag: "6–10+ Years",
    title: "Analytics Managers & Leads",
    desc: "Lead data strategy, executive dashboards and AI-enabled reporting across teams.",
  },
];

const salaryRows = [
  { role: "Business Analyst", avg: "₹6–10 LPA", high: "₹20 LPA" },
  { role: "Data Analyst", avg: "₹8–14 LPA", high: "₹28 LPA" },
  { role: "BI Developer / Analyst", avg: "₹10–18 LPA", high: "₹30 LPA" },
  { role: "Product Analyst", avg: "₹12–20 LPA", high: "₹35 LPA" },
  { role: "Marketing Data Analyst", avg: "₹8–14 LPA", high: "₹25 LPA" },
  { role: "Analytics Lead / Manager", avg: "₹18–28 LPA", high: "₹42 LPA" },
];

const roleDescriptions = [
  {
    title: "Data Analyst",
    desc: "Collects and cleans data, builds reports and answers business questions using SQL, Excel, Python and verified AI outputs.",
  },
  {
    title: "Business Analyst",
    desc: "Connects business needs with data by defining KPIs, documenting requirements and advising stakeholders.",
  },
  {
    title: "BI Analyst or Developer",
    desc: "Builds dashboards, data models and recurring executive reports using Power BI, Tableau, SQL and DAX.",
  },
  {
    title: "Product Analyst",
    desc: "Studies user journeys, feature engagement and conversion funnels to guide product decisions.",
  },
  {
    title: "Marketing Data Analyst",
    desc: "Evaluates campaign ROI, customer segments and channel performance so marketing teams invest effectively.",
  },
  {
    title: "Analytics Lead or Manager",
    desc: "Guides the analytics team, sets measurement standards and prioritises high-impact business questions.",
  },
];

const careerSteps = [
  { title: "Master the basics", desc: "Practise Excel, SQL and core statistics until they are second nature." },
  { title: "Work with varied datasets", desc: "Analyse retail, finance, HR and marketing data." },
  { title: "Build complete projects", desc: "Start with a business question, clean the data and present a dashboard." },
  { title: "Curate your portfolio", desc: "Publish your best notebooks, SQL queries and dashboards on GitHub with clear notes." },
  { title: "Practise interviews", desc: "Explain how you cleaned data, wrote queries and validated every number." },
  { title: "Apply with focus", desc: "Target junior analyst, business analyst and BI roles matched to your projects." },
];

export const dataAnalyticsSummaryRows = [
  { label: "Duration", value: "16 weeks (8–10 hrs/week)" },
  { label: "Format", value: "100% live interactive classes" },
  { label: "Projects", value: "8+ portfolio projects" },
  { label: "Interview support", value: "Up to 20 curated interview calls*" },
  { label: "Hiring network", value: "500+ hiring partners" },
  { label: "Programme fee", value: "₹45,999 + 18% GST" },
  { label: "Seat reservation", value: "₹10,000 + 18% GST" },
  { label: "Recordings", value: "Lifetime access to recordings" },
  { label: "Certificate", value: "Certificate of completion" },
];

const DataAnalyticsSeoContent = ({ onOpenModal }) => {
  const [showSalaryTable, setShowSalaryTable] = useState(false);

  return (
    <>
      {/* 1. WHAT IS AI-POWERED DATA ANALYTICS */}
      <section className="py-16 md:py-20 px-6 bg-[#020617] border-t border-white/5">
        <div className="max-w-5xl mx-auto space-y-10">
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-block bg-[#0ea5e9]/15 text-[#0ea5e9] font-extrabold text-xs uppercase tracking-[1.5px] px-5 py-2 rounded-full mb-5">
              How It Works
            </span>
            <h2 className="text-3xl md:text-[40px] font-black text-white tracking-tight mb-4 ag-font-outfit leading-[1.15]">
              What Is AI-Powered Data Analytics?
            </h2>
            <p className="text-slate-300 text-base md:text-lg leading-relaxed">
              Classic analytics collects, cleans and measures data to spot trends. AI tools speed up query drafting, code explanations and summaries—while you verify every number and own the business decision.
            </p>
          </div>

          <div className="bg-[#030712] border border-cyan-500/20 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row gap-6 items-start">
            <div className="w-12 h-12 rounded-xl bg-[#06b6d4]/15 border border-[#06b6d4]/30 flex items-center justify-center text-[#06b6d4] shrink-0">
              <Lightbulb className="w-6 h-6" />
            </div>
            <div className="space-y-2 text-left">
              <h3 className="text-lg font-extrabold text-white ag-font-outfit">
                Real-World Example: Diagnosing Falling Retail Sales
              </h3>
              <p className="text-sm md:text-base text-slate-300 leading-relaxed">
                SQL pulls the sales records, Excel or Python cleans them, statistics confirm whether the drop is real, and Power BI visualises the trend. AI can draft a query, but the analyst validates every total against the source data before recommending action.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHY ATORAX & WHO SHOULD JOIN (MERGED) */}
      <section className="py-16 md:py-20 px-6 bg-[#030712] border-t border-white/5">
        <div className="max-w-6xl mx-auto space-y-14">
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-block bg-[#0ea5e9]/15 text-[#0ea5e9] font-extrabold text-xs uppercase tracking-[1.5px] px-5 py-2 rounded-full mb-5">
              Programme Highlights &amp; Tracks
            </span>
            <h2 className="text-3xl md:text-[40px] font-black text-white tracking-tight mb-4 ag-font-outfit">
              Why Learn Data Analytics with Atorax
            </h2>
            <p className="text-slate-400 text-base md:text-lg leading-relaxed">
              Follow a single 16-week path from spreadsheets and SQL to Python, Power BI, machine learning and AI-assisted reporting.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {programmeHighlights.map((item, idx) => (
              <div
                key={idx}
                className="bg-[#020617] border border-white/10 rounded-xl p-5 flex items-start gap-3 h-full"
              >
                <CheckCircle2 className="w-5 h-5 text-[#06b6d4] shrink-0 mt-0.5" />
                <span className="text-sm md:text-base text-slate-200 font-medium leading-relaxed">{item}</span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {audienceTracks.map((track, idx) => (
              <div
                key={idx}
                className="bg-[#020617] border border-white/10 rounded-2xl p-6 flex flex-col h-full hover:border-[#06b6d4]/40 transition-colors"
              >
                <div className="flex items-center justify-between mb-4">
                  <Users className="w-5 h-5 text-[#06b6d4]" />
                  <span className="text-xs font-extrabold text-[#06b6d4] bg-[#06b6d4]/10 px-3 py-1 rounded-full">
                    {track.tag}
                  </span>
                </div>
                <h3 className="text-lg font-extrabold text-white mb-2 ag-font-outfit">
                  {track.title}
                </h3>
                <p className="text-sm md:text-base text-slate-400 leading-relaxed flex-1">{track.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. CAREER OUTCOMES & ACTION PLAN */}
      <section className="py-16 md:py-20 px-6 bg-[#020617] border-t border-white/5">
        <div className="max-w-6xl mx-auto space-y-14">
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-block bg-[#0ea5e9]/15 text-[#0ea5e9] font-extrabold text-xs uppercase tracking-[1.5px] px-5 py-2 rounded-full mb-5">
              Career Outcomes
            </span>
            <h2 className="text-3xl md:text-[40px] font-black text-white tracking-tight mb-4 ag-font-outfit">
              Target Roles &amp; Career Playbook
            </h2>
            <p className="text-slate-400 text-base md:text-lg leading-relaxed">
              Prepare for data, business intelligence and product analytics roles with a clear portfolio and interview prep.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {roleDescriptions.map((r, idx) => (
              <div
                key={idx}
                className="bg-[#030712] border border-white/10 rounded-2xl p-6 flex flex-col h-full"
              >
                <div className="flex items-center gap-3 mb-3">
                  <Briefcase className="w-5 h-5 text-[#06b6d4] shrink-0" />
                  <h3 className="text-lg font-extrabold text-white ag-font-outfit">{r.title}</h3>
                </div>
                <p className="text-sm md:text-base text-slate-400 leading-relaxed flex-1">{r.desc}</p>
              </div>
            ))}
          </div>

          {/* Collapsible Salary Comparison Table */}
          <div className="max-w-4xl mx-auto text-center">
            <button
              type="button"
              aria-expanded={showSalaryTable}
              onClick={() => setShowSalaryTable((prev) => !prev)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-cyan-500/30 bg-[#030712] text-cyan-300 font-bold text-sm hover:border-cyan-400 transition-colors cursor-pointer"
            >
              <span>Compare all roles &amp; indicative salary ranges</span>
              <ChevronDown
                size={16}
                className={`transition-transform duration-300 ${showSalaryTable ? "rotate-180" : ""}`}
              />
            </button>

            {showSalaryTable && (
              <div className="mt-6 space-y-4">
                <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#030712]">
                  <table className="w-full table-fixed text-left border-collapse">
                    <thead>
                      <tr className="border-b border-white/10 bg-white/[0.03]">
                        <th className="w-1/3 py-4 px-6 text-xs font-extrabold uppercase tracking-wider text-[#06b6d4]">
                          Role
                        </th>
                        <th className="w-1/3 py-4 px-6 text-xs font-extrabold uppercase tracking-wider text-[#06b6d4]">
                          Average Range
                        </th>
                        <th className="w-1/3 py-4 px-6 text-xs font-extrabold uppercase tracking-wider text-[#06b6d4]">
                          Highest Listed
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10 text-sm">
                      {salaryRows.map((row, idx) => (
                        <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                          <td className="w-1/3 py-4 px-6 font-bold text-white">{row.role}</td>
                          <td className="w-1/3 py-4 px-6 text-cyan-400 font-semibold">{row.avg}</td>
                          <td className="w-1/3 py-4 px-6 text-slate-300 font-semibold">{row.high}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="text-xs text-slate-400">
                  *Indicative salary ranges in India; not guaranteed earnings. Actual offers depend on experience, location, company and interview performance.
                </p>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {careerSteps.map((step, idx) => (
              <div
                key={idx}
                className="bg-[#030712] border border-white/10 rounded-2xl p-6 flex flex-col h-full"
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="px-2.5 py-1 rounded-lg bg-[#06b6d4]/15 text-[#06b6d4] font-extrabold text-xs">
                    Step {idx + 1}
                  </span>
                  <h3 className="text-base font-extrabold text-white ag-font-outfit">
                    {step.title}
                  </h3>
                </div>
                <p className="text-sm md:text-base text-slate-400 leading-relaxed flex-1">{step.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <button
              type="button"
              onClick={onOpenModal}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#0ea5e9] hover:bg-[#0284c7] text-white font-bold text-sm transition-colors cursor-pointer"
            >
              <span>Apply Now</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default DataAnalyticsSeoContent;
