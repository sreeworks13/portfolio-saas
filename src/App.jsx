import { useState, useEffect, useRef } from "react";

// ── CONFIG ──────────────────────────────────────────────
// Replace these with real EmailJS values when deploying for a client
const EMAILJS_SERVICE  = "service_3hd723s";
const EMAILJS_TEMPLATE = "template_ze7xpyb";
const EMAILJS_KEY      = "lEWt34mllOv77yJIC";

// ── DATA ────────────────────────────────────────────────
const SKILLS = [
  { name: "React",        level: 92, icon: "⚛️" },
  { name: "JavaScript",   level: 90, icon: "🟨" },
  { name: "Tailwind CSS", level: 88, icon: "🎨" },
  { name: "HTML & CSS",   level: 95, icon: "🌐" },
  { name: "Node.js",      level: 75, icon: "🟢" },
  { name: "Firebase",     level: 70, icon: "🔥" },
  { name: "Figma",        level: 72, icon: "🖌️" },
  { name: "Git & GitHub", level: 85, icon: "🐙" },
];

const PROJECTS = [
  {
    title: "NovaPay Dashboard",
    desc: "A fintech SaaS dashboard with real-time transaction tracking, analytics charts, and multi-currency support. Built with React, Recharts, and Firebase.",
    tags: ["React", "Firebase", "Recharts", "Tailwind"],
    color: "#00d4aa",
    emoji: "💳",
  },
  {
    title: "Lens — Photo Portfolio",
    desc: "A minimal photographer portfolio with masonry gallery, lightbox viewer, lazy loading, and smooth page transitions using Framer Motion.",
    tags: ["React", "Framer Motion", "CSS Grid"],
    color: "#f59e0b",
    emoji: "📷",
  },
  {
    title: "TaskFlow",
    desc: "A Kanban-style project management web app with drag-and-drop boards, user auth, real-time updates, and team collaboration features.",
    tags: ["React", "Node.js", "Firebase", "DnD"],
    color: "#818cf8",
    emoji: "📋",
  },
];

const TESTIMONIALS = [
  {
    name: "Sarah Mitchell",
    role: "Founder, Bloom Agency",
    text: "Alex delivered our landing page in 2 days and it looked better than anything we'd seen on Fiverr. Clean code, great communication, zero revisions needed.",
    avatar: "SM",
    stars: 5,
  },
  {
    name: "David Chen",
    role: "CTO, Launchpad SaaS",
    text: "We needed a React dashboard fast. Alex understood the brief immediately and the result was exactly what we envisioned. Will hire again without question.",
    avatar: "DC",
    stars: 5,
  },
  {
    name: "Priya Nair",
    role: "Freelance Designer",
    text: "Turned my Figma mockup into pixel-perfect code. Every animation, every spacing detail — done perfectly. The best frontend dev I've worked with.",
    avatar: "PN",
    stars: 5,
  },
];

const NAV = ["About", "Skills", "Projects", "Testimonials", "Contact"];

// ── HOOKS ───────────────────────────────────────────────
function useInView(threshold = 0.1) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function FadeIn({ children, delay = 0, className = "", up = true }) {
  const [ref, visible] = useInView();
  return (
    <div ref={ref} className={className} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : up ? "translateY(30px)" : "translateY(0) scale(0.96)",
      transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
    }}>
      {children}
    </div>
  );
}

// ── SECTION HEADER ───────────────────────────────────────
function SectionHeader({ label, title, sub }) {
  return (
    <FadeIn>
      <div style={{ textAlign: "center", marginBottom: 56 }}>
        <span style={{
          display: "inline-block", fontSize: 11, fontWeight: 700,
          letterSpacing: 3, textTransform: "uppercase",
          color: "#00d4aa", marginBottom: 10,
          borderBottom: "1px solid #00d4aa44", paddingBottom: 4
        }}>{label}</span>
        <h2 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "clamp(28px,4.5vw,44px)", fontWeight: 700,
          color: "#f0ede8", margin: "0 0 12px", letterSpacing: "-0.5px"
        }}>{title}</h2>
        {sub && <p style={{ color: "#7a7a6a", fontSize: 15, maxWidth: 480, margin: "0 auto" }}>{sub}</p>}
      </div>
    </FadeIn>
  );
}

