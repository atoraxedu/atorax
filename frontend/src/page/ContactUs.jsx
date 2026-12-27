import { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import AOS from "aos";
import "aos/dist/aos.css";
import {
  Mail,
  Phone,
  MessageSquare,
  Send,
  Sparkles,
  CheckCircle2,
  Clock,
  FileText,
} from "lucide-react";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    fname: "",
    email: "",
    cno: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await fetch(
        "https://script.google.com/macros/s/AKfycbzK2IzfOrP43zo2ffORev5hfW3PGlkC76X-9aj63m-lAtmpCJrZpIO8bRzxzA1g8HsSSA/exec",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
          body: new URLSearchParams(formData).toString(),
          mode: "no-cors",
        }
      );
      toast.success("Message sent! Our team will get back to you shortly.");
      setFormData({
        fname: "",
        email: "",
        cno: "",
        message: "",
      });
    } catch (error) {
      console.error(error);
      toast.error("Failed to submit your message. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const steps = [
    {
      title: "1. Share Your Query",
      description:
        "Fill out the form with your name, contact details, and what you need help with.",
      icon: <FileText className="w-5 h-5 text-[#79D6A0]" />,
    },
    {
      title: "2. Counselor Review",
      description:
        "Our academic or support team reviews your request and matches you with the right advisor.",
      icon: <CheckCircle2 className="w-5 h-5 text-[#79D6A0]" />,
    },
    {
      title: "3. Quick Response",
      description:
        "Expect a response via email, phone, or WhatsApp within 24 business hours.",
      icon: <Clock className="w-5 h-5 text-[#79D6A0]" />,
    },
  ];

  return (
    <div className="min-h-screen bg-[#0B100E] text-zinc-100 pt-24 pb-16">
      <Toaster position="top-center" reverseOrder={false} />

      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 sm:px-6 lg:px-8 py-14 md:py-20">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[320px] bg-[#79D6A0]/10 blur-[120px] rounded-full" />
        </div>

        <div className="relative max-w-4xl mx-auto text-center" data-aos="fade-up">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#79D6A0]/10 border border-[#79D6A0]/30 text-[#79D6A0] text-xs font-semibold uppercase tracking-wider mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            Atorax Support
          </span>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-5">
            Get in <span className="text-[#79D6A0]">Touch</span>
          </h1>

          <p className="text-lg sm:text-xl text-zinc-300 max-w-2xl mx-auto leading-relaxed">
            Have questions about Atorax programs, admissions, or career
            support? Reach out and our team will be glad to help.
          </p>
        </div>
      </section>

      {/* Main Content: Contact Info + Form */}
      <section className="px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
          {/* Left Column: Direct Channels & Process */}
          <div className="lg:col-span-2 space-y-6" data-aos="fade-up">
            <div className="rounded-2xl bg-[#101713] border border-white/10 p-7 space-y-5">
              <h2 className="text-2xl font-bold text-white">
                Connect With Us
              </h2>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Whether you are exploring our AI, Full-Stack, or Data Analytics
                tracks, or need enrollment assistance, we&apos;re just a message
                away.
              </p>

              <div className="space-y-4 pt-2">
                <a
                  href="mailto:support@atorax.com"
                  className="flex items-center gap-3.5 p-3.5 rounded-xl bg-[#0B100E] border border-white/10 hover:border-[#79D6A0]/40 transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#79D6A0]/10 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-[#79D6A0]" />
                  </div>
                  <div>
                    <div className="text-xs text-zinc-400">Email</div>
                    <div className="text-sm font-medium text-white">
                      support@atorax.com
                    </div>
                  </div>
                </a>

                <a
                  href="https://wa.me/919686398362?text=Hi%20Atorax%2C%20I%20have%20questions%20regarding%20your%20programs."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 p-3.5 rounded-xl bg-[#0B100E] border border-white/10 hover:border-[#79D6A0]/40 transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#79D6A0]/10 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-[#79D6A0]" />
                  </div>
                  <div>
                    <div className="text-xs text-zinc-400">
                      WhatsApp / Phone
                    </div>
                    <div className="text-sm font-medium text-white">
                      +91 96863 98362
                    </div>
                  </div>
                </a>
              </div>
            </div>

            <div className="rounded-2xl bg-[#101713] border border-white/10 p-7 space-y-4">
              <h3 className="text-lg font-semibold text-white">
                How It Works
              </h3>
              <div className="space-y-4">
                {steps.map((step, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#79D6A0]/10 border border-[#79D6A0]/20 flex items-center justify-center shrink-0 mt-0.5">
                      {step.icon}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-white">
                        {step.title}
                      </div>
                      <p className="text-xs text-zinc-400 leading-relaxed mt-0.5">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <form
            onSubmit={handleSubmit}
            data-aos="fade-up"
            className="lg:col-span-3 rounded-2xl bg-[#101713] border border-white/10 p-8 space-y-5"
          >
            <div className="flex items-center gap-2.5 mb-2">
              <MessageSquare className="w-5 h-5 text-[#79D6A0]" />
              <h2 className="text-2xl font-bold text-white">
                Send Us a Message
              </h2>
            </div>

            <div>
              <label
                htmlFor="fname"
                className="block text-sm font-medium text-zinc-300 mb-1.5"
              >
                Full Name *
              </label>
              <input
                type="text"
                name="fname"
                id="fname"
                placeholder="Enter your full name"
                maxLength={60}
                value={formData.fname}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg bg-[#0B100E] border border-white/15 text-white placeholder-zinc-500 focus:outline-none focus:border-[#79D6A0]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-zinc-300 mb-1.5"
                >
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-[#0B100E] border border-white/15 text-white placeholder-zinc-500 focus:outline-none focus:border-[#79D6A0]"
                />
              </div>

              <div>
                <label
                  htmlFor="cno"
                  className="block text-sm font-medium text-zinc-300 mb-1.5"
                >
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="cno"
                  id="cno"
                  placeholder="+91 98765 43210"
                  value={formData.cno}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-[#0B100E] border border-white/15 text-white placeholder-zinc-500 focus:outline-none focus:border-[#79D6A0]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium text-zinc-300 mb-1.5"
              >
                Your Message *
              </label>
              <textarea
                name="message"
                id="message"
                rows={5}
                placeholder="Tell us how we can help you..."
                value={formData.message}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg bg-[#0B100E] border border-white/15 text-white placeholder-zinc-500 focus:outline-none focus:border-[#79D6A0]"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#79D6A0] text-[#0B100E] font-semibold hover:bg-[#64c48d] transition-colors disabled:opacity-60 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              {submitting ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default ContactUs;
