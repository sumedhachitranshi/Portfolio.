import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Code2,
  Download,
  ExternalLink,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Send,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import ResumeModal from "../components/ResumeModal";
import {
  PROFILE,
  EXPERIENCE,
  PROJECTS,
  SKILL_CATEGORIES,
  LEADERSHIP,
  EDUCATION,
  CERTIFICATIONS,
} from "../data/portfolioData";

const CONTACT_API = import.meta.env.VITE_CONTACT_URL || "http://localhost:8080/api/contact";

function GithubIcon({ className = "w-5 h-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

function LinkedinIcon({ className = "w-5 h-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function LogoBadge({ src, alt, FallbackIcon }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center p-1.5 shrink-0 overflow-hidden shadow-xs">
      {src && !imgError ? (
        <img
          src={src}
          alt={`${alt} logo`}
          onError={() => setImgError(true)}
          className="w-full h-full object-contain"
        />
      ) : (
        <FallbackIcon className="w-6 h-6 text-navy-900" />
      )}
    </div>
  );
}

export default function PortfolioHome() {
  const [modalOpen, setModalOpen] = useState(false);
  const [projectFilter, setProjectFilter] = useState("All");
  const [expandedProject, setExpandedProject] = useState(null);
  const [activeSkillTab, setActiveSkillTab] = useState(Object.keys(SKILL_CATEGORIES)[0]);

  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" });
  const [contactStatus, setContactStatus] = useState({ loading: false, sent: false, error: "" });

  const projectCategories = ["All", ...new Set(PROJECTS.map((p) => p.category))];
  const visibleProjects =
    projectFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === projectFilter);

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setContactStatus({ loading: true, sent: false, error: "" });
    try {
      const res = await fetch(CONTACT_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contactForm),
      });
      if (!res.ok) throw new Error("Unable to send message right now.");
      setContactStatus({ loading: false, sent: true, error: "" });
      setContactForm({ name: "", email: "", message: "" });
    } catch (err) {
      setContactStatus({ loading: false, sent: false, error: err.message });
    }
  };

  return (
    <div className="min-h-screen bg-navy-900 text-white selection:bg-accent selection:text-navy-950">
      {/* Sticky Top Anchor Bar */}
      <nav className="sticky top-0 z-40 bg-navy-900/90 backdrop-blur-md border-b border-navy-800">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="hidden md:flex items-center gap-6 text-sm text-slate-300">
            <a href="#experience" className="hover:text-accent transition">Experience</a>
            <a href="#projects" className="hover:text-accent transition">Projects</a>
            <a href="#skills" className="hover:text-accent transition">Skills</a>
            <a href="#leadership" className="hover:text-accent transition">Leadership and Awards</a>
            <a href="#education" className="hover:text-accent transition">Education</a>
            <a href="#certifications" className="hover:text-accent transition">Certifications and Workshops</a>
          </div>
          <div className="flex items-center gap-2.5 ml-auto">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              className="p-2 rounded-xl bg-navy-800 border border-navy-700 text-slate-300 hover:text-accent hover:border-accent transition"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              title="GitHub"
              className="p-2 rounded-xl bg-navy-800 border border-navy-700 text-slate-300 hover:text-accent hover:border-accent transition"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href={PROFILE.email ? `mailto:${PROFILE.email}` : "#contact"}
              aria-label="Email"
              title={PROFILE.email || "Send a Message"}
              className="p-2 rounded-xl bg-navy-800 border border-navy-700 text-slate-300 hover:text-accent hover:border-accent transition"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>
      </nav>

      {/* Section 1: Hero & Executive Summary */}
      <header id="top" className="max-w-6xl mx-auto px-6 pt-16 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid lg:grid-cols-12 gap-10 items-center"
        >
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 rounded-full bg-navy-800 border border-navy-700 px-3.5 py-1.5 text-xs font-semibold text-accent mb-6">
              <Sparkles className="w-3.5 h-3.5" /> {PROFILE.availability}
            </div>

            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight">
              Hello, I’m <span className="text-accent">{PROFILE.name}</span>.
              <span className="block text-2xl sm:text-4xl font-bold text-slate-200 mt-3">
                {PROFILE.tagline}
              </span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              {PROFILE.summary}
            </p>

            <div className="mt-4 flex items-center gap-2 text-sm text-slate-400">
              <MapPin className="w-4 h-4 text-accent" />
              <span>{PROFILE.location}</span>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                onClick={() => setModalOpen(true)}
                className="inline-flex items-center gap-2.5 rounded-xl bg-accent hover:bg-accent-hover text-navy-950 font-bold px-6 py-3.5 text-sm transition transform hover:-translate-y-0.5 shadow-xl shadow-accent/20 cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4" /> Verify & Download Resume
              </button>

              <div className="flex items-center gap-3 pl-2">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="p-2.5 rounded-xl bg-navy-800 border border-navy-700 text-slate-300 hover:text-accent hover:border-accent transition"
                >
                  <LinkedinIcon className="w-5 h-5" />
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="p-2.5 rounded-xl bg-navy-800 border border-navy-700 text-slate-300 hover:text-accent hover:border-accent transition"
                >
                  <GithubIcon className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="rounded-2xl bg-navy-800 border border-navy-700 p-6 shadow-2xl space-y-5">
              <h2 className="text-xs font-bold uppercase tracking-widest text-accent">
                At a Glance
              </h2>
              {PROFILE.highlights.map((item) => (
                <div key={item.label} className="border-b border-navy-700 last:border-none pb-4 last:pb-0">
                  <div className="text-3xl font-extrabold text-white">{item.metric}</div>
                  <div className="text-sm text-slate-300 mt-0.5">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </header>

      {/* Section 2: Work Experience */}
      <section id="experience" className="max-w-6xl mx-auto px-6 py-16 border-t border-navy-800">
        <div className="flex items-center gap-3 mb-10">
          <Briefcase className="w-6 h-6 text-accent" />
          <h2 className="text-3xl font-bold text-white">Work Experience</h2>
        </div>

        <div className="space-y-8 border-l-2 border-navy-700 ml-3 pl-8">
          {EXPERIENCE.map((exp, idx) => (
            <motion.div
              key={exp.role + exp.company}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="relative rounded-2xl bg-navy-800 border border-navy-700 p-6 shadow-lg"
            >
              <span className="absolute -left-[41px] top-7 h-4 w-4 rounded-full bg-accent border-4 border-navy-900" />
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-4">
                  <LogoBadge src={exp.logo} alt={exp.company} FallbackIcon={Briefcase} />
                  <div>
                    <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                    <p className="text-accent font-semibold text-sm">{exp.company}</p>
                  </div>
                </div>
                <span className="inline-block rounded-full bg-navy-900 border border-navy-700 px-3.5 py-1 text-xs font-mono text-slate-300">
                  {exp.period} • {exp.location}
                </span>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                {exp.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Section 3: Featured Projects */}
      <section id="projects" className="max-w-6xl mx-auto px-6 py-16 border-t border-navy-800">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="flex items-center gap-3">
              <Code2 className="w-6 h-6 text-accent" />
              <h2 className="text-3xl font-bold text-white">Featured Projects</h2>
            </div>
            <p className="text-slate-400 text-sm mt-1">
              Filter by stack and expand any card to inspect system architecture & impact
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {projectCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setProjectFilter(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition cursor-pointer ${
                  projectFilter === cat
                    ? "bg-accent text-navy-950"
                    : "bg-navy-800 text-slate-300 hover:text-white border border-navy-700"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {visibleProjects.map((project, idx) => {
            const isExpanded = expandedProject === project.title;
            return (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="rounded-2xl bg-navy-800 border border-navy-700 hover:border-accent/60 p-6 flex flex-col justify-between transition-colors shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold uppercase tracking-wider text-accent">
                      {project.category}
                    </span>
                    <div className="flex items-center gap-3 text-slate-400">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="GitHub"
                        className="hover:text-white transition"
                      >
                        <GithubIcon className="w-4 h-4" />
                      </a>
                      
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-white">{project.title}</h3>
                  <p className="mt-3 text-sm text-slate-300 leading-relaxed">{project.summary}</p>

                  <button
                    type="button"
                    onClick={() => setExpandedProject(isExpanded ? null : project.title)}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline cursor-pointer"
                  >
                    {isExpanded ? (
                      <>Hide Architecture & Impact <ChevronUp className="w-3.5 h-3.5" /></>
                    ) : (
                      <>View Architecture & Impact <ChevronDown className="w-3.5 h-3.5" /></>
                    )}
                  </button>

                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-3 rounded-xl bg-navy-900 border border-navy-700 p-3.5 text-xs space-y-2 text-slate-300">
                          <p><strong className="text-white">Architecture:</strong> {project.architecture}</p>
                          <p><strong className="text-accent">Impact:</strong> {project.impact}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="mt-6 pt-4 border-t border-navy-700 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-md bg-navy-900 px-2.5 py-1 text-xs font-mono text-slate-200 border border-navy-700"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Section 4: Crisp White Technical Skills */}
      <section id="skills" className="bg-white text-navy-900 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-3">
            <Layers className="w-6 h-6 text-accent" />
            <h2 className="text-3xl font-extrabold text-navy-900">Technical Skills</h2>
          </div>
          <p className="text-slate-600 text-sm mb-8">
            Select a domain below to inspect production tools, frameworks, and languages
          </p>

          <div className="flex flex-wrap gap-2.5 mb-8">
            {Object.keys(SKILL_CATEGORIES).map((category) => (
              <button
                key={category}
                onClick={() => setActiveSkillTab(category)}
                className={`px-5 py-2.5 rounded-xl text-sm font-bold transition cursor-pointer ${
                  activeSkillTab === category
                    ? "bg-navy-900 text-white shadow-md"
                    : "bg-slate-100 text-navy-900 hover:bg-slate-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <motion.div
            key={activeSkillTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl border border-slate-200 bg-slate-50 p-8"
          >
            <h3 className="text-lg font-bold text-navy-900 mb-4">{activeSkillTab}</h3>
            <div className="flex flex-wrap gap-3">
              {SKILL_CATEGORIES[activeSkillTab].map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center gap-2 rounded-xl bg-white border border-slate-200 px-4 py-2.5 text-sm font-semibold text-navy-900 shadow-xs"
                >
                  <span className="h-2 w-2 rounded-full bg-accent" />
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Section 5: Leadership & Awards */}
      <section id="leadership" className="max-w-6xl mx-auto px-6 py-20">
        <div className="flex items-center gap-3 mb-3">
          <Users className="w-6 h-6 text-accent" />
          <h2 className="text-3xl font-bold text-white">Leadership & Awards</h2>
        </div>
        <p className="text-slate-400 text-sm mb-10">
          Demonstrated ownership, team coordination, and technical mentorship
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          {LEADERSHIP.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="rounded-2xl bg-navy-800 border border-navy-700 p-6 flex flex-col justify-between"
            >
              <div>
                <span className="inline-block rounded-md bg-accent/15 text-accent px-3 py-1 text-xs font-bold mb-4">
                  {item.trait}
                </span>
                <h3 className="text-lg font-bold text-white">{item.title}</h3>
                <p className="text-xs font-mono text-slate-400 mt-1">{item.context}</p>
                <p className="mt-4 text-sm text-slate-300 leading-relaxed">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Section 6: Crisp White Education & Certifications (Stacked Vertically) */}
      <section className="bg-white text-navy-900 py-20">
        <div className="max-w-6xl mx-auto px-6 space-y-16">
          {/* Education Block */}
          <div id="education" className="scroll-mt-24">
            <div className="flex items-center gap-3 mb-6">
              <GraduationCap className="w-6 h-6 text-accent" />
              <h2 className="text-3xl font-extrabold text-navy-900">Education</h2>
            </div>

            <div className="space-y-4">
              {EDUCATION.map((edu) => (
                <div
                  key={edu.degree}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-xs"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-4">
                      <LogoBadge src={edu.logo} alt={edu.institution} FallbackIcon={GraduationCap} />
                      <div>
                        <h3 className="text-xl font-bold text-navy-900">{edu.degree}</h3>
                        <p className="text-sm font-semibold text-slate-700 mt-1">{edu.institution}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="inline-block rounded-full bg-navy-900 text-white px-3.5 py-1 text-xs font-mono">
                        {edu.period}
                      </span>
                      <span className="text-sm font-bold text-amber-600">{edu.score}</span>
                    </div>
                  </div>

                  {edu.coursework && edu.coursework.length > 0 && (
                    <div className="mt-5 pt-4 border-t border-slate-200">
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5 flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5" /> Relevant Coursework
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {edu.coursework.map((course) => (
                          <span
                            key={course}
                            className="rounded-lg bg-white border border-slate-200 px-3 py-1 text-xs font-medium text-slate-700"
                          >
                            {course}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Certifications & Workshops Block (Below Education) */}
          <div id="certifications" className="scroll-mt-24 pt-12 border-t border-slate-200">
            <div className="flex items-center gap-3 mb-6">
              <Award className="w-6 h-6 text-accent" />
              <h2 className="text-3xl font-extrabold text-navy-900">Certifications and Workshops</h2>
            </div>

            <div className="space-y-4">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.title}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-5 flex items-center justify-between gap-4 hover:border-navy-900 transition"
                >
                  <div className="flex items-center gap-4">
                    <LogoBadge src={cert.logo} alt={cert.issuer} FallbackIcon={Award} />
                    <div>
                      <h3 className="text-base font-bold text-navy-900">{cert.title}</h3>
                      <p className="text-xs text-slate-600 mt-1">
                        {cert.issuer} • Issued {cert.date}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: Direct Contact & Verified Resume CTA */}
      <section id="contact" className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-5">
            <h2 className="text-3xl font-extrabold text-white">
              Ready to build something impactful together?
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Whether you are hiring for a Software Engineering role or discussing a technical project, send a direct note or download my resume.
            </p>
            <div className="pt-2">
              <button
                onClick={() => setModalOpen(true)}
                className="inline-flex items-center gap-2.5 rounded-xl bg-accent hover:bg-accent-hover text-navy-950 font-bold px-6 py-3.5 text-sm transition shadow-xl shadow-accent/20 cursor-pointer"
              >
                <Download className="w-4 h-4" /> Download Resume (PDF)
              </button>
            </div>
          </div>

          <form
            onSubmit={handleContactSubmit}
            className="lg:col-span-7 rounded-2xl bg-navy-800 border border-navy-700 p-6 sm:p-8 space-y-4 shadow-xl"
          >
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Mail className="w-5 h-5 text-accent" /> Direct Message
            </h3>

            <div className="grid sm:grid-cols-2 gap-4">
              <input
                type="text"
                required
                placeholder="Your Name / Company"
                value={contactForm.name}
                onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                className="w-full rounded-xl bg-navy-900 border border-navy-700 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-accent focus:outline-none"
              />
              <input
                type="email"
                required
                placeholder="recruiter@company.com"
                value={contactForm.email}
                onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                className="w-full rounded-xl bg-navy-900 border border-navy-700 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-accent focus:outline-none"
              />
            </div>

            <textarea
              rows={4}
              required
              placeholder="Role details, interview availability, or message..."
              value={contactForm.message}
              onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
              className="w-full rounded-xl bg-navy-900 border border-navy-700 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-accent focus:outline-none"
            />

            {contactStatus.error && <p className="text-xs text-red-400">{contactStatus.error}</p>}
            {contactStatus.sent && (
              <p className="text-xs text-emerald-400">Message delivered, Thankyou! I will reply as soon as possible.</p>
            )}

            <button
              type="submit"
              disabled={contactStatus.loading}
              className="inline-flex items-center gap-2 rounded-xl bg-white hover:bg-slate-100 text-navy-900 font-bold px-6 py-3 text-sm transition cursor-pointer disabled:opacity-60"
            >
              <Send className="w-4 h-4" />
              {contactStatus.loading ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </section>

      <footer className="border-t border-navy-800 py-8 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} {PROFILE.name}.
      </footer>

      <ResumeModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}