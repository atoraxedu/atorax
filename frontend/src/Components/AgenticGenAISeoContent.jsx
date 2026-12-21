import React, { useState } from "react";
import {
  CheckCircle2,
  ShieldCheck,
  Award,
  Users,
  ChevronDown,
  ArrowRight,
} from "lucide-react";

const ragFlowSteps = [
  "It receives the question.",
  "It searches approved documents.",
  "It retrieves useful passages.",
  "It sends the question and passages to an LLM.",
  "The model writes an answer from that context.",
  "The app shows sources, so users can verify it.",
];

const llmVsAgentRows = [
  { feature: "Main job", llm: "Replies to a request", agent: "Completes a goal in steps" },
  { feature: "Tools", llm: "Rarely uses tools", agent: "Uses approved tools" },
  { feature: "Memory", llm: "Uses the given message", agent: "Keeps workflow state" },
  { feature: "Checks", llm: "Human checks the answer", agent: "Checks results and asks for approval" },
  { feature: "Best for", llm: "Simple Q&A and drafts", agent: "Multi-step tasks across systems" },
];

const whyAtoraxHighlights = [
  "24-week learning roadmap",
  "Five enterprise capstone projects",
  "LLM engineering, RAG and vector databases",
  "Agents with CrewAI and LangGraph",
  "Deployment, monitoring and cost control",
  "Batch size of 60 students",
];

const genAiVsAgenticRows = [
  { feature: "Main goal", genai: "Create content", agentic: "Complete tasks" },
  { feature: "How it works", genai: "Responds to a prompt", agentic: "Plans steps and uses tools" },
  { feature: "Memory", genai: "Uses the current context", agentic: "Keeps workflow state" },
  { feature: "Example output", genai: "Email draft, code, summary", agentic: "Sent email, updated CRM" },
  { feature: "Human role", genai: "Checks the answer", agentic: "Approves key actions" },
  { feature: "Main risk", genai: "Wrong or made-up answers", agentic: "Wrong actions" },
  { feature: "Key control", genai: "Output checks", agentic: "Permission checks" },
];

const ragStages = [
  { title: "Document ingestion", desc: "Collect approved files like policies and manuals." },
  { title: "Text extraction", desc: "Turn files into text." },
  { title: "Chunking", desc: "Split long files into small parts." },
  { title: "Embedding creation", desc: "Turn text into numbers that capture meaning." },
  { title: "Vector storage", desc: "Save embeddings in a database like Pinecone." },
  { title: "Retrieval", desc: "Find the parts that match the question." },
  { title: "Answer generation", desc: "Give those parts to the LLM to write a reply." },
  { title: "Evaluation", desc: "Check that sources support the answer." },
];

const enterpriseProjectsTable = [
  { project: "Autonomous Code Assistant", focus: "Code suggestions and testing", tools: "LangChain, OpenAI" },
  { project: "Omnichannel Support Agent", focus: "Support across text, voice and vision", tools: "CrewAI, FastAPI" },
  { project: "Predictive Market Analyst", focus: "Retrieval and risk summaries", tools: "LlamaIndex, Python" },
  { project: "Enterprise Data Sanitizer", focus: "Masking sensitive data", tools: "Guardrails AI, AWS" },
  { project: "Multi-Agent DevOps Orchestrator", focus: "Deployment tasks", tools: "LangGraph, Azure" },
];

const safetyAreas = [
  { title: "Output quality", desc: "Check that answers are relevant, correct and follow instructions." },
  { title: "Grounded answers", desc: "Check that documents support each RAG answer. Test questions the knowledge base cannot answer." },
  { title: "Tool permissions", desc: "Give an agent only the tools it needs." },
  { title: "Human approval", desc: "Add review before sensitive actions like sending messages or payments." },
  { title: "Failure handling", desc: "Test what happens when an API is down or data is missing." },
  { title: "Prompt injection", desc: "A file may try to override your rules. Test for this." },
  { title: "Monitoring", desc: "Log events to study errors, odd activity and extra costs." },
];

const courseBenefits = [
  { title: "Build AI apps", desc: "Connect models, data and APIs." },
  { title: "Understand RAG", desc: "Retrieve facts before answering." },
  { title: "Create agents", desc: "Set steps, tools and human approval." },
  { title: "Think like an engineer", desc: "Weigh testing, security and cost." },
  { title: "Build a portfolio", desc: "Show your work through capstones." },
  { title: "Prepare for interviews", desc: "Practise system design and project talks." },
];

