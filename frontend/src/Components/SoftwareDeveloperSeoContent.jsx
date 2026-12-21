import React from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const learningPillars = [
  {
    num: "01",
    title: "Programming Fundamentals",
    desc: "It begins with Java and Python. Here you learn programming basics like syntax, variables, loops, functions, and OOP. OOP involves classes, objects and inheritance, among others. This will help keep your code neat even as the teams grow larger. Strong Software Development Courses always begin here.",
  },
  {
    num: "02",
    title: "Data Structures and Algorithms",
    desc: "You practise arrays, linked lists, trees, graphs and recursion. You also learn time and space complexity. This shows why one solution runs faster than another.",
  },
  {
    num: "03",
    title: "Database Management",
    desc: "Most apps need to store data. You learn SQL, NoSQL and MongoDB. You practise queries and relationships. Good Online Software Engineering Courses teach these skills with real use cases.",
  },
  {
    num: "04",
    title: "Frontend Development",
    desc: "You use React and Next.js to build screens. JavaScript and TypeScript add features. You also connect screens to backend APIs in our Software Development Courses.",
  },
  {
    num: "05",
    title: "Backend Development",
    desc: "You use Spring Boot and FastAPI to build servers. You create REST APIs and connect databases. You also add login and secure access.",
  },
  {
    num: "06",
    title: "Cloud, DevOps and AI",
    desc: "A live app needs deployment. You learn AWS, Docker, Kubernetes, Git and GitHub Actions. You also use GitHub Copilot, Cursor AI and Claude. OpenAI APIs, RAG and agents show you how to build AI apps. You learn to use AI as a helper, then check every output. A modern Software Developer Course Online should teach this.",
  },
];

const benefitsList = [
  {
    title: "Learn the full build cycle",
    desc: "See how apps move from code to live deployment.",
  },
  {
    title: "Gain project experience",
    desc: "Build six capstone projects for different business needs.",
  },
  {
    title: "Understand AI tools",
    desc: "Use AI to code faster, then check every output.",
  },
  {
    title: "Work with modern tech",
    desc: "Practise Java, Python, React, AWS and Docker.",
  },
  {
    title: "Build a portfolio",
    desc: "Show clear GitHub projects to recruiters.",
  },
  {
    title: "Prepare for interviews",
    desc: "Get mock interviews and one year of interview support. These are not job guarantees.",
  },
  {
    title: "Learn live",
    desc: "Ask doubts in class and revise with lifetime recordings.",
  },
];

const careerRolesTable = [
  {
    role: "Software Development Engineer",
    resp: "Build, test and maintain software features",
    skills: "Java, Python, DSA, APIs",
    detail:
      "An SDE works on app features, code quality and bug fixes. You need coding skills and a habit of solving problems. Strong Software Development Courses help you build this base.",
  },
  {
    role: "Backend Developer",
    resp: "Build server logic and app services",
    skills: "Spring Boot, Node.js, FastAPI, databases",
    detail:
      "A backend developer handles server tasks. These include APIs, database links, login and business logic.",
  },
  {
    role: "Full Stack Developer",
    resp: "Work on the frontend and the backend",
    skills: "React, Next.js, APIs, databases",
    detail:
      "This role covers both the frontend and the backend. You build screens, connect services and manage app data.",
  },
  {
    role: "Cloud and DevOps Engineer",
    resp: "Support app deployment and infrastructure",
    skills: "AWS, Docker, Kubernetes, CI/CD",
    detail:
      "These engineers manage infrastructure, deployment and automation. They help teams release and maintain apps.",
  },
  {
    role: "AI Application Developer",
    resp: "Add AI services to software apps",
    skills: "Python, OpenAI API, LangChain",
    detail:
      "This role adds AI to software products. You may work with AI APIs, language models and retrieval tools. A good Software Developer Course Online should cover these skills.",
  },
  {
    role: "System Design Roles",
    resp: "Plan app parts and architecture",
    skills: "HLD, LLD, databases, design principles",
    detail:
      "These roles plan how app parts work together and how data moves. They also plan for changing needs. They usually need engineering experience.",
  },
];

const postCourseSteps = [
  {
    title: "Strengthen the core",
    desc: "Revise Java or Python, OOP and DSA.",
  },
  {
    title: "Build and deploy projects",
    desc: "Start small, then try a full-stack or AI app. Deploy it so recruiters see a live demo.",
  },
  {
    title: "Polish GitHub",
    desc: "Use clear repo names, README files and screenshots.",
  },
  {
    title: "Update your resume and LinkedIn",
    desc: "List only skills you can explain.",
  },
  {
    title: "Practise interviews",
    desc: "Revise DSA, system design and your project choices.",
  },
  {
    title: "Apply smartly",
    desc: "Target entry-level and junior roles. Match your skills to each job post.",
  },
];

