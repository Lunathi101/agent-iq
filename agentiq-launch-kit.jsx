import { useState } from "react";

const sections = [
  {
    id: "producthunt",
    icon: "🚀",
    label: "Product Hunt",
    color: "#FF6154",
    content: {
      type: "blocks",
      blocks: [
        {
          title: "Tagline",
          text: `AgentIQ — 4 AI agents for automation, support, content & more`
        },
        {
          title: "Description",
          text: `AgentIQ is the AI agent platform built for everyone — from solo freelancers to growing businesses.\n\nInstead of one generic chatbot, AgentIQ gives you 4 specialized agents:\n⚡ AutoFlow — automates tasks, emails & workflows\n💬 SupportBot — handles customer queries & helpdesks\n✍️ ContentGenius — writes blogs, social posts & ad copy\n🤖 AgentIQ Core — your general-purpose AI powerhouse\n\nNo code. No complexity. Just powerful AI that works for you 24/7.\n\n→ Try it free at agentiq.ai`
        },
        {
          title: "First Comment (Post this right after launch)",
          text: `Hey Product Hunt! 👋 I built AgentIQ because I was tired of one-size-fits-all AI tools that don't understand your specific needs.\n\nThe idea: give every person and business a team of specialized AI agents — not just a chatbot.\n\nWould love your feedback! What agent would YOU use most? Drop a comment below 👇`
        },
        {
          title: "Topics to tag",
          text: `Artificial Intelligence · Productivity · SaaS · No-Code · Startups · Marketing`
        }
      ]
    }
  },
  {
    id: "twitter",
    icon: "𝕏",
    label: "X (Twitter)",
    color: "#1DA1F2",
    content: {
      type: "blocks",
      blocks: [
        {
          title: "Launch Tweet (Thread — Tweet 1)",
          text: `🚨 I just launched AgentIQ — a platform with 4 specialized AI agents.\n\nNo more generic chatbots. Your business gets:\n⚡ Automation agent\n💬 Support agent\n✍️ Content agent\n🤖 General AI agent\n\nFree to try. No code needed.\n\n🧵 Here's what each agent can do 👇`
        },
        {
          title: "Tweet 2",
          text: `⚡ AutoFlow (Business Automation)\n\nType: "Draft a weekly status email for my team"\n\nIt writes it instantly. Professionally. Every time.\n\nAlso handles: task checklists, workflow plans, meeting schedules.\n\nagentiq.ai → try it free`
        },
        {
          title: "Tweet 3",
          text: `✍️ ContentGenius (Content & Marketing)\n\nNeed a LinkedIn post? Blog intro? 5 tweet ideas? Ad copy?\n\nJust tell ContentGenius what you need and your audience.\n\nYour marketing team just got an AI upgrade. 🔥`
        },
        {
          title: "Tweet 4",
          text: `💬 SupportBot (Customer Support)\n\nHandle refund requests, complaints, FAQs — all with empathy and speed.\n\nYour customers deserve great support. AgentIQ makes it effortless.`
        },
        {
          title: "Tweet 5 (CTA)",
          text: `Try AgentIQ free → agentiq.ai\n\nRT if you know someone who needs this 🙏\n\n#AI #AITools #Startup #ProductHunt #NoCode #Productivity`
        },
        {
          title: "Daily Engagement Tweets (rotate these)",
          text: `1. "Name one task you wish AI could handle for you 👇"\n\n2. "Hot take: Most businesses don't need a custom AI model. They need the RIGHT AI agent. What's yours?"\n\n3. "We just added [feature] to AgentIQ. What should we build next?"\n\n4. "Free AI tools vs paid AI tools — what's your experience? 🤔"`
        }
      ]
    }
  },
  {
    id: "linkedin",
    icon: "in",
    label: "LinkedIn",
    color: "#0A66C2",
    content: {
      type: "blocks",
      blocks: [
        {
          title: "Launch Post",
          text: `I just launched something I've been building — AgentIQ.\n\nHere's the problem I kept seeing:\nBusinesses waste hours on repetitive tasks, customer emails, and content creation — things AI should handle.\n\nBut generic AI tools aren't built for specific workflows.\n\nSo I built AgentIQ — a platform with 4 specialized AI agents:\n\n⚡ AutoFlow — business automation\n💬 SupportBot — customer support\n✍️ ContentGenius — content & marketing\n🤖 AgentIQ Core — general purpose\n\nEach agent is trained for its domain. You get professional output without prompting expertise.\n\nIt's free to try. No credit card. No code.\n\n👉 agentiq.ai\n\nWould love feedback from founders, marketers, and ops teams. What would you use it for?`
        },
        {
          title: "Follow-up Post (1 week later)",
          text: `1 week since launching AgentIQ. Here's what I've learned:\n\n✅ Small business owners love AutoFlow for email drafting\n✅ Marketers are obsessed with ContentGenius\n✅ Support teams want SupportBot integrated into their helpdesk\n\nBuilding in public is scary — but the feedback is priceless.\n\nIf you haven't tried it yet → agentiq.ai (free)\n\nWhat AI tool would make YOUR week 10x easier?`
        },
        {
          title: "Hashtags to always include",
          text: `#ArtificialIntelligence #AITools #StartupLife #ProductLaunch #Productivity #SaaS #BuildingInPublic #AIAgents`
        }
      ]
    }
  },
  {
    id: "tiktok",
    icon: "🎵",
    label: "TikTok",
    color: "#FF0050",
    content: {
      type: "blocks",
      blocks: [
        {
          title: "Video 1 Script — Hook (0–3 sec)",
          text: `"POV: You just replaced 4 hours of work with 4 AI agents 🤯"`
        },
        {
          title: "Video 1 Script — Body (3–30 sec)",
          text: `[Show screen recording of AgentIQ]\n\n"This is AgentIQ — free AI agents for your business.\n\nWatch this — I'm going to ask it to write a customer apology email... [type, show result in 3 seconds]\n\nNow a LinkedIn post... [type, show result]\n\nNow automate my morning task list... [type, show result]\n\nFour agents. One platform. Free.\n\nLink in bio 👇"`
        },
        {
          title: "Video 2 Script — 'Day in my life with AI'",
          text: `"Day in my life running a business with AI agents 🤖\n\n7am: AutoFlow drafts my morning emails ⚡\n10am: ContentGenius writes my LinkedIn post ✍️\n1pm: SupportBot handles 3 customer queries 💬\n4pm: AgentIQ Core helps me plan next week 🧠\n\nTotal time I spent? 20 minutes.\n\nAgentIQ — free at agentiq.ai. Link in bio."`
        },
        {
          title: "Video 3 Script — Problem/Solution",
          text: `"Stop paying $500/month for 5 different AI tools.\n\nAgentIQ gives you:\n✅ Business automation\n✅ Customer support AI\n✅ Content creation\n✅ General AI assistant\n\nAll in one. All free to start.\n\nagentiq.ai — link in bio 💜"`
        },
        {
          title: "Hashtags",
          text: `#AITools #ArtificialIntelligence #AIHacks #ProductivityTips #SmallBusiness #AIAgent #TechTok #FreeTools #StartupTips`
        }
      ]
    }
  },
  {
    id: "facebook",
    icon: "f",
    label: "Facebook & Instagram",
    color: "#1877F2",
    content: {
      type: "blocks",
      blocks: [
        {
          title: "Facebook Launch Post",
          text: `🎉 Exciting news — AgentIQ is live!\n\nIf you run a business and feel like there aren't enough hours in the day, this is for you.\n\nAgentIQ is a FREE AI agent platform with 4 specialized assistants:\n\n⚡ AutoFlow — handles your emails, tasks & workflows\n💬 SupportBot — answers customer questions\n✍️ ContentGenius — creates your content & marketing copy\n🤖 AgentIQ Core — does... almost anything\n\nNo tech skills needed. No credit card. Just AI that works.\n\n👉 Try it free: agentiq.ai\n\nTag a friend who needs this! 👇`
        },
        {
          title: "Instagram Caption (with visual)",
          text: `Your business just got a team of AI agents. 🤖⚡✍️💬\n\nAgentIQ gives you 4 specialized AI agents — automation, support, content & general — all free.\n\nSwipe to see what each agent can do →\n\nLink in bio 💜\n.\n.\n.\n#AgentIQ #AITools #SmallBusiness #Productivity #AIAgent #ContentCreation #Automation #FreeTool #TechStartup #ArtificialIntelligence`
        },
        {
          title: "Instagram Story Sequence",
          text: `Story 1: "Tired of doing everything manually? 😩"\nStory 2: "Meet AgentIQ — 4 AI agents for your business 🤖"\nStory 3: [Show each agent with emoji]\nStory 4: "Free to try. No code. No credit card." + Link sticker to agentiq.ai`
        },
        {
          title: "Facebook Groups to post in (free advertising)",
          text: `• "AI Tools & Resources" groups\n• "Small Business Owners" groups\n• "Entrepreneurs & Startups" groups\n• "Digital Marketing" groups\n• "No-Code / Low-Code" communities\n\nPost value first — share tips, then mention AgentIQ naturally.`
        }
      ]
    }
  },
  {
    id: "google",
    icon: "G",
    label: "Google (SEO)",
    color: "#4285F4",
    content: {
      type: "blocks",
      blocks: [
        {
          title: "Free Google Strategy: SEO Blog Posts to Write",
          text: `1. "Best Free AI Agents for Small Businesses in 2026"\n2. "How to Automate Your Email Workflow with AI"\n3. "AI vs Human Customer Support: The Honest Comparison"\n4. "10 Ways AI Can Save Your Business 10 Hours a Week"\n5. "How to Write a Month of Social Media Content in 1 Hour"\n\nPublish these on your website blog. Each targets keywords people search for.`
        },
        {
          title: "Top Keywords to Target (Free SEO)",
          text: `• free AI agent platform\n• AI business automation tool\n• AI customer support chatbot free\n• AI content writing tool free\n• best AI tools for small business 2026\n• AI agent app no code`
        },
        {
          title: "Google My Business (Free Local Listing)",
          text: `1. Go to business.google.com\n2. Create a free listing for AgentIQ\n3. Category: "Software Company" or "AI Company"\n4. Add your website, description, and logo\n5. This helps AgentIQ appear in Google searches`
        },
        {
          title: "Free Directories to List AgentIQ",
          text: `• Product Hunt (already covered)\n• Futurepedia.io\n• There's An AI For That (theresanaiforthat.com)\n• AI Tool Hunt\n• Toolify.ai\n• AlternativeTo.net\n• G2.com (create a free profile)\n• Capterra (free listing)\n\nEach listing = free backlink + free traffic.`
        }
      ]
    }
  },
  {
    id: "email",
    icon: "✉️",
    label: "Email Outreach",
    color: "#00D4AA",
    content: {
      type: "blocks",
      blocks: [
        {
          title: "Cold Outreach Email — Small Business Owners",
          text: `Subject: Free AI agent for your business (no catch)\n\nHi [Name],\n\nI noticed you run [Business Name] — congrats on building something great.\n\nI just launched AgentIQ, a free platform that gives small businesses 4 AI agents:\n• AutoFlow (automates emails & tasks)\n• SupportBot (handles customer queries)\n• ContentGenius (writes your marketing content)\n• AgentIQ Core (general AI assistant)\n\nNo code. No credit card. Takes 30 seconds to try.\n\n→ agentiq.ai\n\nWould love to know which agent would be most useful for you.\n\nBest,\n[Your Name]`
        },
        {
          title: "Follow-up Email (3 days later)",
          text: `Subject: Quick follow-up — AgentIQ\n\nHi [Name],\n\nJust checking in on my last email about AgentIQ.\n\nOne thing I didn't mention: ContentGenius can write a month's worth of social media posts in about 10 minutes. Thought that might be useful for [Business Name].\n\nStill free. Still no credit card.\n\n→ agentiq.ai\n\nHappy to answer any questions!\n\nBest,\n[Your Name]`
        }
      ]
    }
  }
];