const eligibleAudiences = [
  "Developers adding LLM features",
  "Backend engineers working with APIs",
  "Data and tech professionals",
  "Technical leads",
  "Learners with programming skills",
];

const salaryRows = [
  { role: "AI Engineer / GenAI Developer", avg: "₹16-28 LPA", high: "₹50 LPA" },
  { role: "RAG and Vector Search Engineer", avg: "₹18-32 LPA", high: "₹60 LPA" },
  { role: "Agentic AI Engineer", avg: "₹22-38 LPA", high: "₹70 LPA" },
  { role: "AI Application Developer", avg: "₹14-25 LPA", high: "₹45 LPA" },
  { role: "LLM Engineer", avg: "₹20-36 LPA", high: "₹65 LPA" },
  { role: "MLOps / LLMOps Engineer", avg: "₹18-34 LPA", high: "₹62 LPA" },
];

const careerSteps = [
  { title: "Strengthen Python", desc: "Practise APIs, Git and debugging." },
  { title: "Build a small LLM app", desc: "Solve one clear problem." },
  { title: "Add retrieval", desc: "Check answers against approved documents." },
  { title: "Create an agent", desc: "Give it limited tools and clear permissions." },
  { title: "Test edge cases", desc: "Check wrong answers and missing data." },
  { title: "Document projects", desc: "Add setup steps and test results to GitHub." },
  { title: "Prepare for interviews", desc: "Explain your design choices and limits." },
];

const whyChooseReasons = [
  { title: "Structured learning", desc: "Move from software basics to enterprise AI." },
  { title: "Five capstones", desc: "Practise different real-world scenarios." },
  { title: "Industry tools", desc: "Use Python, OpenAI, LangGraph and FastAPI." },
  { title: "Mentor guidance", desc: "Learn from AI and software engineers." },
  { title: "Career prep", desc: "Build a portfolio and practise interviews." },
];

export const agenticSummaryRows = [
  { label: "Duration", value: "24 weeks" },
  { label: "Batch size", value: "60 students" },
  { label: "Enterprise capstones", value: "5" },
  { label: "Mock interviews", value: "10+" },
  { label: "Interview calls", value: "20 Guaranteed interview calls" },
  { label: "Total fee", value: "₹1,21,999 + 18% GST" },
  { label: "Seat reservation", value: "₹20,000 + 18% GST" },
  { label: "Recordings", value: "Lifetime access" },
];

