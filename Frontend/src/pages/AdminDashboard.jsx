import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  FileText,
  Lock,
  Mail,
  RefreshCw,
  ShieldCheck,
  User,
} from "lucide-react";

const RESUME_API = (import.meta.env.VITE_API_URL || "http://localhost:8080/api/resume").replace(/\/$/, "");
const CONTACT_API = (import.meta.env.VITE_CONTACT_URL || "http://localhost:8080/api/contact").replace(/\/$/, "");

export default function AdminDashboard() {
  const [adminKey, setAdminKey] = useState("");
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [leads, setLeads] = useState([]);
  const [messages, setMessages] = useState([]);
  const [activeTab, setActiveTab] = useState("messages");

  const fetchDashboardData = async (keyToUse) => {
    setLoading(true);
    setError("");

    try {
      const headers = { "X-Admin-Key": keyToUse };
      const [leadsRes, messagesRes] = await Promise.all([
        fetch(`${RESUME_API}/leads`, { headers }),
        fetch(`${CONTACT_API}/messages`, { headers }),
      ]);

      if (leadsRes.status === 401 || messagesRes.status === 401) {
        setIsUnlocked(false);
        throw new Error("Invalid admin secret key. Access denied.");
      }

      if (!leadsRes.ok || !messagesRes.ok) {
        throw new Error("Failed to fetch records from the backend server.");
      }

      const [leadsData, messagesData] = await Promise.all([
        leadsRes.json(),
        messagesRes.json(),
      ]);

      setLeads(leadsData);
      setMessages(messagesData);
      setIsUnlocked(true);
    } catch (err) {
      setError(err.message || "Unable to connect to server.");
    } finally {
      setLoading(false);
    }
  };

  const handleUnlock = (e) => {
    e.preventDefault();
    if (!adminKey.trim()) return;
    fetchDashboardData(adminKey.trim());
  };

  const handleLock = () => {
    setAdminKey("");
    setIsUnlocked(false);
    setLeads([]);
    setMessages([]);
    setError("");
  };

  const formatDate = (isoString) => {
    if (!isoString) return "—";
    return new Date(isoString).toLocaleString(undefined, {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  if (!isUnlocked) {
    return (
      <div className="min-h-screen bg-navy-900 text-white flex items-center justify-center px-4">
        <div className="w-full max-w-md rounded-2xl bg-navy-800 border border-navy-700 p-8 shadow-2xl space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-accent/15 text-accent">
              <Lock className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Owner Vault</h1>
              <p className="text-xs text-slate-400">Enter your admin secret key to continue</p>
            </div>
          </div>

          <form onSubmit={handleUnlock} className="space-y-4">
            <input
              type="password"
              required
              placeholder="Enter app.admin.secret..."
              value={adminKey}
              onChange={(e) => setAdminKey(e.target.value)}
              className="w-full rounded-xl bg-navy-900 border border-navy-700 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-accent focus:outline-none"
            />

            {error && <p className="text-xs text-red-400">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-accent hover:bg-accent-hover text-navy-950 font-bold px-5 py-3 text-sm transition cursor-pointer disabled:opacity-60"
            >
              <ShieldCheck className="w-4 h-4" />
              {loading ? "Verifying..." : "Unlock Dashboard"}
            </button>
          </form>

          <div className="pt-2 border-t border-navy-700 text-center">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-accent transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Portfolio
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const verifiedCount = leads.filter((l) => l.verified).length;

  return (
    <div className="min-h-screen bg-navy-900 text-white">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-navy-900/90 backdrop-blur-md border-b border-navy-800">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-accent" />
            <span className="font-bold text-base text-white">Portfolio Admin Vault</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => fetchDashboardData(adminKey.trim())}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-xl bg-navy-800 border border-navy-700 hover:border-accent px-3.5 py-2 text-xs font-semibold text-slate-200 transition cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </button>
            <button
              onClick={handleLock}
              className="inline-flex items-center gap-1.5 rounded-xl bg-navy-800 border border-navy-700 hover:border-red-400 px-3.5 py-2 text-xs font-semibold text-slate-300 hover:text-red-400 transition cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5" />
              Lock
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-10 space-y-8">
        {error && (
          <div className="rounded-xl bg-red-500/10 border border-red-500/40 px-4 py-3 text-xs text-red-300">
            {error}
          </div>
        )}

        {/* Summary Cards */}
        <div className="grid sm:grid-cols-3 gap-4">
          <div className="rounded-2xl bg-navy-800 border border-navy-700 p-5">
            <p className="text-xs uppercase tracking-wider text-slate-400">Contact Messages</p>
            <p className="text-3xl font-extrabold text-white mt-1">{messages.length}</p>
          </div>
          <div className="rounded-2xl bg-navy-800 border border-navy-700 p-5">
            <p className="text-xs uppercase tracking-wider text-slate-400">Resume OTP Requests</p>
            <p className="text-3xl font-extrabold text-white mt-1">{leads.length}</p>
          </div>
          <div className="rounded-2xl bg-navy-800 border border-navy-700 p-5">
            <p className="text-xs uppercase tracking-wider text-slate-400">Verified Downloads</p>
            <p className="text-3xl font-extrabold text-accent mt-1">{verifiedCount}</p>
          </div>
        </div>

        {/* Switch Tabs */}
        <div className="flex flex-wrap gap-3 border-b border-navy-800 pb-4">
          <button
            onClick={() => setActiveTab("messages")}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition cursor-pointer ${
              activeTab === "messages"
                ? "bg-accent text-navy-950"
                : "bg-navy-800 text-slate-300 border border-navy-700 hover:text-white"
            }`}
          >
            <Mail className="w-4 h-4" />
            Contact Messages ({messages.length})
          </button>
          <button
            onClick={() => setActiveTab("leads")}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition cursor-pointer ${
              activeTab === "leads"
                ? "bg-accent text-navy-950"
                : "bg-navy-800 text-slate-300 border border-navy-700 hover:text-white"
            }`}
          >
            <FileText className="w-4 h-4" />
            Resume Download Leads ({leads.length})
          </button>
        </div>

        {/* Tab 1: Contact Messages */}
        {activeTab === "messages" && (
          <section className="space-y-4">
            {messages.length === 0 ? (
              <div className="rounded-2xl bg-navy-800 border border-navy-700 p-10 text-center text-sm text-slate-400">
                No contact messages received yet.
              </div>
            ) : (
              messages.map((msg) => (
                <div
                  key={msg.id}
                  className="rounded-2xl bg-navy-800 border border-navy-700 p-6 space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="inline-flex items-center gap-1.5 font-bold text-white text-base">
                        <User className="w-4 h-4 text-accent" />
                        {msg.name}
                      </span>
                      <a
                        href={`mailto:${msg.email}`}
                        className="text-xs font-mono text-accent hover:underline"
                      >
                        {msg.email}
                      </a>
                    </div>
                    <span className="text-xs font-mono text-slate-400">
                      {formatDate(msg.createdAt)}
                    </span>
                  </div>

                  <p className="rounded-xl bg-navy-900 border border-navy-700 p-4 text-sm text-slate-200 whitespace-pre-wrap leading-relaxed">
                    {msg.message}
                  </p>
                </div>
              ))
            )}
          </section>
        )}

        {/* Tab 2: Resume Leads */}
        {activeTab === "leads" && (
          <section className="rounded-2xl bg-navy-800 border border-navy-700 overflow-hidden">
            {leads.length === 0 ? (
              <div className="p-10 text-center text-sm text-slate-400">
                No resume download requests recorded yet.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-navy-900/70 text-xs uppercase tracking-wider text-slate-400 border-b border-navy-700">
                    <tr>
                      <th className="px-6 py-3.5">Email</th>
                      <th className="px-6 py-3.5">Purpose</th>
                      <th className="px-6 py-3.5">Status</th>
                      <th className="px-6 py-3.5">Requested At</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-navy-700">
                    {leads.map((lead) => (
                      <tr key={lead.id} className="hover:bg-navy-900/40">
                        <td className="px-6 py-4 font-mono text-xs text-white">{lead.email}</td>
                        <td className="px-6 py-4 text-slate-300">{lead.purpose}</td>
                        <td className="px-6 py-4">
                          {lead.verified ? (
                            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 text-emerald-400 px-2.5 py-0.5 text-xs font-semibold">
                              <CheckCircle2 className="w-3.5 h-3.5" /> Downloaded
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 text-amber-400 px-2.5 py-0.5 text-xs font-semibold">
                              <Clock className="w-3.5 h-3.5" /> Pending OTP
                            </span>
                          )}
                        </td>
                        <td className="px-6 py-4 font-mono text-xs text-slate-400">
                          {formatDate(lead.createdAt)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  );
}
