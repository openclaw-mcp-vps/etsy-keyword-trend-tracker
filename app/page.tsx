export default function Home() {
  const faqs = [
    {
      q: "How does the keyword tracking work?",
      a: "We continuously monitor Etsy search data and apply time-series analysis to detect keywords that are gaining momentum before they become saturated."
    },
    {
      q: "How will I receive alerts?",
      a: "You'll get email alerts whenever an emerging keyword crosses our growth threshold, so you can act fast and list products before competitors catch on."
    },
    {
      q: "Can I cancel anytime?",
      a: "Yes. There are no long-term contracts. Cancel your $13/mo subscription at any time with a single click from your account dashboard."
    }
  ];

  return (
    <main className="min-h-screen flex flex-col items-center px-4 py-16">
      {/* Hero */}
      <section className="max-w-2xl w-full text-center mb-20">
        <span className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-6">
          For Etsy Sellers
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
          Track Etsy Keyword Trends<br />
          <span className="text-[#58a6ff]">Before Competitors Do</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 leading-relaxed">
          Etsy Keyword Trend Tracker monitors search trends in real time, runs time-series analysis on emerging keywords, and emails you the moment a niche starts heating up — so you can list first and rank fast.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold text-lg px-8 py-4 rounded-xl transition-colors duration-200"
        >
          Start Tracking for $13/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">Cancel anytime. No contracts.</p>
      </section>

      {/* Pricing */}
      <section className="max-w-sm w-full mb-20">
        <div className="border border-[#30363d] rounded-2xl p-8 bg-[#161b22] text-center">
          <h2 className="text-xl font-bold text-white mb-1">Pro Plan</h2>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to stay ahead</p>
          <div className="flex items-end justify-center gap-1 mb-6">
            <span className="text-5xl font-extrabold text-white">$13</span>
            <span className="text-[#8b949e] mb-2">/mo</span>
          </div>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Real-time Etsy keyword monitoring",
              "Time-series trend analysis",
              "Email alerts for emerging keywords",
              "Historical trend data & charts",
              "Unlimited keyword subscriptions"
            ].map((feature) => (
              <li key={feature} className="flex items-start gap-3 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold mt-0.5">✓</span>
                {feature}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-xl transition-colors duration-200"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl w-full">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map(({ q, a }) => (
            <div key={q} className="border border-[#30363d] rounded-xl p-6 bg-[#161b22]">
              <h3 className="font-semibold text-white mb-2">{q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="mt-20 text-center text-xs text-[#484f58]">
        &copy; {new Date().getFullYear()} Etsy Keyword Trend Tracker. All rights reserved.
      </footer>
    </main>
  );
}