const whyChooseItems = [
  { title: "24-week roadmap", desc: "A clear path from basics to advanced topics." },
  { title: "120+ live class hours", desc: "Learn with guided sessions." },
  { title: "Senior engineer mentorship", desc: "Get help with your doubts." },
  { title: "Six capstone projects", desc: "Build apps for real business needs." },
  { title: "Mock interviews", desc: "Practise DSA, system design and HR rounds." },
  { title: "Lifetime access", desc: "Watch recordings anytime and earn a certificate." },
];

export const programmeSummaryRows = [
  { label: "Programme Name", value: "Software Developer with AI" },
  { label: "Duration", value: "24 weeks" },
  { label: "Learning Format", value: "Online" },
  { label: "Live Engineering Classes", value: "120+ hours" },
  { label: "Capstone Projects", value: "Six" },
  { label: "Mentorship", value: "Senior engineer guidance" },
  { label: "Interview Preparation", value: "150+ coding problems and 10+ mock interviews" },
  { label: "Interview Support", value: "One year" },
  { label: "Total Programme Fee", value: "₹1,11,999 + 18% GST" },
  { label: "Seat Reservation", value: "₹20,000 + 18% GST" },
  { label: "Payment Options", value: "Full payment or instalments" },
];

export default function SoftwareDeveloperSeoContent({ onOpenModal }) {
  return (
    <>
      {/* 1. How Atorax Prepares You + What Will You Learn */}
      <section className="py-24 px-6 bg-[#020408] border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block bg-[#6366f1]/15 text-[#818cf8] font-extrabold text-[11px] uppercase tracking-[1.5px] px-5 py-2 rounded-full mb-5">
              Programme Overview
            </span>
            <h2 className="text-3xl md:text-[42px] font-black sd-font-outfit text-white tracking-tight leading-tight mb-5">
              How Atorax Software Development Courses Prepare You for Real Work
            </h2>
            <div className="space-y-4 text-gray-400 text-base leading-relaxed">
              <p className="m-0">
                Atorax is an online tech training company in India. Its Software Development Courses
                take you from basics to full applications. You learn how apps work. You manage data,
                build APIs, test code and deploy software. Each step builds on the one before it.
              </p>
              <p className="m-0">
                The programme mixes Software Engineering Online Courses with hands-on tasks. You use
                Java, Python, React, Spring Boot, AWS and AI tools. You also see how real teams work,
                which many Online Software Engineering Courses skip. You get 120+ live class hours
                and six capstone projects, guided by senior engineers at every step.
              </p>
            </div>
          </div>

          <div className="text-center max-w-3xl mx-auto mb-12">
            <h3 className="text-2xl md:text-[34px] font-black sd-font-outfit text-white tracking-tight mb-3">
              What Will You Learn in the Software Development Courses?
            </h3>
            <p className="text-gray-400 text-base leading-relaxed m-0">
              An app has several linked parts. The frontend is what users see, the backend runs the
              logic, databases store data, and APIs let systems talk to each other. You build
              coding basics first, then build, test and deploy full apps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {learningPillars.map((item) => (
              <div
                key={item.num}
                className="h-full rounded-2xl bg-[#0A0D12] border border-white/10 p-6 sm:p-7 flex flex-col gap-3"
              >
                <span className="text-xs font-bold text-[#818cf8] uppercase tracking-wider">
                  {item.num}
                </span>
                <h4 className="text-lg font-bold text-white m-0">{item.title}</h4>
                <p className="text-sm text-gray-400 leading-relaxed m-0">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Benefits & Why Choose Atorax */}
      <section className="py-24 px-6 bg-[#050505] border-t border-white/5">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">
          <div className="rounded-3xl bg-[#0A0D12] border border-white/10 p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <span className="inline-block bg-[#6366f1]/15 text-[#818cf8] font-extrabold text-[11px] uppercase tracking-[1.5px] px-4 py-1.5 rounded-full mb-5">
                Key Benefits
              </span>
              <h2 className="text-2xl md:text-3xl font-black sd-font-outfit text-white leading-tight mb-3">
                What Are the Benefits of Completing These Software Development Courses?
              </h2>
              <p className="text-gray-400 text-sm mb-7 leading-relaxed">
                These Software Development Courses link coding skills with real projects and career prep.
              </p>
              <ul className="space-y-4">
                {benefitsList.map((b) => (
                  <li key={b.title} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#818cf8] shrink-0 mt-0.5" />
                    <p className="text-sm text-gray-300 leading-relaxed m-0">
                      <strong className="text-white">{b.title}:</strong> {b.desc}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-3xl bg-[#0B0F14] border border-white/10 p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <span className="inline-block bg-[#6366f1]/15 text-[#818cf8] font-extrabold text-[11px] uppercase tracking-[1.5px] px-4 py-1.5 rounded-full mb-5">
                Why Atorax
              </span>
              <h2 className="text-2xl md:text-3xl font-black sd-font-outfit text-white leading-tight mb-3">
                Why Choose Atorax Software Development Courses?
              </h2>
              <p className="text-gray-400 text-sm mb-7 leading-relaxed">
                Atorax focuses on practical skills and career prep for learners who want guided study.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {whyChooseItems.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl bg-white/[0.03] border border-white/10 p-4 flex flex-col justify-center"
                  >
                    <h4 className="text-sm font-bold text-white mb-1">{item.title}</h4>
                    <p className="text-xs text-gray-400 leading-relaxed m-0">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenModal}
              className="w-full sm:w-fit px-7 py-3.5 rounded-xl bg-[#6366f1] hover:bg-[#4f46e5] text-white text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              Connect 1:1 With Atorax Mentors <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* 3. Career Opportunities, Roles & How to Build a Career */}
      <section className="py-24 px-6 bg-[#020408] border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-block bg-[#6366f1]/15 text-[#818cf8] font-extrabold text-[11px] uppercase tracking-[1.5px] px-5 py-2 rounded-full mb-5">
              Career Opportunities
            </span>
            <h2 className="text-3xl md:text-[42px] font-black sd-font-outfit text-white tracking-tight leading-tight mb-4">
              Career Opportunities After Completing the Programme
            </h2>
            <p className="text-gray-400 text-base leading-relaxed m-0">
              You can use software skills in many fields, including tech, finance, healthcare,
              education and retail. Your role depends on your skills, projects, interview results
              and the employer. Software Development Online Courses help most with steady practice.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#0A0D12] mb-16">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-white/10 text-gray-300 bg-white/[0.03]">
                  <th className="p-4 sm:px-6 font-semibold w-[28%]">Career Role</th>
                  <th className="p-4 sm:px-6 font-semibold w-[40%]">Main Responsibilities</th>
                  <th className="p-4 sm:px-6 font-semibold w-[32%]">Relevant Skills</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {careerRolesTable.map((r) => (
                  <tr key={r.role} className="hover:bg-white/[0.02] transition-colors">
                    <td className="p-4 sm:px-6 font-semibold text-white">{r.role}</td>
                    <td className="p-4 sm:px-6 text-gray-300">{r.resp}</td>
                    <td className="p-4 sm:px-6 text-gray-400">{r.skills}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="text-center max-w-2xl mx-auto mb-10">
            <h3 className="text-2xl md:text-3xl font-black sd-font-outfit text-white">
              What Does Each Career Role Involve?
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {careerRolesTable.map((r) => (
              <div
                key={r.role}
                className="h-full rounded-2xl bg-[#0A0D12] border border-white/10 p-6 flex flex-col"
              >
                <h4 className="text-base font-bold text-white mb-2">{r.role}</h4>
                <p className="text-sm text-gray-400 leading-relaxed m-0">{r.detail}</p>
              </div>
            ))}
          </div>

          <div className="max-w-4xl mx-auto rounded-2xl bg-[#0A0D12] border border-white/10 p-6 text-center text-sm text-gray-300 leading-relaxed space-y-2 mb-16">
            <p className="m-0">
              Atorax lists one year of interview support, 20 guaranteed interview calls and 500+ hiring
              companies. These are chances, not a job guarantee. Your result depends on your skills,
              practice, interview performance and open roles.
            </p>
            <p className="m-0 text-gray-400">
              Pay also varies by role, experience, city, company and skill. Check current job
              posts instead of assuming a course promises a set salary.
            </p>
          </div>

          <div className="text-center max-w-2xl mx-auto mb-10">
            <h3 className="text-2xl md:text-3xl font-black sd-font-outfit text-white mb-2">
              How to Build a Career After the Software Development Courses?
            </h3>
            <p className="text-sm text-gray-400 m-0">
              Finishing a course is only one step. Practice turns learning into proof.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {postCourseSteps.map((s, idx) => (
              <div
                key={s.title}
                className="h-full rounded-2xl bg-white/[0.03] border border-white/10 p-6 flex flex-col"
              >
                <span className="text-xs font-bold text-[#818cf8]">Step 0{idx + 1}</span>
                <h4 className="text-base font-bold text-white mt-1.5 mb-2">{s.title}</h4>
                <p className="text-sm text-gray-400 leading-relaxed m-0">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
