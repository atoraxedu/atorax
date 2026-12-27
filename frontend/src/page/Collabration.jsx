import { useEffect, useRef, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import toast, { Toaster } from "react-hot-toast";
import {
  Handshake,
  Building2,
  GraduationCap,
  Cpu,
  Briefcase,
  Users,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Send,
} from "lucide-react";

const Collabration = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    number: "",
    email: "",
    collaborationType: "",
    entityType: "Organization",
    organizationName: "",
    collegeName: "",
    additionalInfo: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const formSectionRef = useRef(null);

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const scrollToForm = () => {
    formSectionRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleEntityTypeChange = (entityType) => {
    setFormData((prev) => ({
      ...prev,
      entityType,
      organizationName: "",
      collegeName: "",
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await fetch(
        "https://script.google.com/macros/s/AKfycbxFKcggnJ4SuwZjZSqFWjnMYacMtpnNsQ7eLQH-HsshB_NKwYMnZO4Ah1LErZhx7VDqLA/exec",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
          body: new URLSearchParams(formData).toString(),
          mode: "no-cors",
        }
      );
      toast.success("Collaboration request submitted! Our team will reach out soon.");
      setFormData({
        fullName: "",
        number: "",
        email: "",
        collaborationType: "",
        entityType: "Organization",
        organizationName: "",
        collegeName: "",
        additionalInfo: "",
      });
    } catch (error) {
      console.error(error);
      toast.error("Failed to submit collaboration request. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const stats = [
    { value: "150+", label: "Joint Research & Capstone Projects" },
    { value: "10,000+", label: "Student Internships & Placements" },
    { value: "500+", label: "Industry & Academic Partners" },
    { value: "100%", label: "Outcome-Focused Training" },
  ];

  const partnershipModels = [
    {
      title: "Campus & University Partnerships",
      description:
        "Integrate Atorax's industry-aligned AI, Full-Stack, and Data Analytics bootcamps directly into your campus placement and upskilling ecosystem.",
      icon: <GraduationCap className="w-6 h-6 text-[#79D6A0]" />,
    },
    {
      title: "Corporate Training & Upskilling",
      description:
        "Equip your engineering and product teams with hands-on Agentic AI, Generative AI, and modern cloud-native skills tailored to your stack.",
      icon: <Building2 className="w-6 h-6 text-[#79D6A0]" />,
    },
    {
      title: "Hiring & Talent Pipelines",
      description:
        "Get direct access to pre-vetted, project-ready Atorax graduates who have built and deployed real-world production applications.",
      icon: <Briefcase className="w-6 h-6 text-[#79D6A0]" />,
    },
    {
      title: "Co-Branded Workshops & Hackathons",
      description:
        "Host high-impact technical masterclasses, hackathons, and innovation challenges with Atorax mentors and industry practitioners.",
      icon: <Cpu className="w-6 h-6 text-[#79D6A0]" />,
    },
  ];

  const benefits = [
    "Custom curriculum co-designed with Atorax engineering mentors",
    "Dedicated placement & internship coordination support",
    "Live project evaluations, mock interviews, and ATS readiness",
    "Flexible delivery: online cohorts, hybrid labs, or on-campus",
  ];

  return (
    <div className="min-h-screen bg-[#0B100E] text-zinc-100 pt-24 pb-16">
      <Toaster position="top-center" reverseOrder={false} />

      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[#79D6A0]/10 blur-[120px] rounded-full" />
        </div>

        <div className="relative max-w-5xl mx-auto text-center" data-aos="fade-up">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#79D6A0]/10 border border-[#79D6A0]/30 text-[#79D6A0] text-xs font-semibold uppercase tracking-wider mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            Partner With Atorax
          </span>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-6 leading-tight">
            Where Ambition Meets{" "}
            <span className="text-[#79D6A0]">Industry Impact</span>
          </h1>

          <p className="text-lg sm:text-xl text-zinc-300 max-w-3xl mx-auto leading-relaxed mb-10">
            Collaborate with Atorax to bridge the gap between education and
            modern engineering. Whether you represent a university, enterprise,
            or hiring team, let&apos;s build future-ready talent together.
          </p>

          <button
            onClick={scrollToForm}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-[#79D6A0] text-[#0B100E] font-semibold hover:bg-[#64c48d] transition-colors cursor-pointer"
          >
            Start a Collaboration
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Stats */}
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

      {/* Partnership Models */}
      <section className="px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12" data-aos="fade-up">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              How We Collaborate
            </h2>
            <p className="text-zinc-400">
              Flexible partnership models built for colleges, enterprises, and
              hiring partners.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {partnershipModels.map((item, idx) => (
              <div
                key={idx}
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

      {/* Collaboration Form Section */}
      <section
        ref={formSectionRef}
        className="px-4 sm:px-6 lg:px-8 py-16"
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
          {/* Left Info */}
          <div
            className="lg:col-span-2 rounded-2xl bg-[#101713] border border-white/10 p-8"
            data-aos="fade-up"
          >
            <div className="w-12 h-12 rounded-xl bg-[#79D6A0]/10 border border-[#79D6A0]/25 flex items-center justify-center mb-5">
              <Handshake className="w-6 h-6 text-[#79D6A0]" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-3">
              Partner With Atorax
            </h2>
            <p className="text-zinc-400 leading-relaxed mb-6">
              Share your goals and our partnerships team will connect with you
              within 24 hours to design a tailored program.
            </p>

            <div className="space-y-4">
              {benefits.map((b, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#79D6A0] shrink-0 mt-0.5" />
                  <span className="text-sm text-zinc-300">{b}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Form */}
          <form
            onSubmit={handleSubmit}
            data-aos="fade-up"
            className="lg:col-span-3 rounded-2xl bg-[#101713] border border-white/10 p-8 space-y-5"
          >
            <div className="flex items-center gap-2 mb-2">
              <Users className="w-5 h-5 text-[#79D6A0]" />
              <h3 className="text-xl font-semibold text-white">
                Collaboration Request
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="fullName"
                  required
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="w-full px-4 py-2.5 rounded-lg bg-[#0B100E] border border-white/15 text-white placeholder-zinc-500 focus:outline-none focus:border-[#79D6A0]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="number"
                  required
                  value={formData.number}
                  onChange={handleChange}
                  placeholder="+91 98765 43210"
                  className="w-full px-4 py-2.5 rounded-lg bg-[#0B100E] border border-white/15 text-white placeholder-zinc-500 focus:outline-none focus:border-[#79D6A0]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                  Work Email *
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@company.com"
                  className="w-full px-4 py-2.5 rounded-lg bg-[#0B100E] border border-white/15 text-white placeholder-zinc-500 focus:outline-none focus:border-[#79D6A0]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                  Collaboration Type *
                </label>
                <select
                  name="collaborationType"
                  required
                  value={formData.collaborationType}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-lg bg-[#0B100E] border border-white/15 text-white focus:outline-none focus:border-[#79D6A0]"
                >
                  <option value="">Select type</option>
                  <option value="Campus Partnership">Campus Partnership</option>
                  <option value="Corporate Training">Corporate Training</option>
                  <option value="Hiring Partner">Hiring Partner</option>
                  <option value="Workshop / Hackathon">
                    Workshop / Hackathon
                  </option>
                </select>
              </div>
            </div>

            {/* Entity Type Toggle */}
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">
                Representing *
              </label>
              <div className="flex gap-3">
                {["Organization", "College"].map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => handleEntityTypeChange(type)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors cursor-pointer ${
                      formData.entityType === type
                        ? "bg-[#79D6A0]/15 border-[#79D6A0] text-[#79D6A0]"
                        : "bg-[#0B100E] border-white/15 text-zinc-400 hover:text-white"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {formData.entityType === "Organization" ? (
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                  Organization Name *
                </label>
                <input
                  type="text"
                  name="organizationName"
                  required
                  value={formData.organizationName}
                  onChange={handleChange}
                  placeholder="Enter your company or organization name"
                  className="w-full px-4 py-2.5 rounded-lg bg-[#0B100E] border border-white/15 text-white placeholder-zinc-500 focus:outline-none focus:border-[#79D6A0]"
                />
              </div>
            ) : (
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                  College / University Name *
                </label>
                <input
                  type="text"
                  name="collegeName"
                  required
                  value={formData.collegeName}
                  onChange={handleChange}
                  placeholder="Enter your college or university name"
                  className="w-full px-4 py-2.5 rounded-lg bg-[#0B100E] border border-white/15 text-white placeholder-zinc-500 focus:outline-none focus:border-[#79D6A0]"
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                Additional Details
              </label>
              <textarea
                name="additionalInfo"
                rows={4}
                value={formData.additionalInfo}
                onChange={handleChange}
                placeholder="Tell us about your requirements, cohort size, or timeline..."
                className="w-full px-4 py-2.5 rounded-lg bg-[#0B100E] border border-white/15 text-white placeholder-zinc-500 focus:outline-none focus:border-[#79D6A0]"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#79D6A0] text-[#0B100E] font-semibold hover:bg-[#64c48d] transition-colors disabled:opacity-60 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              {submitting ? "Submitting..." : "Submit Collaboration Request"}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Collabration;
