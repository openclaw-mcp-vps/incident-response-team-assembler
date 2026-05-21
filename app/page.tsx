export default function Page() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-sans">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          DevOps Tools
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Auto-Assemble Incident Response Teams by Expertise
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          When an incident fires, the right engineers are paged instantly — matched by skill, availability, and on-call rotation. No more Slack scrambles at 3am.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Get Started — $59/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">Cancel anytime. Integrates with PagerDuty, Slack, and SMS.</p>
      </section>

      {/* Features strip */}
      <section className="max-w-3xl mx-auto px-6 pb-16 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
        {[
          { icon: "⚡", title: "Instant Matching", desc: "Classifies incident type and pages the best-fit engineers in seconds." },
          { icon: "🗂️", title: "Skill Profiles", desc: "Manage team expertise, certifications, and on-call windows in one dashboard." },
          { icon: "🔔", title: "Multi-Channel Alerts", desc: "Fires PagerDuty, Slack, and SMS simultaneously so nobody misses the page." }
        ].map(f => (
          <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <div className="text-3xl mb-3">{f.icon}</div>
            <h3 className="text-white font-semibold mb-2">{f.title}</h3>
            <p className="text-sm text-[#8b949e]">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-16">
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center">
          <p className="text-[#58a6ff] text-sm font-semibold uppercase tracking-widest mb-2">Pro Plan</p>
          <p className="text-5xl font-bold text-white mb-1">$59</p>
          <p className="text-[#8b949e] text-sm mb-6">/month · unlimited incidents</p>
          <ul className="text-left text-sm text-[#c9d1d9] space-y-2 mb-8">
            {[
              "Unlimited team members",
              "PagerDuty, Slack & SMS integrations",
              "Custom incident classification rules",
              "Real-time availability tracking",
              "Webhook support",
              "Priority email support"
            ].map(item => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-[#58a6ff]">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Start Free Trial
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {[
            {
              q: "How does the team matching work?",
              a: "You define incident types and required skills. When an incident arrives via webhook, the system scores available on-call engineers by skill match and pages the top candidates automatically."
            },
            {
              q: "Which paging integrations are supported?",
              a: "Out of the box: PagerDuty, Slack (DM and channel), and SMS via Twilio. Custom webhooks let you connect any other system."
            },
            {
              q: "Can I try it before paying?",
              a: "Yes — the free trial gives you full access for 14 days, no credit card required. Upgrade to Pro when you're ready."
            }
          ].map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="text-white font-semibold mb-2">{q}</h3>
              <p className="text-sm text-[#8b949e]">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-[#8b949e] pb-8">
        &copy; {new Date().getFullYear()} Incident Response Team Assembler. All rights reserved.
      </footer>
    </main>
  )
}