export default function LaunchKit() {
  const [active, setActive] = useState("producthunt");
  const [copied, setCopied] = useState(null);

  const copy = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const current = sections.find(s => s.id === active);

  return (
    <div style={s.shell}>
      <style>{css}</style>
      {/* Header */}
      <div style={s.header}>
        <div style={s.logo}>⬡ <span style={{ color: "#6C63FF" }}>AgentIQ</span></div>
        <div style={s.headerSub}>Launch & Advertising Kit</div>
      </div>

      {/* Tab bar */}
      <div style={s.tabs}>
        {sections.map(sec => (
          <button key={sec.id}
            style={{ ...s.tab, ...(active === sec.id ? { ...s.tabActive, borderColor: sec.color, color: sec.color } : {}) }}
            onClick={() => setActive(sec.id)}>
            <span style={s.tabIcon}>{sec.icon}</span>
            <span style={s.tabLabel}>{sec.label}</span>
          </button>
        ))}
      </div>

      {/* Content */}
      <div style={s.content}>
        <div style={{ ...s.platformHeader, background: current.color + "18", borderColor: current.color + "44" }}>
          <span style={{ fontSize: 28 }}>{current.icon}</span>
          <div>
            <div style={{ ...s.platformName, color: current.color }}>{current.label}</div>
            <div style={s.platformSub}>Ready-to-use copy — click any block to copy it</div>
          </div>
        </div>

        <div style={s.blocks}>
          {current.content.blocks.map((block, i) => (
            <div key={i} style={s.block}>
              <div style={s.blockTitle}>{block.title}</div>
              <pre style={s.blockText}>{block.text}</pre>
              <button
                style={{ ...s.copyBtn, borderColor: current.color, color: copied === `${active}-${i}` ? "#00D4AA" : current.color }}
                onClick={() => copy(block.text, `${active}-${i}`)}>
                {copied === `${active}-${i}` ? "✓ Copied!" : "Copy"}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Launch checklist */}
      <div style={s.checklist}>
        <div style={s.checklistTitle}>🚀 Launch Checklist</div>
        <div style={s.checkItems}>
          {[
            "Deploy AgentIQ to Vercel or Netlify (free)",
            "Register agentiq.ai domain (~$12/yr)",
            "Submit to Product Hunt",
            "Post launch thread on X (Twitter)",
            "Publish LinkedIn launch post",
            "Post 3 TikTok videos this week",
            "Share on Facebook & Instagram",
            "List on Futurepedia, TAAFT, Toolify",
            "Publish first SEO blog post",
            "Set up Google My Business listing",
            "Email 10 business owners personally",
          ].map((item, i) => (
            <CheckItem key={i} text={item} />
          ))}
        </div>
      </div>
    </div>
  );
}

function CheckItem({ text }) {
  const [done, setDone] = useState(false);
  return (
    <div style={{ ...s.checkItem, opacity: done ? 0.5 : 1 }} onClick={() => setDone(!done)}>
      <div style={{ ...s.checkbox, background: done ? "#00D4AA" : "transparent", borderColor: done ? "#00D4AA" : "#3A3D50" }}>
        {done && <span style={{ color: "#fff", fontSize: 11, fontWeight: 800 }}>✓</span>}
      </div>
      <span style={{ textDecoration: done ? "line-through" : "none", color: done ? "#555" : "#C0C8E0", fontSize: 14 }}>{text}</span>
    </div>
  );
}

const s = {
  shell: { background: "#080A14", minHeight: "100vh", color: "#E8EAF6", fontFamily: "'Inter', sans-serif" },
  header: { padding: "24px 24px 12px", borderBottom: "1px solid #1E2035" },
  logo: { fontSize: 22, fontWeight: 900, color: "#fff", marginBottom: 4 },
  headerSub: { fontSize: 13, color: "#666", letterSpacing: 1 },
  tabs: { display: "flex", overflowX: "auto", gap: 4, padding: "12px 16px", borderBottom: "1px solid #1E2035", scrollbarWidth: "none" },
  tab: { display: "flex", flexDirection: "column", alignItems: "center", gap: 2, padding: "10px 14px", background: "#0F1120", border: "1px solid #1E2035", borderRadius: 10, cursor: "pointer", color: "#666", minWidth: 64, flexShrink: 0, transition: "all 0.15s" },
  tabActive: { background: "#12152A" },
  tabIcon: { fontSize: 16 },
  tabLabel: { fontSize: 10, fontWeight: 600, whiteSpace: "nowrap" },
  content: { padding: 16 },
  platformHeader: { display: "flex", alignItems: "center", gap: 14, padding: "16px 20px", borderRadius: 14, border: "1px solid", marginBottom: 16 },
  platformName: { fontSize: 18, fontWeight: 800 },
  platformSub: { fontSize: 12, color: "#666", marginTop: 2 },
  blocks: { display: "flex", flexDirection: "column", gap: 12 },
  block: { background: "#0F1120", border: "1px solid #1E2035", borderRadius: 12, padding: 16 },
  blockTitle: { fontSize: 12, fontWeight: 700, color: "#6C63FF", letterSpacing: 1, textTransform: "uppercase", marginBottom: 10 },
  blockText: { fontSize: 13, color: "#C0C8E0", lineHeight: 1.7, whiteSpace: "pre-wrap", wordBreak: "break-word", fontFamily: "'Inter', sans-serif", marginBottom: 12 },
  copyBtn: { background: "transparent", border: "1px solid", borderRadius: 8, padding: "6px 16px", fontSize: 12, fontWeight: 700, cursor: "pointer", transition: "all 0.15s" },
  checklist: { margin: 16, background: "#0F1120", border: "1px solid #1E2035", borderRadius: 16, padding: 20, marginBottom: 32 },
  checklistTitle: { fontSize: 16, fontWeight: 800, color: "#fff", marginBottom: 16 },
  checkItems: { display: "flex", flexDirection: "column", gap: 10 },
  checkItem: { display: "flex", alignItems: "center", gap: 12, cursor: "pointer", transition: "opacity 0.2s" },
  checkbox: { width: 22, height: 22, borderRadius: 6, border: "2px solid", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, transition: "all 0.15s" },
};

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  ::-webkit-scrollbar { display: none; }
`;
