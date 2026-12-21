import React, { useState } from "react";
import {
  CheckCircle2,
  Code2,
  Layout,
  Server,
  Database,
  ShieldCheck,
  BrainCircuit,
  Cloud,
  Briefcase,
  Award,
  Users,
  ChevronDown,
  ArrowRight,
} from "lucide-react";

const learningPillars = [
  {
    num: "01",
    title: "Web Development Fundamentals",
    icon: Code2,
    paragraphs: [
      "You start with HTML, CSS and JavaScript. HTML builds the page structure. CSS controls the look. JavaScript adds action.",
      "You learn layouts, forms and responsive pages. Flexbox and Grid help you arrange items on any screen. JavaScript covers variables, functions, loops, DOM and async code. You use these to build form checks, menus and live content.",
    ],
  },
  {
    num: "02",
    title: "Frontend Development with React and Next.js",
    icon: Layout,
    paragraphs: [
      "Frontend is what users see and use. React helps you build reusable components and manage state in the Full Stack Web Development Course. You learn how data moves between components and how events change a page. Hooks manage behaviour. React Router handles navigation.",
      "Next.js adds routing and page rendering. Tailwind CSS speeds up styling. You can build dashboards, task tools and SaaS screens. A good Full Stack Developer Course Online teaches these skills with real practice.",
    ],
  },
  {
    num: "03",
    title: "Backend Development with Node.js and Express",
    icon: Server,
    paragraphs: [
      "The backend works behind the screen. It handles requests, rules, user access and databases.",
      "Node.js runs JavaScript on the server. Express organises routes and API endpoints. You learn how REST APIs link the frontend and backend.",
      "Here is an example. A user creates an account. The frontend sends the details. The backend checks them and saves them in the database.",
    ],
  },
  {
    num: "04",
    title: "Database Management",
    icon: Database,
    paragraphs: [
      "Apps need a safe place to store data. You learn MongoDB, PostgreSQL and Prisma in the Full Stack Web Development Course. MongoDB stores documents. PostgreSQL uses tables and links.",
      "You practise creating, reading, updating and deleting records. These are called CRUD actions. Good database design keeps apps fast and data correct.",
    ],
  },
  {
    num: "05",
    title: "APIs, Authentication and Security",
    icon: ShieldCheck,
    paragraphs: [
      "APIs let app parts talk to each other. A frontend asks for data. The backend gets it from the database.",
      "Authentication checks who you are. Authorisation decides what you can do. An admin may manage products. A customer may view only their own account. Strong Full Stack Developer Training covers these access rules.",
    ],
  },
  {
    num: "06",
    title: "AI Integration in Web Applications",
    icon: BrainCircuit,
    paragraphs: [
      "Modern apps use AI for content, search, documents and support. You learn OpenAI and Gemini APIs. You also use Cursor AI and GitHub Copilot.",
      "These tools suggest code and spot errors. But you must review and test every output. You stay responsible for quality and safety.",
    ],
  },
  {
    num: "07",
    title: "Deployment and Development Workflows",
    icon: Cloud,
    paragraphs: [
      "An app must go live before users can use it. You learn Git, GitHub, Docker, CI/CD and AWS. Git tracks changes. Docker packs the app with its needs. CI/CD automates releases. A solid Full Stack Web Developer Course also teaches these steps.",
    ],
  },
];

const courseBenefits = [
  {
    title: "Frontend and backend",
    desc: "Build screens, servers and databases.",
  },
  {
    title: "Projects",
    desc: "Complete 8+ projects, including CRM and e-commerce.",
  },
  {
    title: "AI skills",
    desc: "Connect AI APIs to your apps.",
  },
  {
    title: "Portfolio",
    desc: "Show live demos on GitHub.",
  },
  {
    title: "Interview prep",
    desc: "Practise in mock interviews. 10 guaranteed interview calls, not job guarantees.",
  },
  {
    title: "Live classes",
    desc: "Ask doubts and revise with recordings.",
  },
];

