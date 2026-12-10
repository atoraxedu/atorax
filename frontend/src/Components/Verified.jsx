import React, { useState } from "react";
import axios from "axios";
import API from "../API";
import toast, { Toaster } from "react-hot-toast";
import {
  Award,
  CheckCircle2,
  ExternalLink,
  KeyRound,
  Search,
  ShieldCheck,
} from "lucide-react";

const Verified = () => {
  const [certId, setCertId] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setResult(null);

    const trimmedId = certId.trim();

    if (!trimmedId) {
      toast.error("Verification Code cannot be empty.");
      return;
    }

    setLoading(true);

    try {
      const response = await axios.get(`${API}/verify-certificate/${trimmedId}`);
      setResult(response.data);
      toast.success("Certificate verified successfully!");
    } catch (error) {
      toast.error(error.response?.data?.error || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F5F2] text-[#141414] pt-28 pb-20 sm:pt-36 sm:pb-28 px-4 sm:px-6 lg:px-8">
      <Toaster position="top-center" />

      <div className="max-w-3xl mx-auto">
        {/* Hero */}
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E6E2DC] text-xs font-medium text-[#555555] mb-5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#0F7B53]" />
            Credential Verification
          </span>

          <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.1] text-[#141414]">
            Verify an Atorax Certificate
          </h1>

          <p className="mt-4 text-sm sm:text-base text-[#555555] max-w-xl mx-auto leading-relaxed">
            Enter the unique User Verification Code printed on the certificate
            to confirm its authenticity and view the issued record.
          </p>
        </div>

        {/* Verification Form Card */}
        <div className="bg-white border border-[#E6E2DC] rounded-[24px] p-6 sm:p-8 shadow-[0_16px_44px_-24px_rgba(20,20,20,0.12)]">
          <form onSubmit={handleSubmit} className="space-y-4">
            <label
              htmlFor="cert-id-input"
              className="block text-sm font-medium text-[#222222]"
            >
              User Verification Code
            </label>

            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <KeyRound className="w-4 h-4 text-[#888888] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="cert-id-input"
                  type="text"
                  placeholder="Enter User Verification Code"
                  value={certId}
                  onChange={(e) => setCertId(e.target.value)}
                  className="w-full pl-10 pr-4 py-3.5 rounded-xl bg-[#F7F5F2] border border-[#E6E2DC] text-sm text-[#141414] placeholder:text-[#999999] focus:outline-none focus:bg-white focus:border-[#141414] transition-colors"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="px-6 py-3.5 rounded-xl bg-[#141414] hover:bg-black disabled:opacity-60 text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors cursor-pointer shrink-0"
              >
                <Search className="w-4 h-4" />
                {loading ? "Verifying..." : "Verify Certificate"}
              </button>
            </div>
          </form>

          {/* Verified Result Card */}
          {result && (
            <div className="mt-6 rounded-2xl bg-[#18191D] text-white p-6 sm:p-7 border border-white/10">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-[#0F7B53]/20 border border-[#0F7B53]/40 flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5 text-[#34D399]" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#34D399] font-semibold">
                      Verified Credential
                    </p>
                    <h2 className="text-lg font-semibold text-white">
                      Certificate Details
                    </h2>
                  </div>
                </div>

                <Award className="w-5 h-5 text-white/40 hidden sm:block" />
              </div>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl bg-white/[0.04] border border-white/10 p-4">
                  <p className="text-xs text-white/55 mb-1">Recipient Name</p>
                  <p className="text-base font-medium text-white">
                    {result.name}
                  </p>
                </div>

                <div className="rounded-xl bg-white/[0.04] border border-white/10 p-4">
                  <p className="text-xs text-white/55 mb-1">Program / Domain</p>
                  <p className="text-base font-medium text-white">
                    {result.domain}
                  </p>
                </div>
              </div>

              {result.url && (
                <div className="mt-5">
                  <a
                    href={result.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-[#141414] hover:bg-white/90 text-sm font-medium transition-colors"
                  >
                    View Certificate
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              )}
            </div>
          )}
        </div>

        {/* How Verification Works */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            {
              step: "01",
              title: "Locate Code",
              desc: "Find the verification code on the certificate document.",
            },
            {
              step: "02",
              title: "Submit ID",
              desc: "Enter the code above and click Verify Certificate.",
            },
            {
              step: "03",
              title: "Confirm Record",
              desc: "View the recipient name, domain, and official certificate.",
            },
          ].map((item) => (
            <div
              key={item.step}
              className="rounded-2xl bg-white border border-[#E6E2DC] p-5"
            >
              <span className="text-xs font-semibold text-[#FF6B2C]">
                {item.step}
              </span>
              <h3 className="mt-1.5 text-sm font-semibold text-[#141414]">
                {item.title}
              </h3>
              <p className="mt-1 text-xs text-[#666666] leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Verified;
