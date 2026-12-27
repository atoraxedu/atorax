import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import {
  Clock,
  Users,
  GraduationCap,
  CheckCircle2,
  XCircle,
  Sparkles,
  ArrowRight,
  ExternalLink,
} from "lucide-react";

const programs = [
  "Agentic & Generative AI",
  "AI Full-Stack Development",
  "Software Development",
  "Data Analytics",
  "Data Science & ML",
  "Cloud & DevOps",
  "Cyber Security",
  "UI/UX Design",
  "Digital Marketing",
  "Business Analytics",
];

const plans = [
  {
    category: "Self-Guided",
    icon: Clock,
    price: "₹6,999",
    badge: "Flexible Pace",
    popular: false,
    description:
      "Learn at your own pace with structured recorded sessions and hands-on projects.",
    points: [
      { text: "Recorded Sessions", included: true },
      { text: "Hands-On Projects", included: true },
      { text: "Course Certification", included: true },
      { text: "Live Sessions", included: false },
      { text: "Doubt Clearing Sessions", included: false },
      { text: "1:1 Mentor Guidance", included: false },
      { text: "Placement Assistance", included: false },
      { text: "Mock Interviews", included: false },
    ],
    registrationLink: "https://rzp.io/rzp/Self_Guided_Slot_Booking",
    paymentLink: "https://pages.razorpay.com/Self-Paced-Full-Payment",
  },
  {
    category: "Instructor-Led",
    icon: Users,
    price: "₹9,999",
    badge: "Live Mentorship",
    popular: false,
    description:
      "Learn with expert guidance in a structured cohort with live doubt clearing.",
    points: [
      { text: "Recorded Sessions", included: true },
      { text: "Hands-On Projects", included: true },
      { text: "Course Certification", included: true },
      { text: "Live Sessions", included: true },
      { text: "Doubt Clearing Sessions", included: true },
      { text: "1:1 Mentor Guidance", included: true },
      { text: "Placement Assistance", included: false },
      { text: "Mock Interviews", included: false },
    ],
    registrationLink: "https://rzp.io/rzp/Instructor_Led_Slot_Booking",
    paymentLink: "https://rzp.io/rzp/Instructor_Led_Full_Enrollment",
  },
  {
    category: "Career Advancement",
    icon: GraduationCap,
    price: "₹15,999",
    badge: "Most Popular",
    popular: true,
    description:
      "Complete career acceleration with live mentorship, mock interviews, and placement support.",
    points: [
      { text: "Recorded Sessions", included: true },
      { text: "Hands-On Projects", included: true },
      { text: "Course Certification", included: true },
      { text: "Live Sessions", included: true },
      { text: "Doubt Clearing Sessions", included: true },
      { text: "1:1 Mentor Guidance", included: true },
      { text: "Placement Assistance", included: true },
      { text: "Mock Interviews & ATS Resume", included: true },
      { text: "Access to Hiring Partners", included: true },
    ],
    registrationLink: "https://rzp.io/rzp/Career_Advance_Slot_Booking",
    paymentLink: "https://rzp.io/rzp/Career_Advancement_Full_Reg",
  },
];