const portfolioProjects = [
  {
    project: "Responsive Business Website",
    tech: "HTML5, CSS3, Flexbox",
    practise: "Page structure and responsive layouts",
  },
  {
    project: "React Task Management App",
    tech: "React, Hooks, Vite",
    practise: "Components, state and user interaction",
  },
  {
    project: "Full-Stack CRM System",
    tech: "Next.js, Node.js, PostgreSQL",
    practise: "Customer records and backend operations",
  },
  {
    project: "E-commerce Platform",
    tech: "React, Express, MongoDB",
    practise: "Product, cart and order workflows",
  },
  {
    project: "AI Business Assistant",
    tech: "OpenAI or Gemini APIs, Node.js",
    practise: "AI integration and API communication",
  },
  {
    project: "AI SaaS Product",
    tech: "Next.js, Tailwind CSS",
    practise: "Interfaces and subscription-related features",
  },
];

const audienceTracks = [
  {
    tag: "0–2 Years",
    title: "Junior Full Stack Developers",
    desc: "Move from HTML and CSS to React, Node.js, REST APIs and databases.",
  },
  {
    tag: "2–6 Years",
    title: "AI and Full Stack Engineers",
    desc: "Add AI features to SaaS products.",
  },
  {
    tag: "6–10+ Years",
    title: "Architects and Tech Leads",
    desc: "Explore architecture, security and leadership. Ask how deep the advanced topics go.",
  },
];

const careerActionSteps = [
  {
    title: "Strengthen the core",
    desc: "Revise HTML, CSS and JavaScript. Write clean code.",
  },
  {
    title: "Build and deploy",
    desc: "Begin with a website, and then test out a CRM or an AI application. Deploy it in such a way that recruiters can see a demonstration of the software.",
  },
  {
    title: "Tidy up GitHub",
    desc: "Use clean repository names, a README and screenshots.",
  },
  {
    title: "Edit your CV/LinkedIn",
    desc: "Include only those skills about which you know.",
  },
  {
    title: "Practice interviews",
    desc: "Update yourself on JavaScript, React, APIs, and databases.",
  },
  {
    title: "Apply smartly",
    desc: "Target entry-level roles and internships. Match your skills to each job post.",
  },
];

const careerRoles = [
  {
    role: "Junior Full Stack Developer",
    resp: "Build frontend and backend features",
    skills: "React, Node.js, databases",
  },
  {
    role: "Frontend Engineer",
    resp: "Create responsive user interfaces",
    skills: "HTML, CSS, JavaScript, React",
  },
  {
    role: "Backend Engineer",
    resp: "Build APIs and manage application data",
    skills: "Node.js, Express, databases",
  },
  {
    role: "MERN Stack Developer",
    resp: "Develop applications using MongoDB, Express, React and Node.js",
    skills: "MERN stack",
  },
  {
    role: "AI Integration Engineer",
    resp: "Connect AI services with web applications",
    skills: "AI APIs, JavaScript, backend development",
  },
  {
    role: "Product Engineer",
    resp: "Work on product features and application performance",
    skills: "Full-stack development and problem-solving",
  },
  {
    role: "Tech Lead",
    resp: "Guide technical decisions and development work",
    skills: "Architecture, communication and engineering experience",
  },
];

const roleExplanations = [
  {
    title: "What Does a Full Stack Developer Do?",
    paragraphs: [
      "A full stack developer works on many parts of an app. They build screens, connect APIs and manage databases. They also help fix bugs. The Full Stack Web Development Course prepares you for this wide role.",
      "In small teams, one developer may handle many parts. In large firms, the work is split. Separate teams handle frontend, backend, databases and infrastructure.",
    ],
  },
  {
    title: "What Does a Frontend Engineer Do?",
    paragraphs: [
      "A frontend engineer builds what users see. This includes layouts, menus, forms, dashboards and live features.",
      "You need HTML, CSS and JavaScript. You also need a framework like React. A good Full Stack Developer Course teaches these tools together.",
    ],
  },
  {
    title: "What Does a Backend Engineer Do?",
    paragraphs: [
      "A backend engineer builds the server side of an app. They work with APIs, logic, databases and login systems. They also process data.",
      "You need to know how apps handle requests and store information.",
    ],
  },
  {
    title: "What Does an AI Integration Engineer Do?",
    paragraphs: [
      "An AI integration engineer connects AI services to software. They link APIs, manage prompts and handle responses. They also build app features powered by AI. A strong Full Stack Web Development Course now covers these skills too.",
    ],
  },
];

