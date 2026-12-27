import { useEffect } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import {
  Rocket,
  Target,
  Users,
  Award,
  Code2,
  Briefcase,
  Cpu,
  GraduationCap,
  ArrowRight,
  CheckCircle2,
  Globe,
  Sparkles,
} from "lucide-react";

const AboutUs = () => {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const stats = [
    { value: "10,000+", label: "Learners Upskilled" },
    { value: "50+", label: "Industry Mentors" },
    { value: "100%", label: "Project-Based Learning" },
    { value: "24/7", label: "Career & Placement Support" },
  ];

  const pillars = [
    {
      title: "Industry-Aligned Curriculum",
      description:
        "Every Atorax program—from Agentic & GenAI to Full-Stack Development and Data Analytics—is engineered around real hiring benchmarks.",
      icon: <Cpu className="w-6 h-6 text-[#79D6A0]" />,
    },
    {
      title: "Learn from Practitioners",
      description:
        "Get mentored directly by engineers, data scientists, and product leaders who build and ship production systems every day.",
      icon: <Users className="w-6 h-6 text-[#79D6A0]" />,
    },
    {
      title: "Hands-On Production Projects",
      description:
        "Move beyond passive video lectures. Build, deploy, and debug real-world applications that prove your skills to employers.",
      icon: <Code2 className="w-6 h-6 text-[#79D6A0]" />,
    },
    {
      title: "Dedicated Career Acceleration",
      description:
        "From ATS-ready resume reviews and mock interviews to direct placement drives, we support you until you land your role.",
      icon: <Briefcase className="w-6 h-6 text-[#79D6A0]" />,
    },
  ];

  const values = [
    "Outcome-first education focused on employability, not just certificates.",
    "Accessible, structured mentorship for students and working professionals.",
    "Continuous curriculum updates to keep pace with AI and modern tech.",
    "Transparent guidance, real feedback, and a supportive builder community.",
  ];

  return (
    <div className="min-h-screen bg-[#0B100E] text-zinc-100 pt-24 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[#79D6A0]/10 blur-[120px] rounded-full" />
        </div>

        <div className="relative max-w-5xl mx-auto text-center" data-aos="fade-up">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#79D6A0]/10 border border-[#79D6A0]/30 text-[#79D6A0] text-xs font-semibold uppercase tracking-wider mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            About Atorax
          </span>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-6 leading-tight">
            Building the Next Generation of{" "}
            <span className="text-[#79D6A0]">Tech Builders</span>
          </h1>

          <p className="text-lg sm:text-xl text-zinc-300 max-w-3xl mx-auto leading-relaxed mb-10">
            Atorax is a career-focused technology learning platform. We bridge
            the gap between academic theory and real-world engineering through
            mentor-led cohorts, hands-on projects, and dedicated placement
            support.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/#programs"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#79D6A0] text-[#0B100E] font-semibold hover:bg-[#64c48d] transition-colors"
            >
              Explore Programs
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/ContactUs"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-white/15 bg-white/5 text-white font-semibold hover:bg-white/10 transition-colors"
            >
              Talk to Our Team
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="px-4 sm:px-6 lg:px-8 py-8">
        <div
          className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4"
          data-aos="fade-up"
        >
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-[#101713] border border-white/10 p-6 text-center"
            >
              <div className="text-3xl sm:text-4xl font-bold text-[#79D6A0] mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-zinc-400 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Mission & Story */}
      <section className="px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          <div
            className="rounded-2xl bg-[#101713] border border-white/10 p-8"
            data-aos="fade-up"
          >
            <div className="w-12 h-12 rounded-xl bg-[#79D6A0]/10 border border-[#79D6A0]/25 flex items-center justify-center mb-5">
              <Target className="w-6 h-6 text-[#79D6A0]" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-4">Our Mission</h2>
            <p className="text-zinc-300 leading-relaxed mb-4">
              We exist to make high-impact tech education practical,
              accessible, and outcome-driven. By combining structured
              curricula with live mentorship and real-world problem solving,
              Atorax equips learners to step into modern engineering and AI
              roles with confidence.
            </p>
            <p className="text-zinc-400 leading-relaxed">
              Whether you are starting your career or transitioning into
              high-growth domains, our focus remains the same: real skills that
              translate into real opportunities.
            </p>
          </div>

          <div
            className="rounded-2xl bg-[#101713] border border-white/10 p-8"
            data-aos="fade-up"
          >
            <div className="w-12 h-12 rounded-xl bg-[#79D6A0]/10 border border-[#79D6A0]/25 flex items-center justify-center mb-5">
              <Rocket className="w-6 h-6 text-[#79D6A0]" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-4">Our Story</h2>
            <p className="text-zinc-300 leading-relaxed mb-4">
              Founded in 2024, Atorax started with a simple observation:
              traditional degrees and generic video courses rarely prepare
              learners for how modern tech teams actually work.
            </p>
            <p className="text-zinc-400 leading-relaxed">
              Today, Atorax empowers thousands of learners across Full-Stack
              Development, Agentic &amp; Generative AI, Data Analytics, and
              Software Engineering—backed by mentors, live labs, and a
              placement ecosystem built for results.
            </p>
          </div>
        </div>
      </section>

      {/* Our Approach / Pillars */}
      <section className="px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12" data-aos="fade-up">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              The Atorax Approach
            </h2>
            <p className="text-zinc-400">
              Designed around how engineers actually learn, build, and get
              hired.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pillars.map((item, index) => (
              <div
                key={index}
                data-aos="fade-up"
                className="rounded-2xl bg-[#101713] border border-white/10 p-7 hover:border-[#79D6A0]/40 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-[#79D6A0]/10 border border-[#79D6A0]/20 flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-zinc-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What We Stand For */}
      <section className="px-4 sm:px-6 lg:px-8 py-12">
        <div
          className="max-w-5xl mx-auto rounded-2xl bg-[#101713] border border-white/10 p-8 md:p-10"
          data-aos="fade-up"
        >
          <div className="flex items-center gap-3 mb-6">
            <Award className="w-6 h-6 text-[#79D6A0]" />
            <h2 className="text-2xl font-bold text-white">
              What We Stand For
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {values.map((val, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#79D6A0] shrink-0 mt-0.5" />
                <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                  {val}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 sm:px-6 lg:px-8 pt-12 pb-6">
        <div
          className="max-w-5xl mx-auto rounded-2xl bg-gradient-to-br from-[#13221A] to-[#0E1612] border border-[#79D6A0]/30 p-8 md:p-12 text-center"
          data-aos="fade-up"
        >
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#79D6A0]/15 text-[#79D6A0] mb-4">
            <GraduationCap className="w-6 h-6" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            Ready to Accelerate Your Tech Career with Atorax?
          </h2>
          <p className="text-zinc-300 max-w-2xl mx-auto mb-8">
            Connect with our academic counselors to find the right program,
            review the curriculum, or explore scholarship and career support
            options.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/ContactUs"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#79D6A0] text-[#0B100E] font-semibold hover:bg-[#64c48d] transition-colors"
            >
              Contact Atorax
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/career-assessment"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-white/15 bg-white/5 text-white font-semibold hover:bg-white/10 transition-colors"
            >
              <Globe className="w-4 h-4 text-[#79D6A0]" />
              Free Career Assessment
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
