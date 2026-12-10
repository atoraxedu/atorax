import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowDownRight,
  Briefcase,
  Check,
  ChevronDown,
  Handshake,
  Infinity as InfinityIcon,
  Lightbulb,
  MapPin,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import careeraboutimg from "../assets/Collaborate1.svg";

const jobList = [
  {
    title: "Marketing Specialist (Lead Generator)",
    department: "Marketing",
    location: "Bangalore",
    description:
      "Lead and execute innovative marketing campaigns to drive brand awareness and engagement. Ideal for creative thinkers with a flair for digital marketing.",
  },
  {
    title: "Operations Executive",
    department: "Back Office",
    location: "Bangalore",
    description:
      "Manage day-to-day operations, ensuring smooth processes and efficiency. A great fit for detail-oriented individuals who excel at multitasking.",
  },
  {
    title: "HR Specialist",
    department: "HR",
    location: "Bangalore",
    description:
      "Handle recruitment, employee engagement, and HR strategies to support our growing team. Ideal for those with strong interpersonal skills and HR expertise.",
  },
  {
    title: "Business Operations Executive",
    department: "Back Office",
    location: "Bangalore",
    description:
      "Oversee and streamline business operations, working closely with different departments to optimize performance and processes.",
  },
  {
    title: "Content Writer",
    department: "Digital Marketing",
    location: "Bangalore",
    description:
      "Create compelling and engaging content for our website, blogs, and social media channels. Perfect for creative writers with a passion for storytelling.",
  },
  {
    title: "Corporate Placement Coordinator",
    department: "Back Office",
    location: "Bangalore",
    description:
      "Build and maintain relationships with corporate partners to facilitate placement opportunities for our learners. A role for those who excel in networking and coordination.",
  },
  {
    title: "Product Manager",
    department: "Back Office",
    location: "Bangalore",
    description:
      "Oversee the development and launch of new courses, ensuring they meet market needs and deliver value to our learners. Ideal for strategic thinkers with product management experience.",
  },
  {
    title: "Corporate Mentor",
    department: "Back Office",
    location: "Bangalore",
    description:
      "We are looking for an experienced Corporate Mentor with at least 5 years in a corporate environment. The ideal candidate will have strong leadership, coaching, and mentorship skills to guide and empower employees at all levels.",
  },
];

const values = [
  {
    title: "Innovation",
    description:
      "We constantly push the boundaries of what is possible in edtech.",
    icon: Lightbulb,
  },
  {
    title: "Inclusivity",
    description:
      "We believe in making quality education accessible to everyone.",
    icon: Users,
  },
  {
    title: "Collaboration",
    description:
      "We foster a culture of teamwork and open communication.",
    icon: Handshake,
  },
  {
    title: "Lifelong Learning",
    description: "We encourage continuous growth and development.",
    icon: InfinityIcon,
  },
  {
    title: "Integrity",
    description:
      "We uphold the highest standards of honesty and ethical behavior.",
    icon: ShieldCheck,
  },
  {
    title: "Impact",
    description:
      "We measure our success by the positive change we create in learners' lives.",
    icon: Sparkles,
  },
];

const benefits = [
  {
    title: "Career Growth",
    description:
      "Clear pathways for professional development and internal promotions.",
  },
  {
    title: "Team Collaboration",
    description: "A culture that nurtures teamwork and idea exchange.",
  },
  {
    title: "Recognition",
    description: "Acknowledgment of hard work through rewards and bonuses.",
  },
  {
    title: "Paid Leave",
    description:
      "Generous paid leave options to support your personal time and well-being.",
  },
  {
    title: "Learning and Development",
    description:
      "Access to training programs and certifications to advance your skillset.",
  },
  {
    title: "Inclusive Culture",
    description:
      "A diverse and inclusive workplace where every voice is valued.",
  },
];

