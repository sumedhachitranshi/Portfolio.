import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Mail, Briefcase, ShieldCheck, Download, Loader2, ArrowLeft } from "lucide-react";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:8080/api/resume";

const PURPOSES = [
  "Hiring / Technical Recruitment",
  "Project Collaboration / Freelance",
  "Professional Networking",
  "Academic / Research Inquiry",
  "Other",
];

export default function ResumeModal({ isOpen, onClose }) {
  const [step, setStep] = useState(1);
  const [purpose, setPurpose] = useState(PURPOSES[0]);
  const [customPurpose, setCustomPurpose] = useState("");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");

  if (!isOpen) return null;

  const finalPurpose = purpose === "Other" ? customPurpose.trim() || "Other" : purpose;

  const handleRequestOtp = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/request-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, purpose: finalPurpose }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not send verification code.");
      setInfo(`We sent a 6-digit code to ${email}`);
      setStep(2);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyAndDownload = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/verify-download`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp }),
      });
      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || "Verification failed.");
      }
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "Sumedha_Chitranshi_Resume.pdf");
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
      resetAndClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const resetAndClose = () => {
    setStep(1);
    setOtp("");
    setError("");
    setInfo("");
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/80 backdrop-blur-sm p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 12 }}
          className="relative w-full max-w-md rounded-2xl bg-navy-800 border border-navy-700 p-6 shadow-2xl text-white"
        >
          <button
            onClick={resetAndClose}
            className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 hover:bg-navy-700 hover:text-white transition"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 mb-5">
            <span className={`h-1.5 w-12 rounded-full ${step >= 1 ? "bg-accent" : "bg-navy-700"}`} />
            <span className={`h-1.5 w-12 rounded-full ${step === 2 ? "bg-accent" : "bg-navy-700"}`} />
          </div>

          {step === 1 ? (
            <form onSubmit={handleRequestOtp} className="space-y-4">
              <div>
                <h3 className="text-xl font-bold text-white">Download Resume</h3>
                <p className="text-sm text-slate-300 mt-1">
                  Select your purpose and verify your email to unlock the PDF.
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                  Purpose of Download
                </label>
                <div className="relative">
                  <Briefcase className="w-4 h-4 text-accent absolute left-3.5 top-3.5" />
                  <select
                    value={purpose}
                    onChange={(e) => setPurpose(e.target.value)}
                    className="w-full rounded-xl bg-navy-900 border border-navy-700 pl-10 pr-4 py-2.5 text-sm text-white focus:border-accent focus:outline-none"
                  >
                    {PURPOSES.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {purpose === "Other" && (
                <input
                  type="text"
                  required
                  placeholder="Briefly describe your purpose..."
                  value={customPurpose}
                  onChange={(e) => setCustomPurpose(e.target.value)}
                  className="w-full rounded-xl bg-navy-900 border border-navy-700 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-accent focus:outline-none"
                />
              )}

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                  Work or Personal Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-accent absolute left-3.5 top-3.5" />
                  <input
                    type="email"
                    required
                    placeholder="recruiter@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl bg-navy-900 border border-navy-700 pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-accent focus:outline-none"
                  />
                </div>
              </div>

              {error && <p className="text-xs text-red-400 bg-red-950/40 p-2.5 rounded-lg">{error}</p>}

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-accent hover:bg-accent-hover text-navy-950 font-semibold py-3 text-sm transition cursor-pointer disabled:opacity-60"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Send Verification Code"}
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyAndDownload} className="space-y-4">
              <button
                type="button"
                onClick={() => { setStep(1); setError(""); }}
                className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-accent transition"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Change email
              </button>

              <div>
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-accent" /> Verify Your Email
                </h3>
                <p className="text-sm text-slate-300 mt-1">{info}</p>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                  6-Digit Verification Code
                </label>
                <input
                  type="text"
                  required
                  maxLength={6}
                  pattern="\d{6}"
                  placeholder="000000"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                  className="w-full text-center tracking-[0.5em] text-xl font-bold rounded-xl bg-navy-900 border border-navy-700 px-4 py-3 text-white placeholder-slate-600 focus:border-accent focus:outline-none"
                />
              </div>

              {error && <p className="text-xs text-red-400 bg-red-950/40 p-2.5 rounded-lg">{error}</p>}

              <button
                type="submit"
                disabled={loading || otp.length !== 6}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-accent hover:bg-accent-hover text-navy-950 font-semibold py-3 text-sm transition cursor-pointer disabled:opacity-60"
              >
                {loading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    <Download className="w-4 h-4" /> Verify & Download PDF
                  </>
                )}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}