const salaryRows = [
  { role: "AI-Powered Full Stack Developer", avg: "₹12-20 LPA", high: "₹40 LPA" },
  { role: "Frontend Engineer", avg: "₹10-18 LPA", high: "₹32 LPA" },
  { role: "Backend Engineer", avg: "₹12-22 LPA", high: "₹38 LPA" },
  { role: "AI Integration Engineer", avg: "₹16-28 LPA", high: "₹50 LPA" },
  { role: "MERN Stack Developer", avg: "₹10-16 LPA", high: "₹30 LPA" },
];

const whyChooseReasons = [
  {
    title: "16-week roadmap",
    desc: "Our Full Stack Developer Training covers a clear path from frontend to AI and deployment.",
  },
  {
    title: "Live interactive classes",
    desc: "Ask doubts in session and revise with recordings in this Full Stack Development Course.",
  },
  {
    title: "8+ practical projects",
    desc: "Build websites, CRM tools, e-commerce and AI apps.",
  },
  {
    title: "Expert mentors",
    desc: "Get guidance on concepts and projects.",
  },
  {
    title: "Career support",
    desc: "Get resume help, mock interviews and coding practice.",
  },
  {
    title: "Hiring network",
    desc: "The programme lists 500+ hiring companies.",
  },
];

export const aiFullStackSummaryRows = [
  { label: "Duration", value: "16 weeks" },
  { label: "Format", value: "Live interactive classes" },
  { label: "Projects", value: "8+ projects" },
  { label: "Interview opportunities", value: "10 Guaranteed interview calls" },
  { label: "Hiring network", value: "500+ companies" },
  { label: "Recordings", value: "Lifetime access" },
  { label: "Programme fee", value: "₹45,999 + 18% GST" },
  { label: "Seat reservation", value: "₹10,000 + 18% GST" },
];