const AgenticGenAISeoContent = ({ onOpenModal }) => {
  const [showSalaryTable, setShowSalaryTable] = useState(false);

  return (
    <>
      {/* WHAT IS GENAI COURSE + LLM VS AGENT */}
      <section className="py-16 md:py-24 px-6 bg-[#020408] border-t border-white/10">
        <div className="max-w-6xl mx-auto space-y-16">
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-block bg-[#10b981]/15 text-[#10b981] font-extrabold text-[11px] uppercase tracking-[1.5px] px-5 py-2 rounded-full mb-5">
              AI Engineering Foundations
            </span>
            <h2 className="text-3xl md:text-[42px] font-black text-white tracking-tight mb-5 sd-font-outfit leading-[1.15]">
              What Is a Generative AI Certification Course and How Does It Work?
            </h2>
            <div className="space-y-4 text-gray-300 text-base md:text-lg leading-relaxed">
              <p>
                A Generative AI Certification Course teaches you to build apps that create or process content. These apps can write text, write code, summarise files and answer questions. They use large language models (LLMs) to follow instructions.
              </p>
              <p>
                A good AI app needs more than a prompt. You must define the problem, pick a model, prepare context, connect data, test answers and manage the app after launch.
              </p>
              <p>
                Take a company help desk. A basic chatbot may give a general answer. It may not know the latest leave policy. A RAG app is more controlled:
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
            {ragFlowSteps.map((step, idx) => (
              <div
                key={idx}
                className="bg-[#0b0b0f] border border-white/10 rounded-2xl p-5 flex items-start gap-3 h-full"
              >
                <span className="px-2.5 py-1 rounded-lg bg-[#10b981]/15 text-[#10b981] font-extrabold text-xs shrink-0">
                  Step {idx + 1}
                </span>
                <p className="text-sm text-gray-300 leading-relaxed">{step}</p>
              </div>
            ))}
          </div>

          <div className="text-center max-w-3xl mx-auto space-y-4 text-gray-300 text-base leading-relaxed">
            <p>
              An AI agent goes further. It picks an approved tool, completes steps and asks a human to approve key actions. Good Agentic AI Training teaches these limits.
            </p>
            <p>
              The Generative AI and Agentic AI Course at Atorax joins both areas. You build apps that create content and systems that manage tasks. You move from understanding models to engineering full AI solutions.
            </p>
          </div>

          <div>
            <div className="text-center max-w-3xl mx-auto mb-10">
              <h3 className="text-2xl md:text-[34px] font-black text-white tracking-tight mb-3 sd-font-outfit">
                What Is the Difference Between an LLM Application and an AI Agent?
              </h3>
              <p className="text-gray-400 text-base md:text-lg leading-relaxed">
                An LLM app replies to a request. An AI agent works through steps to reach a goal. A good Generative AI Certification Course teaches both.
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#0b0b0f] max-w-4xl mx-auto">
              <table className="w-full table-fixed text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/10 bg-white/[0.03]">
                    <th className="w-1/3 py-4 px-6 text-xs font-extrabold uppercase tracking-wider text-[#10b981]">
                      Feature
                    </th>
                    <th className="w-1/3 py-4 px-6 text-xs font-extrabold uppercase tracking-wider text-[#10b981]">
                      LLM Application
                    </th>
                    <th className="w-1/3 py-4 px-6 text-xs font-extrabold uppercase tracking-wider text-[#10b981]">
                      AI Agent
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 text-sm">
                  {llmVsAgentRows.map((row, idx) => (
                    <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                      <td className="w-1/3 py-4 px-6 font-bold text-white">{row.feature}</td>
                      <td className="w-1/3 py-4 px-6 text-gray-300">{row.llm}</td>
                      <td className="w-1/3 py-4 px-6 text-gray-300">{row.agent}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-center text-sm text-gray-400 mt-6 max-w-3xl mx-auto leading-relaxed">
              For example, an LLM app can draft a support reply. An agent can sort the request, find the policy and write a reply. It then checks if escalation is needed and sends the case for human review. One is not simply better. The right design depends on the task. Compare Agentic AI Courses Online by how they teach this choice.
            </p>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE ATORAX FOR AGENTIC AI + GENAI VS AGENTIC AI + RAG */}
      <section className="py-16 md:py-24 px-6 bg-[#0b0b0f] border-t border-white/10">
        <div className="max-w-6xl mx-auto space-y-16">
          <div>
            <div className="text-center max-w-3xl mx-auto mb-10">
              <span className="inline-block bg-[#10b981]/15 text-[#10b981] font-extrabold text-[11px] uppercase tracking-[1.5px] px-5 py-2 rounded-full mb-5">
                24-Week Roadmap
              </span>
              <h2 className="text-3xl md:text-[40px] font-black text-white tracking-tight mb-4 sd-font-outfit">
                Why Choose Atorax for Agentic AI Training?
              </h2>
              <p className="text-gray-400 text-base md:text-lg leading-relaxed">
                Atorax follows a 24-week roadmap for its Generative AI Certification Course. It moves from software basics to LLM apps, retrieval, agents and AI infrastructure.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
              {whyAtoraxHighlights.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-[#020408] border border-white/10 rounded-xl p-4 flex items-start gap-3 h-full"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#10b981] shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-200 font-medium">{item}</span>
                </div>
              ))}
            </div>

            <p className="text-center text-sm text-gray-400 max-w-3xl mx-auto">
              Atorax lists 20 guaranteed interview calls and 500+ hiring companies. These are interview chances, not job guarantees. Compare Generative AI Courses by project work, mentor support and deployment practice.
            </p>
          </div>

          <div>
            <div className="text-center max-w-3xl mx-auto mb-10">
              <h2 className="text-3xl md:text-[40px] font-black text-white tracking-tight mb-4 sd-font-outfit">
                Generative AI vs Agentic AI: Key Differences
              </h2>
              <p className="text-gray-400 text-base md:text-lg leading-relaxed">
                Generative AI creates content such as text, code and summaries. Agentic AI uses models to plan and finish tasks within set limits.
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#020408] max-w-4xl mx-auto">
              <table className="w-full table-fixed text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/10 bg-white/[0.03]">
                    <th className="w-1/3 py-4 px-6 text-xs font-extrabold uppercase tracking-wider text-[#10b981]">
                      Feature
                    </th>
                    <th className="w-1/3 py-4 px-6 text-xs font-extrabold uppercase tracking-wider text-[#10b981]">
                      Generative AI
                    </th>
                    <th className="w-1/3 py-4 px-6 text-xs font-extrabold uppercase tracking-wider text-[#10b981]">
                      Agentic AI
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 text-sm">
                  {genAiVsAgenticRows.map((row, idx) => (
                    <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                      <td className="w-1/3 py-4 px-6 font-bold text-white">{row.feature}</td>
                      <td className="w-1/3 py-4 px-6 text-gray-300">{row.genai}</td>
                      <td className="w-1/3 py-4 px-6 text-gray-300">{row.agentic}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-center text-sm text-gray-400 mt-6 max-w-3xl mx-auto leading-relaxed">
              Content tools need answer checks. Task tools need limits, logs and approval steps. Keep this in mind when you compare Agentic AI Online Courses. Look for control and testing, not just prompts.
            </p>
          </div>

          <div>
            <div className="text-center max-w-3xl mx-auto mb-10">
              <span className="inline-block bg-[#10b981]/15 text-[#10b981] font-extrabold text-[11px] uppercase tracking-[1.5px] px-5 py-2 rounded-full mb-5">
                Retrieval Architecture
              </span>
              <h2 className="text-3xl md:text-[40px] font-black text-white tracking-tight mb-4 sd-font-outfit">
                How Does Retrieval-Augmented Generation (RAG) Work?
              </h2>
              <p className="text-gray-400 text-base md:text-lg leading-relaxed">
                RAG links an LLM to an outside knowledge source. The app finds facts when a question arrives. It then gives them to the model as context.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {ragStages.map((stage, idx) => (
                <div
                  key={idx}
                  className="bg-[#020408] border border-white/10 rounded-2xl p-5 flex flex-col h-full"
                >
                  <span className="text-xs font-extrabold text-[#10b981] mb-2">
                    Stage {idx + 1}
                  </span>
                  <h3 className="text-base font-extrabold text-white mb-1.5 sd-font-outfit">
                    {stage.title}
                  </h3>
                  <p className="text-sm text-gray-400 leading-relaxed flex-1">{stage.desc}</p>
                </div>
              ))}
            </div>

            <p className="text-center text-sm text-gray-400 mt-6 max-w-3xl mx-auto leading-relaxed">
              RAG does not make every answer right. Old files, missed sections or model errors can still cause mistakes. Good Generative AI Training teaches you to test retrieval, fresh data and sources.
            </p>
          </div>
        </div>
      </section>

      {/* FIVE ENTERPRISE PROJECTS TABLE + TEST & SECURE AN AI AGENT */}
      <section className="py-16 md:py-24 px-6 bg-[#020408] border-t border-white/10">
        <div className="max-w-6xl mx-auto space-y-16">
          <div>
            <div className="text-center max-w-3xl mx-auto mb-10">
              <span className="inline-block bg-[#10b981]/15 text-[#10b981] font-extrabold text-[11px] uppercase tracking-[1.5px] px-5 py-2 rounded-full mb-5">
                Enterprise Capstones
              </span>
              <h2 className="text-3xl md:text-[40px] font-black text-white tracking-tight mb-4 sd-font-outfit">
                Five Enterprise Projects to Build Your Portfolio
              </h2>
              <p className="text-gray-400 text-base md:text-lg leading-relaxed">
                The Generative AI Certification Course includes five enterprise capstones.
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#0b0b0f] max-w-4xl mx-auto">
              <table className="w-full table-fixed text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/10 bg-white/[0.03]">
                    <th className="w-1/3 py-4 px-6 text-xs font-extrabold uppercase tracking-wider text-[#10b981]">
                      Project
                    </th>
                    <th className="w-1/3 py-4 px-6 text-xs font-extrabold uppercase tracking-wider text-[#10b981]">
                      Focus
                    </th>
                    <th className="w-1/3 py-4 px-6 text-xs font-extrabold uppercase tracking-wider text-[#10b981]">
                      Tools
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 text-sm">
                  {enterpriseProjectsTable.map((row, idx) => (
                    <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                      <td className="w-1/3 py-4 px-6 font-bold text-white">{row.project}</td>
                      <td className="w-1/3 py-4 px-6 text-gray-300">{row.focus}</td>
                      <td className="w-1/3 py-4 px-6 text-gray-400">{row.tools}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-center text-sm text-gray-400 mt-5 max-w-3xl mx-auto">
              For each project, explain the problem, your role, the data and your tests. Also note tool permissions and human review in every project.
            </p>
          </div>

          <div>
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="inline-block bg-[#10b981]/15 text-[#10b981] font-extrabold text-[11px] uppercase tracking-[1.5px] px-5 py-2 rounded-full mb-5">
                AI Safety & Evaluation
              </span>
              <h2 className="text-3xl md:text-[40px] font-black text-white tracking-tight mb-4 sd-font-outfit">
                How Do You Test and Secure an AI Agent?
              </h2>
              <p className="text-gray-400 text-base md:text-lg leading-relaxed">
                AI apps can fail in ways normal tests miss. A good Generative AI Certification Course teaches you to test for these risks.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {safetyAreas.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-[#0b0b0f] border border-white/10 rounded-2xl p-6 flex items-start gap-4 h-full"
                >
                  <ShieldCheck className="w-5 h-5 text-[#10b981] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-base font-extrabold text-white mb-1.5 sd-font-outfit">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-400 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-center text-sm text-gray-400 mt-6 max-w-3xl mx-auto">
              These steps do not remove every risk. They make your system easier to manage. In a Generative AI Certification Course, you practise this on real projects.
            </p>
          </div>
        </div>
      </section>

      {/* BENEFITS + WHO CAN JOIN + CAREER OPPORTUNITIES + HOW TO BUILD + WHY CHOOSE */}
      <section className="py-16 md:py-24 px-6 bg-[#0b0b0f] border-t border-white/10">
        <div className="max-w-6xl mx-auto space-y-16">
          <div>
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="inline-block bg-[#10b981]/15 text-[#10b981] font-extrabold text-[11px] uppercase tracking-[1.5px] px-5 py-2 rounded-full mb-5">
                Programme Benefits
              </span>
              <h2 className="text-3xl md:text-[40px] font-black text-white tracking-tight mb-4 sd-font-outfit">
                What Are the Benefits of Completing This Course?
              </h2>
              <p className="text-gray-400 text-base md:text-lg leading-relaxed">
                The Generative AI Certification Course builds skills across the full AI app lifecycle.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {courseBenefits.map((b, idx) => (
                <div
                  key={idx}
                  className="bg-[#020408] border border-white/10 rounded-2xl p-6 flex items-start gap-4 h-full"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#10b981] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-base font-extrabold text-white mb-1.5 sd-font-outfit">
                      {b.title}
                    </h3>
                    <p className="text-sm text-gray-400 leading-relaxed">{b.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#020408] border border-white/10 rounded-3xl p-8 md:p-10">
            <div className="text-center max-w-3xl mx-auto mb-8">
              <h2 className="text-2xl md:text-[34px] font-black text-white tracking-tight mb-3 sd-font-outfit">
                Who Can Join the Generative AI Certification Course Programme?
              </h2>
              <p className="text-gray-400 text-base">
                The programme starts with a foundation phase and focuses on engineering.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
              {eligibleAudiences.map((aud, idx) => (
                <div
                  key={idx}
                  className="bg-[#0b0b0f] border border-white/10 rounded-xl p-4 flex items-center gap-3"
                >
                  <Users className="w-5 h-5 text-[#10b981] shrink-0" />
                  <span className="text-sm text-gray-200 font-medium">{aud}</span>
                </div>
              ))}
            </div>
            <p className="text-center text-sm text-gray-400 max-w-3xl mx-auto">
              New to coding? Check the prerequisites with Atorax first. Compare Generative AI Courses by the coding level they expect.
            </p>
          </div>

          <div className="max-w-4xl mx-auto text-center">
            <div className="max-w-3xl mx-auto mb-8">
              <span className="inline-block bg-[#10b981]/15 text-[#10b981] font-extrabold text-xs uppercase tracking-[1.5px] px-5 py-2 rounded-full mb-5">
                Career Opportunities
              </span>
              <h2 className="text-3xl md:text-[40px] font-black text-white tracking-tight mb-4 sd-font-outfit">
                Career Opportunities After the Generative AI Certification Course
              </h2>
              <p className="text-gray-400 text-base md:text-lg leading-relaxed">
                Your options depend on your skills, projects and interview performance.
              </p>
            </div>

            <button
              type="button"
              aria-expanded={showSalaryTable}
              onClick={() => setShowSalaryTable((prev) => !prev)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-emerald-500/30 bg-[#020408] text-emerald-300 font-bold text-sm hover:border-emerald-400 transition-colors cursor-pointer"
            >
              <span>Compare all roles &amp; indicative salary ranges</span>
              <ChevronDown
                size={16}
                className={`transition-transform duration-300 ${showSalaryTable ? "rotate-180" : ""}`}
              />
            </button>

            {showSalaryTable && (
              <div className="mt-6 space-y-4">
                <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#020408]">
                  <table className="w-full table-fixed text-left border-collapse">
                    <thead>
                      <tr className="border-b border-white/10 bg-white/[0.03]">
                        <th className="w-1/3 py-4 px-6 text-xs font-extrabold uppercase tracking-wider text-[#10b981]">
                          Role
                        </th>
                        <th className="w-1/3 py-4 px-6 text-xs font-extrabold uppercase tracking-wider text-[#10b981]">
                          Average Range
                        </th>
                        <th className="w-1/3 py-4 px-6 text-xs font-extrabold uppercase tracking-wider text-[#10b981]">
                          Highest Listed
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10 text-sm">
                      {salaryRows.map((row, idx) => (
                        <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                          <td className="w-1/3 py-4 px-6 font-bold text-white">{row.role}</td>
                          <td className="w-1/3 py-4 px-6 text-emerald-400 font-semibold">{row.avg}</td>
                          <td className="w-1/3 py-4 px-6 text-gray-300 font-semibold">{row.high}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="text-xs text-gray-400">
                  *Indicative salary ranges in India; not guaranteed earnings. Pay depends on company, location, skills and interviews.
                </p>
              </div>
            )}
          </div>

          <div>
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="inline-block bg-[#10b981]/15 text-[#10b981] font-extrabold text-[11px] uppercase tracking-[1.5px] px-5 py-2 rounded-full mb-5">
                Career Roadmap
              </span>
              <h2 className="text-3xl md:text-[40px] font-black text-white tracking-tight mb-4 sd-font-outfit">
                How to Build a Career After the Course?
              </h2>
              <p className="text-gray-400 text-base md:text-lg leading-relaxed">
                Finishing a Generative AI Certification Course is only the first step. Practice turns learning into proof.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {careerSteps.map((step, idx) => (
                <div
                  key={idx}
                  className="bg-[#020408] border border-white/10 rounded-2xl p-6 flex flex-col h-full"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span className="px-2.5 py-1 rounded-lg bg-[#10b981]/15 text-[#10b981] font-extrabold text-xs">
                      Step {idx + 1}
                    </span>
                    <h3 className="text-base font-extrabold text-white sd-font-outfit">
                      {step.title}
                    </h3>
                  </div>
                  <p className="text-sm text-gray-400 leading-relaxed flex-1">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="inline-block bg-[#10b981]/15 text-[#10b981] font-extrabold text-[11px] uppercase tracking-[1.5px] px-5 py-2 rounded-full mb-5">
                Why Atorax
              </span>
              <h2 className="text-3xl md:text-[40px] font-black text-white tracking-tight mb-4 sd-font-outfit">
                Why Choose Atorax for Your AI Engineering Journey?
              </h2>
              <p className="text-gray-400 text-base md:text-lg leading-relaxed">
                The Generative AI and Agentic AI Course joins LLM apps, retrieval, agents and infrastructure in one roadmap.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
              {whyChooseReasons.map((reason, idx) => (
                <div
                  key={idx}
                  className="bg-[#020408] border border-white/10 rounded-2xl p-6 flex flex-col h-full"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <Award className="w-5 h-5 text-[#10b981] shrink-0" />
                    <h3 className="text-base font-extrabold text-white sd-font-outfit">
                      {reason.title}
                    </h3>
                  </div>
                  <p className="text-sm text-gray-400 leading-relaxed flex-1">{reason.desc}</p>
                </div>
              ))}
            </div>

            <div className="text-center">
              <button
                onClick={onOpenModal}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#10b981] hover:bg-[#059669] text-white font-bold text-sm transition-colors cursor-pointer"
              >
                <span>Apply Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default AgenticGenAISeoContent;