export default function FeeStructure() {
  const plansSectionRef = useRef(null);

  const scrollToPlans = () => {
    plansSectionRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    <div className="min-h-screen bg-[#0B100E] text-zinc-100 pt-24 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[320px] bg-[#79D6A0]/10 blur-[120px] rounded-full" />
        </div>

        <div className="relative max-w-5xl mx-auto text-center" data-aos="fade-up">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#79D6A0]/10 border border-[#79D6A0]/30 text-[#79D6A0] text-xs font-semibold uppercase tracking-wider mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            Atorax Programs &amp; Pricing
          </span>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-6">
            Transparent <span className="text-[#79D6A0]">Fee Structure</span>
          </h1>

          <p className="text-lg sm:text-xl text-zinc-300 max-w-3xl mx-auto leading-relaxed mb-10">
            Choose the learning format that fits your schedule and career goals.
            Every Atorax track is built around hands-on projects and real
            industry outcomes.
          </p>

          <button
            onClick={scrollToPlans}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-[#79D6A0] text-[#0B100E] font-semibold hover:bg-[#64c48d] transition-colors cursor-pointer"
          >
            View Plans
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Supported Programs */}
      <section className="px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-6xl mx-auto text-center" data-aos="fade-up">
          <p className="text-sm font-medium text-zinc-400 uppercase tracking-wider mb-4">
            Available Across Atorax Tracks
          </p>
          <div className="flex flex-wrap justify-center gap-2.5">
            {programs.map((program, idx) => (
              <span
                key={idx}
                className="px-4 py-2 rounded-full bg-[#101713] border border-white/10 text-sm text-zinc-300"
              >
                {program}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section
        ref={plansSectionRef}
        className="px-4 sm:px-6 lg:px-8 py-16"
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {plans.map((plan, idx) => {
            const Icon = plan.icon;
            return (
              <div
                key={idx}
                data-aos="fade-up"
                className={`relative rounded-2xl p-8 flex flex-col justify-between border transition-colors ${
                  plan.popular
                    ? "bg-gradient-to-b from-[#13221A] to-[#101713] border-[#79D6A0]/50 shadow-lg shadow-[#79D6A0]/10"
                    : "bg-[#101713] border-white/10 hover:border-white/20"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-11 h-11 rounded-xl bg-[#79D6A0]/10 border border-[#79D6A0]/25 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-[#79D6A0]" />
                    </div>
                    <span
                      className={`text-xs font-semibold px-3 py-1 rounded-full ${
                        plan.popular
                          ? "bg-[#79D6A0] text-[#0B100E]"
                          : "bg-white/5 text-zinc-300 border border-white/10"
                      }`}
                    >
                      {plan.badge}
                    </span>
                  </div>

                  <h2 className="text-2xl font-bold text-white mb-2">
                    {plan.category}
                  </h2>
                  <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                    {plan.description}
                  </p>

                  <div className="mb-6 pb-6 border-b border-white/10">
                    <span className="text-4xl font-bold text-white">
                      {plan.price}
                    </span>
                    <span className="text-sm text-zinc-400 ml-2">
                      / program
                    </span>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {plan.points.map((pt, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm">
                        {pt.included ? (
                          <CheckCircle2 className="w-4 h-4 text-[#79D6A0] shrink-0" />
                        ) : (
                          <XCircle className="w-4 h-4 text-zinc-600 shrink-0" />
                        )}
                        <span
                          className={
                            pt.included ? "text-zinc-200" : "text-zinc-500"
                          }
                        >
                          {pt.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3">
                  <a
                    href={plan.paymentLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg font-semibold transition-colors ${
                      plan.popular
                        ? "bg-[#79D6A0] text-[#0B100E] hover:bg-[#64c48d]"
                        : "bg-white/10 text-white hover:bg-white/15"
                    }`}
                  >
                    Enroll Full Program
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <a
                    href={plan.registrationLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg border border-white/15 text-sm font-medium text-zinc-300 hover:bg-white/5 transition-colors"
                  >
                    Book Your Slot
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Help CTA */}
      <section className="px-4 sm:px-6 lg:px-8 pt-4">
        <div
          className="max-w-4xl mx-auto rounded-2xl bg-[#101713] border border-white/10 p-8 text-center"
          data-aos="fade-up"
        >
          <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
            Not sure which plan is right for you?
          </h3>
          <p className="text-zinc-400 mb-6">
            Talk to an Atorax academic advisor for personalized program and
            scholarship guidance.
          </p>
          <Link
            to="/ContactUs"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#79D6A0] text-[#0B100E] font-semibold hover:bg-[#64c48d] transition-colors"
          >
            Contact Admissions
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