const AIFullStackSeoContent = ({ onOpenModal }) => {
  const [showSalaryTable, setShowSalaryTable] = useState(false);

  return (
    <>
      {/* HOW ATORAX PREPARES YOU + WHAT WILL YOU LEARN */}
      <section className="py-16 md:py-24 px-6 bg-[#050505] border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="inline-block bg-[#10b981]/15 text-[#10b981] font-extrabold text-[11px] uppercase tracking-[1.5px] px-5 py-2 rounded-full mb-5">
              Modern Full-Stack Engineering
            </span>
            <h2 className="text-3xl md:text-[42px] font-black text-white tracking-tight mb-5 ag-font-outfit leading-[1.15]">
              How Atorax Prepares You for Modern Full-Stack Roles
            </h2>
            <div className="space-y-4 text-gray-300 text-base md:text-lg leading-[1.7] max-w-[70ch] mx-auto">
              <p>
                A full stack developer works on both sides of an app—building the frontend users see and the backend that handles data, logic, authentication and APIs. Atorax adds AI integration to this 16-week live online programme.
              </p>
              <p>
                Think of an online store: customers browse products, add items to a cart and pay on the frontend while the backend manages stock, orders and database records. Learning how a full app is planned, built, tested and deployed is why one language alone is not enough.
              </p>
            </div>
          </div>

          <div className="text-center max-w-3xl mx-auto mb-10">
            <h3 className="text-2xl md:text-[34px] font-black text-white tracking-tight mb-3 ag-font-outfit">
              What Will You Learn in the Atorax Programme?
            </h3>
            <p className="text-gray-400 text-base md:text-lg leading-relaxed">
              The programme covers the main parts of a modern web app. Each part builds a new skill. The Full Stack Web Development Course teaches them in a clear order.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {learningPillars.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.num}
                  className="bg-[#0a0a0a] border border-white/10 rounded-2xl p-6 flex flex-col h-full hover:border-[#10b981]/40 transition-colors"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-[#10b981]/10 border border-[#10b981]/25 flex items-center justify-center text-[#10b981]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-extrabold text-[#10b981] bg-[#10b981]/10 px-3 py-1 rounded-full whitespace-nowrap tabular-nums">
                      {item.num}
                    </span>
                  </div>
                  <h4 className="text-lg font-extrabold text-white mb-3 ag-font-outfit">
                    {item.title}
                  </h4>
                  <div className="space-y-2.5 text-sm text-gray-400 leading-relaxed flex-1">
                    {item.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="py-16 md:py-24 px-6 bg-[#0a0a0a] border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-block bg-[#10b981]/15 text-[#10b981] font-extrabold text-[11px] uppercase tracking-[1.5px] px-5 py-2 rounded-full mb-5">
              Programme Advantages
            </span>
            <h2 className="text-3xl md:text-[42px] font-black text-white tracking-tight mb-4 ag-font-outfit">
              What Are the Benefits of Completing This Course?
            </h2>
            <p className="text-gray-400 text-base md:text-lg leading-relaxed">
              Atorax&apos;s Full Stack Web Development Course ties your coding skills together. This Full Stack Developer Course gives you:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courseBenefits.map((benefit, idx) => (
              <div
                key={idx}
                className="bg-[#050505] border border-white/10 rounded-2xl p-6 flex items-start gap-4 h-full hover:border-[#10b981]/40 transition-colors"
              >
                <CheckCircle2 className="w-5 h-5 text-[#10b981] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-base font-extrabold text-white mb-1.5 ag-font-outfit">
                    {benefit.title}
                  </h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{benefit.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PORTFOLIO PROJECTS TABLE */}
      <section className="py-16 md:py-24 px-6 bg-[#050505] border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <div>
            <div className="text-center max-w-3xl mx-auto mb-10">
              <span className="inline-block bg-[#10b981]/15 text-[#10b981] font-extrabold text-[11px] uppercase tracking-[1.5px] px-5 py-2 rounded-full mb-5">
                Portfolio Matrix
              </span>
              <h2 className="text-3xl md:text-[40px] font-black text-white tracking-tight mb-4 ag-font-outfit">
                Projects You Can Add to Your Portfolio
              </h2>
              <p className="text-gray-400 text-base md:text-lg leading-relaxed">
                The Full Stack Web Development Course puts project work at the centre. You build 8+ projects. A portfolio gives recruiters real work to review. A good Full Stack Web Developer Course helps you explain how each project works.
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#0a0a0a]">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/10 bg-white/[0.03]">
                    <th className="py-4 px-5 text-xs font-extrabold uppercase tracking-wider text-[#10b981]">
                      Project
                    </th>
                    <th className="py-4 px-5 text-xs font-extrabold uppercase tracking-wider text-[#10b981]">
                      Technologies and Skills
                    </th>
                    <th className="py-4 px-5 text-xs font-extrabold uppercase tracking-wider text-[#10b981]">
                      What You Practise
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 text-sm">
                  {portfolioProjects.map((row, idx) => (
                    <tr key={idx} className="even:bg-white/[0.02] hover:bg-white/[0.04] transition-colors">
                      <td className="py-4 px-5 font-bold text-white">{row.project}</td>
                      <td className="py-4 px-5 text-gray-300">{row.tech}</td>
                      <td className="py-4 px-5 text-gray-400">{row.practise}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-center text-sm text-gray-400 mt-5 max-w-3xl mx-auto">
              Know each project&apos;s user problem, features, data and deployment. Keep your code clean on GitHub. Compare every Full Stack Developer Course by its project depth.
            </p>
          </div>
        </div>
      </section>

      {/* WHO SHOULD JOIN + HOW TO BUILD A CAREER */}
      <section className="py-16 md:py-24 px-6 bg-[#0a0a0a] border-t border-white/5">
        <div className="max-w-6xl mx-auto space-y-16">
          <div>
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="inline-block bg-[#10b981]/15 text-[#10b981] font-extrabold text-[11px] uppercase tracking-[1.5px] px-5 py-2 rounded-full mb-5">
                Eligibility & Tracks
              </span>
              <h2 className="text-3xl md:text-[40px] font-black text-white tracking-tight mb-4 ag-font-outfit">
                Who Should Join This Programme?
              </h2>
              <p className="text-gray-400 text-base md:text-lg leading-relaxed">
                Atorax offers three tracks based on experience.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {audienceTracks.map((track, idx) => (
                <div
                  key={idx}
                  className="bg-[#050505] border border-white/10 rounded-2xl p-6 flex flex-col h-full hover:border-[#10b981]/40 transition-colors"
                >
                  <div className="flex items-center justify-between mb-4">
                    <Users className="w-5 h-5 text-[#10b981]" />
                    <span className="text-xs font-extrabold text-[#10b981] bg-[#10b981]/10 px-3 py-1 rounded-full">
                      {track.tag}
                    </span>
                  </div>
                  <h3 className="text-lg font-extrabold text-white mb-2 ag-font-outfit">
                    {track.title}
                  </h3>
                  <p className="text-sm text-gray-400 leading-relaxed flex-1">{track.desc}</p>
                </div>
              ))}
            </div>

            <p className="text-center text-sm text-gray-400 mt-6 max-w-3xl mx-auto leading-relaxed">
              Graduates, career changers and working developers can pick a Full Stack Web Developer Course or a Full Stack Web Development Online Course. Ask about study hours and skill checks first. Beginners can start with the basics, but plan to practise outside class.
            </p>
          </div>

          <div>
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="inline-block bg-[#10b981]/15 text-[#10b981] font-extrabold text-[11px] uppercase tracking-[1.5px] px-5 py-2 rounded-full mb-5">
                Career Playbook
              </span>
              <h2 className="text-3xl md:text-[40px] font-black text-white tracking-tight mb-4 ag-font-outfit">
                How to Build a Career After the Full Stack Web Development Course
              </h2>
              <p className="text-gray-400 text-base md:text-lg leading-relaxed">
                Finishing a course is only one step. A Full Stack Developer Course Online gives you structure, but regular practice drives your progress.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {careerActionSteps.map((step, idx) => (
                <div
                  key={idx}
                  className="bg-[#050505] border border-white/10 rounded-2xl p-6 flex flex-col h-full hover:border-[#10b981]/40 transition-colors"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span className="px-2.5 py-1 rounded-lg bg-[#10b981]/15 text-[#10b981] font-extrabold text-xs whitespace-nowrap tabular-nums shrink-0">
                      Step {idx + 1}
                    </span>
                    <h3 className="text-base font-extrabold text-white ag-font-outfit">
                      {step.title}
                    </h3>
                  </div>
                  <p className="text-sm text-gray-400 leading-relaxed flex-1">{step.desc}</p>
                </div>
              ))}
            </div>
            <p className="text-center text-sm text-gray-400 mt-6">
              A Full Stack Web Development Online Course lets you join from anywhere in India.
            </p>
          </div>
        </div>
      </section>

      {/* CAREER OPPORTUNITIES + ROLE DETAILS + SALARY */}
      <section className="py-16 md:py-24 px-6 bg-[#050505] border-t border-white/5">
        <div className="max-w-6xl mx-auto space-y-16">
          <div>
            <div className="text-center max-w-3xl mx-auto mb-10">
              <span className="inline-block bg-[#10b981]/15 text-[#10b981] font-extrabold text-[11px] uppercase tracking-[1.5px] px-5 py-2 rounded-full mb-5">
                Target Roles
              </span>
              <h2 className="text-3xl md:text-[40px] font-black text-white tracking-tight mb-4 ag-font-outfit">
                Career Opportunities After a Full Stack Web Development Course
              </h2>
              <p className="text-gray-400 text-base md:text-lg leading-relaxed">
                The Full Stack Web Development Course can prepare you to explore these roles.
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#0a0a0a]">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/10 bg-white/[0.03]">
                    <th className="py-4 px-5 text-xs font-extrabold uppercase tracking-wider text-[#10b981]">
                      Career Role
                    </th>
                    <th className="py-4 px-5 text-xs font-extrabold uppercase tracking-wider text-[#10b981]">
                      Main Responsibilities
                    </th>
                    <th className="py-4 px-5 text-xs font-extrabold uppercase tracking-wider text-[#10b981]">
                      Relevant Skills
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 text-sm">
                  {careerRoles.map((row, idx) => (
                    <tr key={idx} className="even:bg-white/[0.02] hover:bg-white/[0.04] transition-colors">
                      <td className="py-4 px-5 font-bold text-white">{row.role}</td>
                      <td className="py-4 px-5 text-gray-300">{row.resp}</td>
                      <td className="py-4 px-5 text-gray-400">{row.skills}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-center text-sm text-gray-400 mt-5 max-w-3xl mx-auto">
              Your first role depends on your skills, project quality and interview results. With experience, you can move to senior, architect or lead roles.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {roleExplanations.map((item, idx) => (
              <div
                key={idx}
                className="bg-[#0a0a0a] border border-white/10 rounded-2xl p-6 flex flex-col h-full"
              >
                <div className="flex items-center gap-3 mb-3">
                  <Briefcase className="w-5 h-5 text-[#10b981] shrink-0" />
                  <h3 className="text-lg font-extrabold text-white ag-font-outfit">
                    {item.title}
                  </h3>
                </div>
                <div className="space-y-2.5 text-sm text-gray-400 leading-relaxed flex-1">
                  {item.paragraphs.map((p, pIdx) => (
                    <p key={pIdx}>{p}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="max-w-4xl mx-auto text-center">
            <div className="max-w-3xl mx-auto mb-8">
              <span className="inline-block bg-[#10b981]/15 text-[#10b981] font-extrabold text-xs uppercase tracking-[1.5px] px-5 py-2 rounded-full mb-5">
                Compensation Benchmarks
              </span>
              <h2 className="text-3xl md:text-[40px] font-black text-white tracking-tight mb-4 ag-font-outfit">
                Full Stack Developer Salary in India
              </h2>
              <p className="text-gray-400 text-base md:text-lg leading-[1.7] max-w-[70ch] mx-auto">
                These indicative ranges are compiled from Indian tech hiring benchmarks (2025–2026) and are not guaranteed earnings.
              </p>
            </div>

            <button
              type="button"
              aria-expanded={showSalaryTable}
              onClick={() => setShowSalaryTable((prev) => !prev)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-emerald-500/30 bg-[#0a0a0a] text-emerald-300 font-bold text-sm hover:border-emerald-400 transition-colors cursor-pointer"
            >
              <span>Compare all roles &amp; indicative salary ranges</span>
              <ChevronDown
                size={16}
                className={`transition-transform duration-300 ${showSalaryTable ? "rotate-180" : ""}`}
              />
            </button>

            {showSalaryTable && (
              <div className="mt-6 space-y-4">
                <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#0a0a0a]">
                  <table className="w-full table-fixed text-left border-collapse">
                    <thead>
                      <tr className="border-b border-white/10 bg-white/[0.03]">
                        <th className="w-1/2 py-4 px-6 text-xs font-extrabold uppercase tracking-wider text-[#10b981]">
                          Role
                        </th>
                        <th className="w-1/4 py-4 px-6 text-xs font-extrabold uppercase tracking-wider text-[#10b981] text-right">
                          Average Range
                        </th>
                        <th className="w-1/4 py-4 px-6 text-xs font-extrabold uppercase tracking-wider text-[#10b981] text-right">
                          Highest Listed
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10 text-sm">
                      {salaryRows.map((row, idx) => (
                        <tr key={idx} className="even:bg-white/[0.02] hover:bg-white/[0.04] transition-colors">
                          <td className="w-1/2 py-4 px-6 font-bold text-white">{row.role}</td>
                          <td className="w-1/4 py-4 px-6 text-emerald-400 font-semibold text-right tabular-nums">{row.avg}</td>
                          <td className="w-1/4 py-4 px-6 text-gray-300 font-semibold text-right tabular-nums">{row.high}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="text-xs text-gray-400 max-w-[70ch] mx-auto">
                  Entry-level benchmarks typically range from ₹8 LPA minimum to ₹12 LPA average and ₹18 LPA maximum. Actual offers depend on experience, location, company and interview performance.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE ATORAX */}
      <section className="py-16 md:py-24 px-6 bg-[#0a0a0a] border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-block bg-[#10b981]/15 text-[#10b981] font-extrabold text-[11px] uppercase tracking-[1.5px] px-5 py-2 rounded-full mb-5">
              Why Atorax
            </span>
            <h2 className="text-3xl md:text-[40px] font-black text-white tracking-tight mb-4 ag-font-outfit">
              Why Choose Atorax for Full Stack Developer Training
            </h2>
            <p className="text-gray-400 text-base md:text-lg leading-relaxed">
              The Full Stack Web Development Course blends web skills with AI work. Here is what you get:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {whyChooseReasons.map((reason, idx) => (
              <div
                key={idx}
                className="bg-[#050505] border border-white/10 rounded-2xl p-6 flex flex-col h-full hover:border-[#10b981]/40 transition-colors"
              >
                <div className="flex items-center gap-3 mb-3">
                  <Award className="w-5 h-5 text-[#10b981] shrink-0" />
                  <h3 className="text-base font-extrabold text-white ag-font-outfit">
                    {reason.title}
                  </h3>
                </div>
                <p className="text-sm text-gray-400 leading-relaxed flex-1">{reason.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center space-y-5">
            <p className="text-sm text-gray-400">
              A Full Stack Developer Course Online also saves you daily travel.
            </p>
            <button
              onClick={onOpenModal}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#10b981] hover:bg-[#059669] text-white font-bold text-sm transition-colors cursor-pointer"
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

export default AIFullStackSeoContent;
