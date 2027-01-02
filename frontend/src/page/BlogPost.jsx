import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Clock,
  ExternalLink,
  Phone,
  Sparkles,
} from "lucide-react";
import { mockArticles } from "../data/blogArticles";
import GenerativeAIVsAIArticle from "../Components/GenerativeAIVsAIArticle";
import DSAInterviewQuestionsArticle from "../Components/DSAInterviewQuestionsArticle";
import SoftwareEngineerSalaryArticle from "../Components/SoftwareEngineerSalaryArticle";
import HighestPayingITJobsArticle from "../Components/HighestPayingITJobsArticle";
import FutureOfSoftwareDevArticle from "../Components/FutureOfSoftwareDevArticle";
import FullStackDeveloperArticle from "../Components/FullStackDeveloperArticle";

const comparisonRows = [
  {
    tool: "OpenAI Skydive",
    role: "Real-time macOS computer-use interface (voice, text, clicks, on-screen overlays)",
    access:
      "macOS 26+ ChatGPT desktop app; Pro (100/200/500 outside EEA, UK, Switzerland) & Business Premium; shares ChatGPT Work and Codex usage limits",
    refLabel: "openai.com/index/meet-skydive/ & help.openai.com",
    refUrl: "https://openai.com/index/meet-skydive/",
  },
  {
    tool: "ChatGPT",
    role: "Conversational assistant, writing, research, and analysis across web, desktop, and mobile",
    access:
      "Tiered plans (including Free, Plus, Business, and Pro plans); check live plan terms before buying",
    refLabel: "openai.com / OpenAI Help Center",
    refUrl: "https://openai.com/",
  },
  {
    tool: "Codex",
    role: "Software engineering and code generation / repository workflows",
    access:
      "Shares usage allowances with Skydive and ChatGPT Work; check current plan and token/credit billing on official pages",
    refLabel: "OpenAI Developer Docs & openai.com",
    refUrl: "https://openai.com/",
  },
  {
    tool: "Operator / Sora",
    role: "Distinct OpenAI capabilities for web-browsing agent tasks and video generation",
    access:
      "Separate product scopes and rollout terms; verify current availability on official OpenAI pages",
    refLabel: "openai.com",
    refUrl: "https://openai.com/",
  },
];

const faqs = [
  {
    q: "1. What is OpenAI Skydive?",
    a: "OpenAI Skydive is a real-time macOS computer-use interface in the ChatGPT desktop app that acts on voice or text commands.",
  },
  {
    q: "2. Has OpenAI confirmed its existence?",
    a: "Yes, OpenAI announced Skydive on December 14, 2026, and published setup documentation in the OpenAI Help Center.",
  },
  {
    q: "3. Are any Skydive features verified?",
    a: "Yes, live screen and voice control, on-screen overlays, Command + D voice/text switching, speed controls, and Esc stop actions are documented.",
  },
  {
    q: "4. Is there an official Skydive price?",
    a: "Skydive has no separate standalone price; it uses existing ChatGPT Work and Codex usage limits on eligible Pro and Business Premium plans.",
  },
  {
    q: "5. How can learners build job-ready skills in this space?",
    a: "Building Exceptional Careers Through Industry-Aligned Technology Education. Developing the right skills, preparing talent for the right roles, and creating meaningful employment opportunities through industry-oriented learning.",
  },
];