// ── SKILL BAR ────────────────────────────────────────────
function SkillBar({ skill, delay }) {
  const [ref, visible] = useInView();
  return (
    <div ref={ref} style={{ marginBottom: 18 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 7 }}>
        <span style={{ fontSize: 13, color: "#c0bdb5", fontWeight: 500 }}>
          {skill.icon} {skill.name}
        </span>
        <span style={{ fontSize: 12, color: "#00d4aa", fontWeight: 600 }}>{skill.level}%</span>
      </div>
      <div style={{ background: "rgba(255,255,255,0.06)", borderRadius: 99, height: 6, overflow: "hidden" }}>
        <div style={{
          height: "100%", borderRadius: 99,
          background: "linear-gradient(90deg, #00d4aa, #00a87d)",
          width: visible ? `${skill.level}%` : "0%",
          transition: `width 1s ease ${delay}s`,
          boxShadow: "0 0 10px rgba(0,212,170,0.4)"
        }} />
      </div>
    </div>
  );
}

// ── STAR RATING ──────────────────────────────────────────
function Stars({ n }) {
  return (
    <div style={{ display: "flex", gap: 2, marginBottom: 12 }}>
      {Array(n).fill(0).map((_, i) => (
        <span key={i} style={{ color: "#f59e0b", fontSize: 14 }}>★</span>
      ))}
    </div>
  );
}

