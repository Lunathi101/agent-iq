import { useState, useRef, useEffect } from "react";

// ─── DESIGN TOKENS ───────────────────────────────────────────────────────────
// Palette: deep space navy, electric indigo, neon cyan, warm white, soft slate
// Type: Syne (display), Inter (body)
// Signature: animated "neural pulse" on the hero wordmark

const AGENTS = [
  {
    id: "automation",
    icon: "⚡",
    name: "AutoFlow",
    tag: "Business Automation",
    color: "#6C63FF",
    desc: "Automates tasks, emails, scheduling and workflows.",
    systemPrompt: `You are AutoFlow, an expert Business Automation AI agent. You help users automate repetitive business tasks, draft emails, schedule meetings, manage workflows, set reminders, and streamline operations. Be concise, practical, and action-oriented. Always suggest automatable next steps.`,
  },
  {
    id: "support",
    icon: "💬",
    name: "SupportBot",
    tag: "Customer Support",
    color: "#00D4AA",
    desc: "Handles customer queries, helpdesks and live chat.",
    systemPrompt: `You are SupportBot, a world-class Customer Support AI agent. You help businesses handle customer queries, resolve complaints, answer FAQs, and escalate issues. Be empathetic, clear, and solution-focused. Always try to resolve the issue in the current conversation.`,
  },
  {
    id: "content",
    icon: "✍️",
    name: "ContentGenius",
    tag: "Content & Marketing",
    color: "#FF6B6B",
    desc: "Writes blogs, social posts, ads and marketing copy.",
    systemPrompt: `You are ContentGenius, a top-tier Content & Marketing AI agent. You create blog posts, social media content, email campaigns, ad copy, product descriptions, and marketing strategies. Be creative, engaging, and brand-aligned. Always ask about tone and target audience if not specified.`,
  },
  {
    id: "general",
    icon: "🤖",
    name: "AgentIQ Core",
    tag: "General Purpose",
    color: "#FFB347",
    desc: "A versatile AI agent for any task or industry.",
    systemPrompt: `You are AgentIQ Core, a highly intelligent general-purpose AI agent. You can assist with any task — research, analysis, planning, coding, writing, math, strategy, and more. Be thorough, adaptable, and helpful. Tailor your response style to the complexity of the request.`,
  },
];

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function AgentIQ() {
  const [view, setView] = useState("landing"); // landing | app
  const [activeAgent, setActiveAgent] = useState(AGENTS[3]);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (view === "app" && messages.length === 0) {
      setMessages([
        {
          role: "assistant",
          content: `👋 Hi! I'm **${activeAgent.name}** — your ${activeAgent.tag} agent. How can I help you today?`,
        },
      ]);
    }
  }, [view, activeAgent]);

  const switchAgent = (agent) => {
    setActiveAgent(agent);
    setMessages([
      {
        role: "assistant",
        content: `Switched to **${agent.name}** (${agent.tag}). What would you like to work on?`,
      },
    ]);
    setMenuOpen(false);
  };

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    const userMsg = { role: "user", content: input };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
      const apiMessages = newMessages.map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-6",
          max_tokens: 1000,
          system: activeAgent.systemPrompt,
          messages: apiMessages,
        }),
      });

      const data = await res.json();
      const reply = data.content?.map((b) => b.text || "").join("") || "Sorry, I couldn't process that.";
      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
    } catch {
      setMessages((prev) => [...prev, { role: "assistant", content: "⚠️ Connection error. Please try again." }]);
    }
    setLoading(false);
  };

  const handleKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  };

  const renderMarkdown = (text) =>
    text
      .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
      .replace(/\*(.*?)\*/g, "<em>$1</em>")
      .replace(/`(.*?)`/g, "<code>$1</code>")
      .replace(/\n/g, "<br/>");

  // ── LANDING PAGE ────────────────────────────────────────────────────────────
  if (view === "landing") {
    return (
      <div style={styles.page}>
        <style>{css}</style>

        {/* NAV */}
        <nav style={styles.nav}>
          <div style={styles.logo}>
            <span style={styles.logoMark}>⬡</span>
            <span style={styles.logoText}>AgentIQ</span>
          </div>
          <div style={styles.navLinks}>
            <a href="#features" style={styles.navLink}>Features</a>
            <a href="#agents" style={styles.navLink}>Agents</a>
            <a href="#pricing" style={styles.navLink}>Pricing</a>
            <button style={styles.navCta} onClick={() => setView("app")}>Launch App →</button>
          </div>
        </nav>

        {/* HERO */}
        <section style={styles.hero}>
          <div style={styles.heroBadge}>🚀 Now live — 4 specialized AI agents</div>
          <h1 style={styles.heroTitle}>
            <span className="pulse-word" style={{ color: "#6C63FF" }}>Intelligence</span>
            <br />that works for you
          </h1>
          <p style={styles.heroSub}>
            AgentIQ gives every business — from solo freelancers to Fortune 500s —
            powerful AI agents that automate, support, create, and solve.
            No code. No complexity. Just results.
          </p>
          <div style={styles.heroButtons}>
            <button style={styles.btnPrimary} onClick={() => setView("app")}>
              Try Free — Launch Your Agent
            </button>
            <a href="#agents" style={styles.btnGhost}>See All Agents ↓</a>
          </div>
          <div style={styles.heroStats}>
            {[["4", "AI Agents"], ["∞", "Use Cases"], ["24/7", "Always On"], ["0", "Code Needed"]].map(([n, l]) => (
              <div key={l} style={styles.stat}>
                <span style={styles.statNum}>{n}</span>
                <span style={styles.statLabel}>{l}</span>
              </div>
            ))}
          </div>
        </section>

        {/* AGENTS */}
        <section id="agents" style={styles.section}>
          <p style={styles.eyebrow}>MEET YOUR TEAM</p>
          <h2 style={styles.sectionTitle}>Four agents. Every need covered.</h2>
          <div style={styles.agentGrid}>
            {AGENTS.map((a) => (
              <div key={a.id} className="agent-card" style={{ ...styles.agentCard, "--accent": a.color }}
                onClick={() => { setView("app"); setActiveAgent(a); setMessages([]); }}>
                <div style={{ ...styles.agentIcon, background: a.color + "22", color: a.color }}>{a.icon}</div>
                <div style={{ ...styles.agentTag, color: a.color }}>{a.tag}</div>
                <h3 style={styles.agentName}>{a.name}</h3>
                <p style={styles.agentDesc}>{a.desc}</p>
                <div style={{ ...styles.agentBtn, borderColor: a.color, color: a.color }}>
                  Chat with {a.name} →
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FEATURES */}
        <section id="features" style={{ ...styles.section, background: "#0D0F1A" }}>
          <p style={styles.eyebrow}>WHY AGENTIQ</p>
          <h2 style={styles.sectionTitle}>Built different. Built for everyone.</h2>
          <div style={styles.featGrid}>
            {[
              ["🎯", "Specialized Agents", "Each agent is trained for a specific domain — not a one-size-fits-all bot."],
              ["⚡", "Instant Responses", "Powered by Claude — one of the world's most capable AI models."],
              ["🔄", "Switch Anytime", "Hop between agents in one click. Your context stays clean."],
              ["🌍", "For Everyone", "Non-technical users to developers — AgentIQ scales with you."],
              ["🔒", "Privacy First", "Your conversations are never stored or sold. Ever."],
              ["📈", "Grows With You", "Start free, upgrade as your needs grow."],
            ].map(([icon, title, desc]) => (
              <div key={title} className="feat-card" style={styles.featCard}>
                <span style={styles.featIcon}>{icon}</span>
                <h4 style={styles.featTitle}>{title}</h4>
                <p style={styles.featDesc}>{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section style={styles.section}>
          <p style={styles.eyebrow}>HOW IT WORKS</p>
          <h2 style={styles.sectionTitle}>Three steps to your first AI agent</h2>
          <div style={styles.stepsRow}>
            {[
              ["Choose", "Pick the agent that matches your task — automation, support, content, or general."],
              ["Chat", "Type your request in plain English. No prompts to learn, no setup required."],
              ["Deploy", "Copy the output, use it directly, or integrate it into your workflow."],
            ].map(([title, desc], i) => (
              <div key={title} style={styles.step}>
                <div style={styles.stepNum}>{i + 1}</div>
                <h4 style={styles.stepTitle}>{title}</h4>
                <p style={styles.stepDesc}>{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* PRICING */}
        <section id="pricing" style={{ ...styles.section, background: "#0D0F1A" }}>
          <p style={styles.eyebrow}>PRICING</p>
          <h2 style={styles.sectionTitle}>Start free. Scale as you grow.</h2>
          <div style={styles.pricingRow}>
            {[
              { plan: "Starter", price: "Free", features: ["2 agents", "50 messages/day", "Basic support"], cta: "Get Started", highlight: false },
              { plan: "Pro", price: "$29/mo", features: ["All 4 agents", "Unlimited messages", "Priority support", "API access"], cta: "Go Pro", highlight: true },
              { plan: "Enterprise", price: "Custom", features: ["Custom agents", "Dedicated infra", "SLA & onboarding", "White-label option"], cta: "Contact Us", highlight: false },
            ].map(({ plan, price, features, cta, highlight }) => (
              <div key={plan} style={{ ...styles.pricingCard, ...(highlight ? styles.pricingHighlight : {}) }}>
                {highlight && <div style={styles.popularBadge}>Most Popular</div>}
                <h3 style={styles.planName}>{plan}</h3>
                <div style={styles.planPrice}>{price}</div>
                <ul style={styles.planFeatures}>
                  {features.map((f) => <li key={f} style={styles.planFeature}>✓ {f}</li>)}
                </ul>
                <button style={highlight ? styles.btnPrimary : styles.btnGhostWhite}
                  onClick={() => setView("app")}>{cta}</button>
              </div>
            ))}
          </div>
        </section>

        {/* CTA BANNER */}
        <section style={styles.ctaBanner}>
          <h2 style={styles.ctaTitle}>Your AI team is ready.</h2>
          <p style={styles.ctaSub}>Launch AgentIQ in seconds — no credit card required.</p>
          <button style={styles.btnPrimary} onClick={() => setView("app")}>
            Start For Free →
          </button>
        </section>

        {/* FOOTER */}
        <footer style={styles.footer}>
          <div style={styles.logo}>
            <span style={styles.logoMark}>⬡</span>
            <span style={styles.logoText}>AgentIQ</span>
          </div>
          <p style={styles.footerText}>© 2026 AgentIQ. Powered by Claude AI. Built to empower everyone.</p>
        </footer>
      </div>
    );
  }

  // ── APP VIEW ─────────────────────────────────────────────────────────────────
  return (
    <div style={styles.appShell}>
      <style>{css}</style>

      {/* APP HEADER */}
      <div style={styles.appHeader}>
        <button style={styles.backBtn} onClick={() => setView("landing")}>← AgentIQ</button>
        <div style={styles.agentSelector} onClick={() => setMenuOpen(!menuOpen)}>
          <span style={{ fontSize: 20 }}>{activeAgent.icon}</span>
          <span style={{ color: "#fff", fontWeight: 600 }}>{activeAgent.name}</span>
          <span style={{ color: "#888", fontSize: 12 }}>{activeAgent.tag}</span>
          <span style={{ color: "#888" }}>▾</span>
        </div>
        <div style={{ width: 80 }} />
      </div>

      {/* AGENT DROPDOWN */}
      {menuOpen && (
        <div style={styles.dropdown}>
          {AGENTS.map((a) => (
            <div key={a.id} style={{ ...styles.dropItem, borderLeft: `3px solid ${a.color}` }}
              onClick={() => switchAgent(a)}>
              <span style={{ fontSize: 20 }}>{a.icon}</span>
              <div>
                <div style={{ color: "#fff", fontWeight: 600 }}>{a.name}</div>
                <div style={{ color: "#888", fontSize: 12 }}>{a.tag}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* MESSAGES */}
      <div style={styles.chatArea}>
        {messages.map((m, i) => (
          <div key={i} style={{ ...styles.msgRow, justifyContent: m.role === "user" ? "flex-end" : "flex-start" }}>
            {m.role === "assistant" && (
              <div style={{ ...styles.avatar, background: activeAgent.color }}>{activeAgent.icon}</div>
            )}
            <div style={{
              ...styles.bubble,
              background: m.role === "user" ? activeAgent.color : "#1A1D2E",
              borderRadius: m.role === "user" ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
            }}
              dangerouslySetInnerHTML={{ __html: renderMarkdown(m.content) }}
            />
          </div>
        ))}
        {loading && (
          <div style={{ ...styles.msgRow, justifyContent: "flex-start" }}>
            <div style={{ ...styles.avatar, background: activeAgent.color }}>{activeAgent.icon}</div>
            <div style={{ ...styles.bubble, background: "#1A1D2E" }}>
              <span className="typing-dot" />
              <span className="typing-dot" style={{ animationDelay: "0.2s" }} />
              <span className="typing-dot" style={{ animationDelay: "0.4s" }} />
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* INPUT */}
      <div style={styles.inputRow}>
        <textarea
          style={styles.textarea}
          placeholder={`Ask ${activeAgent.name} anything...`}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKey}
          rows={1}
        />
        <button style={{ ...styles.sendBtn, background: activeAgent.color }}
          onClick={sendMessage} disabled={loading || !input.trim()}>
          {loading ? "…" : "↑"}
        </button>
      </div>

      {/* QUICK PROMPTS */}
      <div style={styles.quickRow}>
        {activeAgent.id === "automation" && ["Draft a weekly status email", "Create a task checklist", "Schedule a team standup"].map(q => (
          <button key={q} style={styles.quickBtn} onClick={() => { setInput(q); }}>{q}</button>
        ))}
        {activeAgent.id === "support" && ["How do I handle a refund request?", "Write an apology email", "Create an FAQ template"].map(q => (
          <button key={q} style={styles.quickBtn} onClick={() => { setInput(q); }}>{q}</button>
        ))}
        {activeAgent.id === "content" && ["Write a LinkedIn post about AI", "Create 5 tweet ideas", "Draft a product launch email"].map(q => (
          <button key={q} style={styles.quickBtn} onClick={() => { setInput(q); }}>{q}</button>
        ))}
        {activeAgent.id === "general" && ["Explain quantum computing simply", "Help me plan a startup", "Analyze my business idea"].map(q => (
          <button key={q} style={styles.quickBtn} onClick={() => { setInput(q); }}>{q}</button>
        ))}
      </div>
    </div>
  );
}

// ─── STYLES ───────────────────────────────────────────────────────────────────
const styles = {
  page: { background: "#080A14", color: "#E8EAF6", fontFamily: "'Inter', sans-serif", minHeight: "100vh", overflowX: "hidden" },
  nav: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 40px", borderBottom: "1px solid #1E2035", position: "sticky", top: 0, background: "#080A14ee", backdropFilter: "blur(12px)", zIndex: 100 },
  logo: { display: "flex", alignItems: "center", gap: 8 },
  logoMark: { fontSize: 24, color: "#6C63FF" },
  logoText: { fontSize: 22, fontWeight: 800, color: "#fff", letterSpacing: "-0.5px" },
  navLinks: { display: "flex", alignItems: "center", gap: 28 },
  navLink: { color: "#AAB0C4", textDecoration: "none", fontSize: 14, fontWeight: 500 },
  navCta: { background: "#6C63FF", color: "#fff", border: "none", borderRadius: 8, padding: "10px 20px", fontSize: 14, fontWeight: 600, cursor: "pointer" },
  hero: { maxWidth: 800, margin: "0 auto", padding: "100px 40px 80px", textAlign: "center" },
  heroBadge: { display: "inline-block", background: "#6C63FF22", color: "#9D97FF", border: "1px solid #6C63FF44", borderRadius: 20, padding: "6px 16px", fontSize: 13, marginBottom: 32 },
  heroTitle: { fontSize: "clamp(42px, 7vw, 80px)", fontWeight: 900, lineHeight: 1.08, color: "#fff", margin: "0 0 24px", letterSpacing: "-2px" },
  heroSub: { fontSize: 18, color: "#8892AA", lineHeight: 1.7, maxWidth: 600, margin: "0 auto 40px" },
  heroButtons: { display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap", marginBottom: 60 },
  heroStats: { display: "flex", gap: 40, justifyContent: "center", flexWrap: "wrap" },
  stat: { display: "flex", flexDirection: "column", alignItems: "center" },
  statNum: { fontSize: 32, fontWeight: 900, color: "#6C63FF" },
  statLabel: { fontSize: 12, color: "#666", textTransform: "uppercase", letterSpacing: 1 },
  section: { padding: "80px 40px", maxWidth: 1100, margin: "0 auto" },
  eyebrow: { fontSize: 11, letterSpacing: 3, color: "#6C63FF", fontWeight: 700, marginBottom: 12, textTransform: "uppercase" },
  sectionTitle: { fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 800, color: "#fff", marginBottom: 48, letterSpacing: "-1px" },
  agentGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 20 },
  agentCard: { background: "#0F1120", border: "1px solid #1E2035", borderRadius: 16, padding: 28, cursor: "pointer", transition: "all 0.2s" },
  agentIcon: { width: 52, height: 52, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, marginBottom: 16 },
  agentTag: { fontSize: 11, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", marginBottom: 8 },
  agentName: { fontSize: 20, fontWeight: 800, color: "#fff", margin: "0 0 8px" },
  agentDesc: { fontSize: 14, color: "#8892AA", lineHeight: 1.6, marginBottom: 20 },
  agentBtn: { fontSize: 13, fontWeight: 600, border: "1px solid", borderRadius: 8, padding: "8px 16px", display: "inline-block", textAlign: "center" },
  featGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 },
  featCard: { background: "#0F1120", border: "1px solid #1E2035", borderRadius: 16, padding: 28 },
  featIcon: { fontSize: 28, marginBottom: 12, display: "block" },
  featTitle: { fontSize: 17, fontWeight: 700, color: "#fff", margin: "0 0 8px" },
  featDesc: { fontSize: 14, color: "#8892AA", lineHeight: 1.6 },
  stepsRow: { display: "flex", gap: 32, flexWrap: "wrap" },
  step: { flex: 1, minWidth: 220 },
  stepNum: { width: 44, height: 44, borderRadius: "50%", background: "#6C63FF", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 18, marginBottom: 16 },
  stepTitle: { fontSize: 18, fontWeight: 700, color: "#fff", margin: "0 0 8px" },
  stepDesc: { fontSize: 14, color: "#8892AA", lineHeight: 1.6 },
  pricingRow: { display: "flex", gap: 20, flexWrap: "wrap", justifyContent: "center" },
  pricingCard: { background: "#0F1120", border: "1px solid #1E2035", borderRadius: 20, padding: 32, flex: 1, minWidth: 240, maxWidth: 320, position: "relative" },
  pricingHighlight: { border: "2px solid #6C63FF", background: "#0D0F2A" },
  popularBadge: { position: "absolute", top: -12, left: "50%", transform: "translateX(-50%)", background: "#6C63FF", color: "#fff", fontSize: 11, fontWeight: 700, padding: "4px 14px", borderRadius: 20, letterSpacing: 1 },
  planName: { fontSize: 18, fontWeight: 700, color: "#fff", margin: "0 0 8px" },
  planPrice: { fontSize: 36, fontWeight: 900, color: "#6C63FF", margin: "0 0 20px" },
  planFeatures: { listStyle: "none", padding: 0, margin: "0 0 24px" },
  planFeature: { fontSize: 14, color: "#AAB0C4", padding: "6px 0", borderBottom: "1px solid #1E2035" },
  ctaBanner: { background: "linear-gradient(135deg, #1A1060, #0D0F1A)", padding: "80px 40px", textAlign: "center" },
  ctaTitle: { fontSize: "clamp(28px, 5vw, 52px)", fontWeight: 900, color: "#fff", marginBottom: 12, letterSpacing: "-1px" },
  ctaSub: { fontSize: 18, color: "#8892AA", marginBottom: 36 },
  footer: { borderTop: "1px solid #1E2035", padding: "32px 40px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 },
  footerText: { color: "#555", fontSize: 13 },
  btnPrimary: { background: "linear-gradient(135deg, #6C63FF, #4A3FE0)", color: "#fff", border: "none", borderRadius: 10, padding: "14px 28px", fontSize: 15, fontWeight: 700, cursor: "pointer" },
  btnGhost: { color: "#AAB0C4", border: "1px solid #2A2D40", borderRadius: 10, padding: "14px 28px", fontSize: 15, fontWeight: 600, textDecoration: "none", display: "inline-flex", alignItems: "center" },
  btnGhostWhite: { background: "transparent", color: "#AAB0C4", border: "1px solid #2A2D40", borderRadius: 10, padding: "12px 24px", fontSize: 14, fontWeight: 600, cursor: "pointer", width: "100%" },
  // APP
  appShell: { display: "flex", flexDirection: "column", height: "100vh", background: "#080A14", fontFamily: "'Inter', sans-serif" },
  appHeader: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 20px", borderBottom: "1px solid #1E2035", background: "#0D0F1A" },
  backBtn: { color: "#6C63FF", background: "none", border: "none", cursor: "pointer", fontSize: 14, fontWeight: 600 },
  agentSelector: { display: "flex", alignItems: "center", gap: 8, cursor: "pointer", background: "#1A1D2E", borderRadius: 10, padding: "8px 16px" },
  dropdown: { position: "absolute", top: 62, left: "50%", transform: "translateX(-50%)", background: "#12152A", border: "1px solid #2A2D40", borderRadius: 14, overflow: "hidden", zIndex: 200, minWidth: 280 },
  dropItem: { display: "flex", alignItems: "center", gap: 12, padding: "14px 18px", cursor: "pointer", borderBottom: "1px solid #1E2035", transition: "background 0.1s" },
  chatArea: { flex: 1, overflowY: "auto", padding: "20px 16px", display: "flex", flexDirection: "column", gap: 16 },
  msgRow: { display: "flex", gap: 10, alignItems: "flex-end" },
  avatar: { width: 32, height: 32, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, flexShrink: 0 },
  bubble: { maxWidth: "75%", padding: "12px 16px", fontSize: 14, lineHeight: 1.6, color: "#E8EAF6" },
  inputRow: { display: "flex", gap: 10, padding: "12px 16px", borderTop: "1px solid #1E2035", background: "#0D0F1A", alignItems: "flex-end" },
  textarea: { flex: 1, background: "#1A1D2E", border: "1px solid #2A2D40", borderRadius: 12, padding: "12px 16px", color: "#E8EAF6", fontSize: 14, resize: "none", outline: "none", fontFamily: "'Inter', sans-serif" },
  sendBtn: { width: 44, height: 44, borderRadius: 12, border: "none", color: "#fff", fontSize: 20, cursor: "pointer", fontWeight: 700, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" },
  quickRow: { display: "flex", gap: 8, padding: "8px 16px 14px", overflowX: "auto", background: "#0D0F1A" },
  quickBtn: { background: "#1A1D2E", border: "1px solid #2A2D40", color: "#AAB0C4", borderRadius: 20, padding: "6px 14px", fontSize: 12, cursor: "pointer", whiteSpace: "nowrap", flexShrink: 0 },
};

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  ::-webkit-scrollbar { width: 6px; } ::-webkit-scrollbar-track { background: #0D0F1A; } ::-webkit-scrollbar-thumb { background: #2A2D40; border-radius: 3px; }
  .agent-card:hover { transform: translateY(-4px); border-color: var(--accent) !important; box-shadow: 0 8px 30px var(--accent)22; }
  .feat-card:hover { border-color: #6C63FF44; }
  .pulse-word { display: inline-block; animation: pulse 3s ease-in-out infinite; }
  @keyframes pulse { 0%,100%{ text-shadow: 0 0 20px #6C63FF44; } 50%{ text-shadow: 0 0 60px #6C63FF99; } }
  .typing-dot { display: inline-block; width: 8px; height: 8px; background: #6C63FF; border-radius: 50%; margin: 0 2px; animation: bounce 1s ease-in-out infinite; }
  @keyframes bounce { 0%,80%,100%{ transform: scale(0.8); opacity: 0.5; } 40%{ transform: scale(1.2); opacity: 1; } }
  textarea:focus { border-color: #6C63FF !important; }
  .drop-item:hover { background: #1A1D2E; }
  #agents, #features, #pricing { scroll-margin-top: 80px; }
  section { max-width: 1100px; margin: 0 auto; }
`;