const BlogPost = () => {
  const { slug } = useParams();
  const [openFaq, setOpenFaq] = useState(0);

  const article =
    mockArticles.find((item) => item.slug === slug) ||
    mockArticles.find((item) => item.slug === "openai-skydive-features-uses-pricing");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!article) {
    return (
      <div className="min-h-screen bg-[#F4F7F5] text-[#101713] pt-32 pb-24 px-6 text-center">
        <h1 className="text-3xl font-bold mb-4">Article not found</h1>
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-[#173D2B] font-semibold underline"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Blog
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F4F7F5] text-[#101713] pt-28 pb-24 px-4 sm:px-6 lg:px-8">
      <Helmet>
        <title>{article.metaTitle || article.title}</title>
        <meta name="description" content={article.metaDescription || article.excerpt} />
        {article.focusKeyword && <meta name="keywords" content={article.focusKeyword} />}
        <link
          rel="canonical"
          href={`https://www.atorax.com/blog/${article.slug}`}
        />
      </Helmet>

      <article className="max-w-4xl mx-auto">
        {/* Back link */}
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#173D2B] hover:opacity-80 mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Atorax Insights
        </Link>

        {/* Header */}
        <header className="mb-8">
          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-wider text-[#173D2B] mb-4">
            <span className="px-3 py-1 rounded-full bg-[#79D6A0]/25 text-[#173D2B]">
              {article.category}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#101713]/65 normal-case font-medium">
              <Calendar className="w-3.5 h-3.5" /> {article.date}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#101713]/65 normal-case font-medium">
              <Clock className="w-3.5 h-3.5" /> {article.readTime}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.12] text-[#101713]">
            {article.title}
          </h1>
        </header>

        {/* Quick Summary Callout */}
        <div className="rounded-2xl bg-[#101713] text-[#F4F7F5] p-6 sm:p-8 border border-[#173D2B] mb-10">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#79D6A0] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Quick Summary
          </div>
          {article.slug === "openai-skydive-features-uses-pricing" ? (
            <p className="text-sm sm:text-base leading-relaxed text-[#F4F7F5]/90">
              OpenAI Skydive is a real macOS computer-use interface inside the ChatGPT desktop app,
              officially introduced by OpenAI on December 14, 2026. Verified on December 17, 2026 via
              the OpenAI announcement (
              <a
                href="https://openai.com/index/meet-skydive/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#79D6A0] underline underline-offset-2"
              >
                openai.com/index/meet-skydive/
              </a>
              ) and OpenAI Help Center (
              <a
                href="https://help.openai.com/en/articles/20001745-using-skydive-on-your-mac"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#79D6A0] underline underline-offset-2"
              >
                help.openai.com/en/articles/20001745-using-skydive-on-your-mac
              </a>
              ), Skydive lets eligible users control and navigate Mac apps via real-time voice or
              text. It rolls out to ChatGPT Pro (100, 200, and 500 outside the EEA, UK, and
              Switzerland) and Business Premium seats on macOS 26 or later, drawing from shared
              ChatGPT and Codex usage limits.
            </p>
          ) : (
            <p className="text-sm sm:text-base leading-relaxed text-[#F4F7F5]/90">
              {article.quickSummary || article.excerpt}
            </p>
          )}
        </div>

        {/* Article Body */}
        {article.slug === "generative-ai-vs-artificial-intelligence" ? (
          <GenerativeAIVsAIArticle />
        ) : article.slug === "50-dsa-interview-questions-software-engineers" ? (
          <DSAInterviewQuestionsArticle />
        ) : article.slug === "software-engineer-salary-india-role-wise-breakdown" ? (
          <SoftwareEngineerSalaryArticle />
        ) : article.slug === "highest-paying-IT-jobs-india-top-roles-salary" ? (
          <HighestPayingITJobsArticle />
        ) : article.slug === "what-is-the-future-of-software-development" ? (
          <FutureOfSoftwareDevArticle />
        ) : article.slug === "what-is-a-full-stack-developer" ? (
          <FullStackDeveloperArticle />
        ) : (
          <div className="bg-white rounded-3xl border border-[#101713]/10 p-6 sm:p-10 space-y-10 shadow-sm">
            <section className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#101713]">
                What Is OpenAI Skydive?
              </h2>
              <p className="text-base leading-relaxed text-[#101713]/80">
                OpenAI Skydive is an official macOS computer-use capability in the ChatGPT desktop app
                that turns spoken or typed instructions into live desktop actions. OpenAI announced
                Skydive on December 14, 2026, and documented its setup and controls in the OpenAI Help
                Center (help.openai.com).
              </p>
              <p className="text-base leading-relaxed text-[#101713]/80">
                Unlike earlier screenshot-loop computer-use workflows, Skydive continuously views the
                desktop screen and audio stream in real time. Users can watch actions unfold, add
                on-screen annotations, or interrupt at any moment.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#101713]">
                Is OpenAI Skydive an Official OpenAI Product?
              </h2>
              <p className="text-base leading-relaxed text-[#101713]/80">
                Yes, Skydive is an official OpenAI feature within the ChatGPT desktop app for macOS,
                not a rumor or third-party wrapper. Its existence and rollout details are documented
                directly on OpenAI&apos;s announcement page (
                <a
                  href="https://openai.com/index/meet-skydive/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#173D2B] font-medium underline underline-offset-2"
                >
                  openai.com/index/meet-skydive/
                </a>
                ) and OpenAI Help Center (
                <a
                  href="https://help.openai.com/en/articles/20001745-using-skydive-on-your-mac"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#173D2B] font-medium underline underline-offset-2"
                >
                  help.openai.com/en/articles/20001745-using-skydive-on-your-mac
                </a>
                ), verified on December 17, 2026.
              </p>
              <p className="text-base leading-relaxed text-[#101713]/80">
                At the time of checking, Skydive is available only on macOS (requiring macOS 26 or
                later) and is not released for Windows. Rollout is gradual across eligible accounts.
              </p>

              {/* Embedded Interface Figure */}
              <figure className="pt-2">
                <div className="rounded-2xl overflow-hidden border border-[#101713]/10 bg-[#F4F7F5]">
                  <img
                    src="/assets/openai-skydive-interface.jpg"
                    alt="Real-time desktop assistant interface"
                    className="w-full h-auto object-cover"
                  />
                </div>
                <figcaption className="mt-2.5 text-xs text-[#101713]/60 text-center">
                  Real-time desktop assistant interface. Source: Engadget
                </figcaption>
              </figure>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#101713]">
                Why Are People Searching for OpenAI Skydive?
              </h2>
              <p className="text-base leading-relaxed text-[#101713]/80">
                Search interest spiked following OpenAI&apos;s December 14, 2026 launch of Skydive for
                macOS. Users are looking up how to access the sidebar icon, whether their plan
                qualifies, and how it compares to other OpenAI tools.
              </p>
              <p className="text-base leading-relaxed text-[#101713]/80">
                Confusion also happens when readers mix up Skydive&apos;s shared usage meter with
                standalone coding or browser agents. Checking official OpenAI Help Center notes
                clarifies what is live on your Mac today versus what remains in gradual rollout.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#101713]">
                Key OpenAI Skydive Features and Real-World Uses
              </h2>
              <p className="text-base leading-relaxed text-[#101713]/80">
                OpenAI Skydive is built for hands-on app navigation, on-screen guidance, and real-time
                collaboration on a Mac. Verified capabilities documented by OpenAI include:
              </p>
              <ul className="space-y-3 text-base text-[#101713]/85">
                {[
                  {
                    title: "Live Screen and Voice Control",
                    desc: "Streams desktop visuals and voice or typed prompts so Skydive can click, type, and start steps immediately.",
                  },
                  {
                    title: "On-Screen Overlays and Annotations",
                    desc: "Draws pointers, circles controls, or displays text overlays on top of apps to guide users or explain steps.",
                  },
                  {
                    title: "Seamless Voice and Text Switching",
                    desc: "Lets users switch between typing and speaking mid-session (using Command + D in the Mac app).",
                  },
                  {
                    title: "Speed and Cursor Controls",
                    desc: "Offers Default speed for eligible users, Fastest mode for ChatGPT Pro 500 users at higher usage cost, and adjustable mouse speed.",
                  },
                  {
                    title: "Instant Human Override and Safeguards",
                    desc: "Uses two-tier safety checks, pauses for review on sensitive actions like sending messages or deleting files, and lets users stop via the Stop button or pressing Esc twice within one second.",
                  },
                ].map((item) => (
                  <li key={item.title} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#173D2B] shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-[#101713]">{item.title}:</strong> {item.desc}
                    </span>
                  </li>
                ))}
              </ul>

              <h3 className="text-xl font-bold text-[#101713] pt-3">
                Practical Everyday Uses on macOS
              </h3>
              <p className="text-base leading-relaxed text-[#101713]/80">
                Teams and solo users can ask Skydive to point out unfamiliar settings in an app or
                execute multi-step edits directly. For example, a user working on a presentation can
                ask Skydive to change a chart type or reposition a legend while guiding changes live.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#101713]">
                OpenAI Skydive vs ChatGPT, Codex, Operator and Sora
              </h2>
              <p className="text-base leading-relaxed text-[#101713]/80">
                Each OpenAI tool serves a distinct role across chat, coding, browser tasks, video
                generation, and real-time macOS desktop control.
              </p>

              <div className="overflow-x-auto rounded-2xl border border-[#101713]/10">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-[#101713] text-[#F4F7F5]">
                      <th className="p-4 font-semibold">Tool / Capability</th>
                      <th className="p-4 font-semibold">Primary Role &amp; Scope</th>
                      <th className="p-4 font-semibold">Access &amp; Usage Notes</th>
                      <th className="p-4 font-semibold">Official Reference</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#101713]/10">
                    {comparisonRows.map((row) => (
                      <tr key={row.tool} className="bg-white hover:bg-[#F4F7F5]/60">
                        <td className="p-4 font-semibold text-[#101713] whitespace-nowrap">
                          {row.tool}
                        </td>
                        <td className="p-4 text-[#101713]/80">{row.role}</td>
                        <td className="p-4 text-[#101713]/80">{row.access}</td>
                        <td className="p-4">
                          <a
                            href={row.refUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[#173D2B] font-medium underline underline-offset-2"
                          >
                            {row.refLabel}
                            <ExternalLink className="w-3 h-3 shrink-0" />
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#101713]">
                OpenAI Skydive Pricing and Plan Eligibility
              </h2>
              <p className="text-base leading-relaxed text-[#101713]/80">
                OpenAI Skydive does not sell as a separate standalone subscription; instead, it is
                included with eligible plans and draws from your existing ChatGPT Work and Codex usage
                limits. According to OpenAI&apos;s announcement and Help Center documentation
                (verified December 17, 2026), eligibility covers ChatGPT Pro (100, 200, and 500
                outside the EEA, UK, and Switzerland) and ChatGPT Business Premium seats on macOS.
              </p>
              <p className="text-base leading-relaxed text-[#101713]/80">
                Skydive is not currently included with ChatGPT Plus or a Business Standard seat.
                Background listening also counts toward usage limits even when you are not actively
                speaking, so users should mute the microphone or confirm current pricing directly on
                openai.com before upgrading.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#101713]">
                How to Verify Whether an AI Tool Is Official and Safe
              </h2>
              <p className="text-base leading-relaxed text-[#101713]/80">
                Always verify new AI features directly through primary vendor documentation before
                granting screen or accessibility permissions. When evaluating any AI release or tool,
                run through five checks:
              </p>
              <ul className="space-y-3 text-base text-[#101713]/85">
                {[
                  {
                    title: "Official Product Announcement",
                    desc: "Confirm the feature appears in an official company post or release note.",
                  },
                  {
                    title: "Official Documentation",
                    desc: "Check setup steps, system requirements, and permission rules in the official Help Center or docs.",
                  },
                  {
                    title: "Verified Pricing",
                    desc: "Confirm plan eligibility and billing rules on official pricing and account pages.",
                  },
                  {
                    title: "Official Distribution Channels",
                    desc: "Install updates only through the official desktop app, store, or verified domain (openai.com).",
                  },
                  {
                    title: "Permission and Data Hygiene",
                    desc: "Grant Screen Recording, Accessibility, and Microphone access only when needed, and review actions before sending messages or sharing sensitive data.",
                  },
                ].map((item) => (
                  <li key={item.title} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#173D2B] shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-[#101713]">{item.title}:</strong> {item.desc}
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Atorax CTA Banner */}
            <section className="rounded-2xl bg-[#173D2B] text-[#F4F7F5] p-6 sm:p-8 space-y-4">
              <h2 className="text-2xl font-bold text-white">
                Build Practical Skills for Modern AI Workflows
              </h2>
              <p className="text-sm sm:text-base text-[#F4F7F5]/85 leading-relaxed">
                Teams get more value from tools like Skydive when they pair clear prompts with
                careful human review.
              </p>
              <div className="pt-1 flex flex-wrap items-center gap-4">
                <a
                  href="tel:9686398362"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#79D6A0] text-[#101713] font-semibold text-sm hover:bg-[#F4F7F5] transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  Connect with the Atorax team today at 9686398362
                </a>
                <Link
                  to="/Advance"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[#79D6A0]/40 text-[#F4F7F5] font-semibold text-sm hover:bg-white/10 transition-colors"
                >
                  Explore Atorax Programs
                </Link>
              </div>
              <p className="text-xs text-[#F4F7F5]/75 pt-1">
                Follow us on Facebook and Instagram to stay updated on the latest AI tools, smart
                updates, and practical tech tips!
              </p>
            </section>

            {/* FAQ Section */}
            <section className="space-y-4 pt-2">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#101713]">
                Frequently Asked Questions (FAQ)
              </h2>
              <div className="space-y-3">
                {faqs.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={item.q}
                      className="rounded-2xl border border-[#101713]/10 bg-[#F4F7F5] overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left font-semibold text-[#101713] cursor-pointer"
                      >
                        <span>{item.q}</span>
                        <ChevronDown
                          className={`w-4 h-4 shrink-0 transition-transform ${isOpen ? "rotate-180" : ""
                            }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-4 text-sm sm:text-base text-[#101713]/80 leading-relaxed border-t border-[#101713]/10 pt-3">
                          {item.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        )}
      </article>
    </div>
  );
};

export default BlogPost;