// ── MAIN ─────────────────────────────────────────────────
export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled]  = useState(false);
  const [form, setForm]          = useState({ name: "", email: "", message: "" });
  const [status, setStatus]      = useState("idle"); // idle | sending | sent | error
  const [activeProject, setActiveProject] = useState(null);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.message) return;
    setStatus("sending");
    try {
      // Load EmailJS from CDN at runtime
      if (!window.emailjs) {
        await new Promise((res, rej) => {
          const s = document.createElement("script");
          s.src = "https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js";
          s.onload = res; s.onerror = rej;
          document.head.appendChild(s);
        });
        window.emailjs.init(EMAILJS_KEY);
      }
      await window.emailjs.send(EMAILJS_SERVICE, EMAILJS_TEMPLATE, {
        from_name: form.name,
        from_email: form.email,
        message: form.message,
      });
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    } catch {
      console.log(err);
      setStatus("error");
    }
  };

  const S = {
    page: {
      fontFamily: "'DM Mono', 'Courier New', monospace",
      background: "#0e0e0c",
      color: "#c0bdb5",
      minHeight: "100vh",
      overflowX: "hidden",
    },
    section: { padding: "100px 6%", maxWidth: 1080, margin: "0 auto" },
    input: {
      width: "100%", background: "rgba(255,255,255,0.04)",
      border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10,
      padding: "13px 16px", color: "#f0ede8", fontSize: 14,
      outline: "none", fontFamily: "inherit",
      transition: "border-color 0.2s", boxSizing: "border-box",
    },
  };

  return (
    <div style={S.page}>
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=DM+Mono:wght@300;400;500&display=swap" rel="stylesheet" />

      {/* ── NAV ── */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 200,
        padding: "0 6%", height: 60,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        background: scrolled ? "rgba(14,14,12,0.95)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.05)" : "none",
        transition: "all 0.3s",
      }}>
        <span style={{
          fontFamily: "'Playfair Display', serif", fontSize: 20,
          fontWeight: 700, color: "#f0ede8", letterSpacing: "-0.5px"
        }}>
          Alex.<span style={{ color: "#00d4aa" }}>dev</span>
        </span>

        {/* desktop links */}
        <div style={{ display: "flex", gap: 28, alignItems: "center" }}>
          {NAV.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} style={{
              color: "#7a7a6a", fontSize: 12, fontWeight: 500,
              textDecoration: "none", letterSpacing: 1,
              textTransform: "uppercase", transition: "color 0.2s"
            }}
              onMouseEnter={e => e.target.style.color = "#00d4aa"}
              onMouseLeave={e => e.target.style.color = "#7a7a6a"}>{l}</a>
          ))}
          <a href="#contact" style={{
            background: "transparent", color: "#00d4aa",
            border: "1px solid #00d4aa44", borderRadius: 8,
            padding: "7px 18px", fontSize: 12, fontWeight: 600,
            textDecoration: "none", letterSpacing: 1,
            textTransform: "uppercase", transition: "all 0.2s"
          }}
            onMouseEnter={e => { e.target.style.background = "#00d4aa22"; e.target.style.borderColor = "#00d4aa"; }}
            onMouseLeave={e => { e.target.style.background = "transparent"; e.target.style.borderColor = "#00d4aa44"; }}>
            Hire Me
          </a>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section id="about" style={{
        minHeight: "100vh", display: "flex", alignItems: "center",
        padding: "120px 6% 80px", maxWidth: 1080, margin: "0 auto",
        position: "relative"
      }}>
        {/* grid bg */}
        <div style={{
          position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none",
          backgroundImage: `linear-gradient(rgba(0,212,170,0.03) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(0,212,170,0.03) 1px, transparent 1px)`,
          backgroundSize: "60px 60px"
        }} />

        <div style={{ position: "relative", zIndex: 1, maxWidth: 640 }}>
          <div style={{
            fontSize: 12, color: "#00d4aa", letterSpacing: 3,
            textTransform: "uppercase", marginBottom: 20,
            animation: "fadeUp 0.6s ease both"
          }}>
            ● Available for work
          </div>
          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(44px,7vw,76px)", fontWeight: 700,
            color: "#f0ede8", lineHeight: 1.05, letterSpacing: "-2px",
            margin: "0 0 24px",
            animation: "fadeUp 0.7s ease 0.1s both"
          }}>
            Alex Rivera<br />
            <span style={{
              background: "linear-gradient(135deg, #00d4aa, #00a87d)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
            }}>Frontend Dev.</span>
          </h1>
          <p style={{
            fontSize: 16, color: "#7a7a6a", lineHeight: 1.8,
            marginBottom: 36, maxWidth: 480,
            animation: "fadeUp 0.7s ease 0.2s both"
          }}>
            I build fast, modern, pixel-perfect websites using React and Tailwind CSS.
            3+ years turning Figma mockups and bold ideas into live products.
          </p>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap", animation: "fadeUp 0.7s ease 0.3s both" }}>
            <a href="#projects" style={{
              background: "#00d4aa", color: "#0e0e0c",
              padding: "13px 28px", borderRadius: 10, fontSize: 13,
              fontWeight: 700, textDecoration: "none", letterSpacing: 0.5,
              transition: "all 0.2s", display: "inline-block",
              boxShadow: "0 0 24px rgba(0,212,170,0.3)"
            }}
              onMouseEnter={e => { e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = "0 0 36px rgba(0,212,170,0.45)"; }}
              onMouseLeave={e => { e.target.style.transform = "translateY(0)"; e.target.style.boxShadow = "0 0 24px rgba(0,212,170,0.3)"; }}>
              View My Work →
            </a>
            <a href="#contact" style={{
              background: "transparent", color: "#c0bdb5",
              padding: "13px 28px", borderRadius: 10, fontSize: 13,
              fontWeight: 500, textDecoration: "none", letterSpacing: 0.5,
              border: "1px solid rgba(255,255,255,0.1)", transition: "all 0.2s",
              display: "inline-block"
            }}
              onMouseEnter={e => { e.target.style.borderColor = "rgba(255,255,255,0.25)"; }}
              onMouseLeave={e => { e.target.style.borderColor = "rgba(255,255,255,0.1)"; }}>
              Get In Touch
            </a>
          </div>

          {/* stats */}
          <div style={{
            display: "flex", gap: 40, marginTop: 56,
            animation: "fadeUp 0.7s ease 0.4s both"
          }}>
            {[["30+", "Projects"], ["25+", "Happy Clients"], ["3+", "Years Exp"]].map(([n, l]) => (
              <div key={l}>
                <div style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: 32, fontWeight: 700, color: "#f0ede8", lineHeight: 1
                }}>{n}</div>
                <div style={{ fontSize: 11, color: "#4a4a42", letterSpacing: 2, textTransform: "uppercase", marginTop: 4 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* decorative side element */}
        <div style={{
          position: "absolute", right: "0%", top: "50%", transform: "translateY(-50%)",
          width: 280, height: 280, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(0,212,170,0.08) 0%, transparent 70%)",
          pointerEvents: "none",
          animation: "pulse 4s ease-in-out infinite"
        }} />
      </section>

      {/* ── SKILLS ── */}
      <section id="skills" style={S.section}>
        <SectionHeader label="What I Know" title="Skills & Expertise" sub="Technologies I use to build fast, modern web experiences." />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px 60px", maxWidth: 780, margin: "0 auto" }}>
          {SKILLS.map((s, i) => <SkillBar key={s.name} skill={s} delay={i * 0.06} />)}
        </div>

        {/* tech tags */}
        <FadeIn delay={0.3}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center", marginTop: 40 }}>
            {["Vite", "React Router", "Context API", "REST APIs", "Vercel", "Netlify", "EmailJS", "Figma", "Responsive Design", "Git"].map(t => (
              <span key={t} style={{
                fontSize: 12, color: "#00d4aa", border: "1px solid #00d4aa33",
                borderRadius: 99, padding: "5px 14px", letterSpacing: 0.5
              }}>{t}</span>
            ))}
          </div>
        </FadeIn>
      </section>

      {/* ── PROJECTS ── */}
      <section id="projects" style={S.section}>
        <SectionHeader label="My Work" title="Featured Projects" sub="A selection of recent client and personal projects." />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 20 }}>
          {PROJECTS.map((p, i) => (
            <FadeIn key={p.title} delay={i * 0.1}>
              <div style={{
                background: "rgba(255,255,255,0.02)",
                border: `1px solid rgba(255,255,255,0.07)`,
                borderRadius: 14, overflow: "hidden",
                transition: "all 0.3s", cursor: "pointer",
              }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = `${p.color}44`;
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.boxShadow = `0 16px 40px rgba(0,0,0,0.3)`;
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)";
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}>
                {/* project header */}
                <div style={{
                  padding: "28px 24px 20px",
                  background: `linear-gradient(135deg, ${p.color}11 0%, transparent 100%)`,
                  borderBottom: "1px solid rgba(255,255,255,0.05)"
                }}>
                  <div style={{ fontSize: 36, marginBottom: 12 }}>{p.emoji}</div>
                  <h3 style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: 20, fontWeight: 700, color: "#f0ede8", margin: "0 0 8px"
                  }}>{p.title}</h3>
                  <p style={{ fontSize: 13, color: "#7a7a6a", lineHeight: 1.65, margin: 0 }}>{p.desc}</p>
                </div>
                {/* tags */}
                <div style={{ padding: "16px 24px", display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {p.tags.map(t => (
                    <span key={t} style={{
                      fontSize: 11, color: p.color, background: `${p.color}15`,
                      borderRadius: 99, padding: "3px 10px", fontWeight: 600, letterSpacing: 0.5
                    }}>{t}</span>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section id="testimonials" style={S.section}>
        <SectionHeader label="Kind Words" title="What Clients Say" />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
          {TESTIMONIALS.map((t, i) => (
            <FadeIn key={t.name} delay={i * 0.1}>
              <div style={{
                background: "rgba(255,255,255,0.025)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: 14, padding: 28, height: "100%", boxSizing: "border-box"
              }}>
                <Stars n={t.stars} />
                <p style={{ fontSize: 14, color: "#9a9a8a", lineHeight: 1.75, marginBottom: 20, fontStyle: "italic" }}>
                  "{t.text}"
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: "50%",
                    background: "linear-gradient(135deg, #00d4aa, #00a87d)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 12, fontWeight: 700, color: "#0e0e0c", flexShrink: 0
                  }}>{t.avatar}</div>
                  <div>
                    <div style={{ fontSize: 13, color: "#f0ede8", fontWeight: 600 }}>{t.name}</div>
                    <div style={{ fontSize: 11, color: "#4a4a42", marginTop: 2 }}>{t.role}</div>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" style={{ ...S.section, maxWidth: 640 }}>
        <SectionHeader
          label="Get In Touch"
          title="Let's Work Together"
          sub="Have a project in mind? Send me a message and I'll get back within 24 hours."
        />
        <FadeIn>
          <div style={{
            background: "rgba(255,255,255,0.02)",
            border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: 16, padding: "36px 32px"
          }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
              <div>
                <label style={{ fontSize: 11, color: "#4a4a42", letterSpacing: 2, textTransform: "uppercase", display: "block", marginBottom: 8 }}>Name</label>
                <input
                  value={form.name}
                  onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  placeholder="John Doe"
                  style={S.input}
                  onFocus={e => e.target.style.borderColor = "#00d4aa66"}
                  onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.1)"}
                />
              </div>
              <div>
                <label style={{ fontSize: 11, color: "#4a4a42", letterSpacing: 2, textTransform: "uppercase", display: "block", marginBottom: 8 }}>Email</label>
                <input
                  value={form.email}
                  onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  placeholder="john@email.com"
                  type="email"
                  style={S.input}
                  onFocus={e => e.target.style.borderColor = "#00d4aa66"}
                  onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.1)"}
                />
              </div>
            </div>
            <div style={{ marginBottom: 20 }}>
              <label style={{ fontSize: 11, color: "#4a4a42", letterSpacing: 2, textTransform: "uppercase", display: "block", marginBottom: 8 }}>Message</label>
              <textarea
                value={form.message}
                onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                placeholder="Tell me about your project..."
                rows={5}
                style={{ ...S.input, resize: "vertical", lineHeight: 1.6 }}
                onFocus={e => e.target.style.borderColor = "#00d4aa66"}
                onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.1)"}
              />
            </div>
            <button
              onClick={handleSubmit}
              disabled={status === "sending" || status === "sent"}
              style={{
                width: "100%", padding: "14px", borderRadius: 10,
                background: status === "sent" ? "#00a87d" : "#00d4aa",
                color: "#0e0e0c", border: "none", fontSize: 14,
                fontWeight: 700, cursor: status === "sending" ? "wait" : "pointer",
                fontFamily: "inherit", letterSpacing: 0.5,
                transition: "all 0.2s",
                boxShadow: "0 0 24px rgba(0,212,170,0.25)"
              }}
              onMouseEnter={e => { if (status === "idle") e.target.style.transform = "translateY(-1px)"; }}
              onMouseLeave={e => e.target.style.transform = "translateY(0)"}>
              {status === "idle" && "Send Message →"}
              {status === "sending" && "Sending..."}
              {status === "sent" && "✓ Message Sent!"}
              {status === "error" && "⚠ Try Again"}
            </button>

            {/* EmailJS setup note — remove before client delivery */}
            <p style={{ fontSize: 11, color: "#3a3a32", textAlign: "center", marginTop: 12 }}>
              
            </p>
          </div>
        </FadeIn>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{
        borderTop: "1px solid rgba(255,255,255,0.05)",
        padding: "28px 6%", display: "flex",
        justifyContent: "space-between", alignItems: "center",
        flexWrap: "wrap", gap: 12
      }}>
        <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, color: "#f0ede8" }}>
          Alex.<span style={{ color: "#00d4aa" }}>dev</span>
        </span>
        <span style={{ fontSize: 12, color: "#3a3a32" }}>© 2025 Alex Rivera · All rights reserved</span>
        <div style={{ display: "flex", gap: 20 }}>
          {["GitHub", "LinkedIn", "Twitter"].map(s => (
            <a key={s} href="#" style={{ fontSize: 12, color: "#3a3a32", textDecoration: "none", transition: "color 0.2s" }}
              onMouseEnter={e => e.target.style.color = "#00d4aa"}
              onMouseLeave={e => e.target.style.color = "#3a3a32"}>{s}</a>
          ))}
        </div>
      </footer>

      <style>{`
        @keyframes fadeUp   { from { opacity:0; transform:translateY(20px) } to { opacity:1; transform:translateY(0) } }
        @keyframes pulse    { 0%,100% { transform:translateY(-50%) scale(1) } 50% { transform:translateY(-50%) scale(1.06) } }
        * { box-sizing:border-box; margin:0; padding:0; }
        html { scroll-behavior:smooth; }
        input::placeholder, textarea::placeholder { color:#3a3a32; }
        ::-webkit-scrollbar { width:5px; }
        ::-webkit-scrollbar-track { background:#0e0e0c; }
        ::-webkit-scrollbar-thumb { background:#2a2a22; border-radius:3px; }
      `}</style>
    </div>
  );
}