const Career = () => {
  const jobSectionRef = useRef(null);
  const [openJobIndex, setOpenJobIndex] = useState(0);
  const [selectedDept, setSelectedDept] = useState("All");

  const departments = ["All", ...new Set(jobList.map((j) => j.department))];
  const filteredJobs =
    selectedDept === "All"
      ? jobList
      : jobList.filter((j) => j.department === selectedDept);

  const scrollToJobs = () => {
    jobSectionRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const toggleVisibility = (index) => {
    setOpenJobIndex(openJobIndex === index ? null : index);
  };

  return (
    <div id="career" className="bg-[#F7F5F2] text-[#141414] min-h-screen">
      {/* Hero Section */}
      <section className="pt-28 pb-16 sm:pt-36 sm:pb-24 px-4 sm:px-8">
        <div className="max-w-5xl mx-auto text-center">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E6E2DC] text-xs font-medium text-[#555555] mb-6">
            <Briefcase className="w-3.5 h-3.5 text-[#FF6B2C]" />
            Careers at Atorax
          </span>

          <h1 className="text-4xl sm:text-5xl lg:text-[58px] font-semibold tracking-tight leading-[1.08] text-[#141414] max-w-3xl mx-auto">
            Join our mission to transform tech education.
          </h1>

          <p className="mt-5 text-base sm:text-lg text-[#555555] max-w-2xl mx-auto leading-relaxed">
            Be part of a team shaping the future of practical, mentor-led
            learning and helping learners build lasting careers.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={scrollToJobs}
              className="px-6 py-3.5 rounded-xl bg-[#141414] hover:bg-black text-white text-sm font-medium inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              View Open Positions
              <ArrowDownRight className="w-4 h-4" />
            </button>
            <Link
              to="/ContactUs"
              className="px-6 py-3.5 rounded-xl bg-white hover:bg-[#EFECE6] border border-[#E6E2DC] text-[#141414] text-sm font-medium transition-colors"
            >
              Contact our team
            </Link>
          </div>
        </div>
      </section>

      {/* About Our Company */}
      <section className="py-16 sm:py-20 px-4 sm:px-8 bg-white border-y border-[#E6E2DC]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#FF6B2C]">
              About Our Company
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.15] text-[#141414]">
              Built around real-world skills and learner outcomes.
            </h2>
            <p className="text-base text-[#555555] leading-relaxed">
              Atorax is your gateway to mastering industry-leading skills. As a
              career-focused education provider, we are dedicated to offering
              high-quality, in-demand programs designed to empower individuals
              and help them excel in their careers.
            </p>
            <p className="text-base text-[#555555] leading-relaxed">
              With a strong focus on delivering practical, hands-on engineering
              and analytics experience, our team works closely with mentors,
              instructors, and hiring partners across India.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-[24px] bg-[#F7F5F2] border border-[#E6E2DC] p-6 sm:p-8 flex items-center justify-center">
              <img
                src={careeraboutimg}
                alt="Team collaboration at Atorax"
                className="w-full max-h-[340px] object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 sm:py-20 px-4 sm:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#FF6B2C]">
              Our Values
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-[#141414]">
              Principles that guide how we work.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <div
                  key={value.title}
                  className="bg-white border border-[#E6E2DC] rounded-2xl p-6 sm:p-7 flex flex-col justify-between"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#F7F5F2] border border-[#E6E2DC] flex items-center justify-center text-[#141414] mb-5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[#141414] mb-2">
                      {value.title}
                    </h3>
                    <p className="text-sm text-[#555555] leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Current Job Openings */}
      <section
        ref={jobSectionRef}
        id="job-openings"
        className="py-16 sm:py-24 px-4 sm:px-8 bg-[#18191D] text-white"
      >
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#FF6B2C]">
                Open Roles
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                Current Job Openings
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {departments.map((dept) => {
                const active = selectedDept === dept;
                return (
                  <button
                    key={dept}
                    type="button"
                    onClick={() => {
                      setSelectedDept(dept);
                      setOpenJobIndex(0);
                    }}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? "bg-white text-[#141414]"
                        : "bg-white/10 text-white/75 hover:bg-white/15 hover:text-white"
                    }`}
                  >
                    {dept}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-3">
            {filteredJobs.map((job, index) => {
              const isOpen = openJobIndex === index;
              return (
                <div
                  key={job.title}
                  className="rounded-2xl bg-[#22242A] border border-white/10 overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => toggleVisibility(index)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-white/[0.02] transition-colors"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5 mb-1">
                        <span className="text-base sm:text-lg font-semibold text-white">
                          {job.title}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-white/10 text-white/80">
                          {job.department}
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs text-white/60">
                        <MapPin className="w-3.5 h-3.5" />
                        {job.location}
                      </span>
                    </div>

                    <ChevronDown
                      className={`w-5 h-5 text-white/60 shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-white" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-1 border-t border-white/10">
                      <p className="mt-4 text-sm sm:text-base text-white/75 leading-relaxed">
                        {job.description}
                      </p>
                      <div className="mt-5">
                        <Link
                          to="/ContactUs"
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white text-[#141414] text-xs font-semibold hover:bg-white/90 transition-colors"
                        >
                          Apply for this role
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Work With Us */}
      <section className="py-16 sm:py-20 px-4 sm:px-8 bg-white border-t border-[#E6E2DC]">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#FF6B2C]">
              Benefits & Culture
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-[#141414]">
              Why work with us
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {benefits.map((benefit) => (
              <div
                key={benefit.title}
                className="rounded-2xl bg-[#F7F5F2] border border-[#E6E2DC] p-6 flex items-start gap-4"
              >
                <div className="w-8 h-8 rounded-full bg-[#141414] text-white flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-[#141414] mb-1.5">
                    {benefit.title}
                  </h3>
                  <p className="text-sm text-[#555555] leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Career;
