import Link from "next/link";

const sections = [
  {
    href: "/health",
    emoji: "🩺",
    title: "Health Hub",
    desc: "What your poop is really telling you. Bristol chart, poop color guide, gut health deep-dives.",
    color: "from-emerald-500/20 to-teal-500/10 border-emerald-500/30",
    label: "text-emerald-400",
  },
  {
    href: "/funny",
    emoji: "😂",
    title: "Poop Humor",
    desc: "Quizzes, memes, horoscopes, and the weekly Shitter of the Week award.",
    color: "from-yellow-500/20 to-amber-500/10 border-yellow-500/30",
    label: "text-yellow-400",
  },
  {
    href: "/gear",
    emoji: "🪠",
    title: "Gear Reviews",
    desc: "Bidets, toilet paper, Squatty Potty, smart toilets. We test so you don't have to.",
    color: "from-blue-500/20 to-cyan-500/10 border-blue-500/30",
    label: "text-blue-400",
  },
  {
    href: "/community",
    emoji: "🏆",
    title: "Community",
    desc: "Anonymous confessions, Golden Plop awards, the global poop map, and poop art.",
    color: "from-purple-500/20 to-violet-500/10 border-purple-500/30",
    label: "text-purple-400",
  },
  {
    href: "/tracker",
    emoji: "📊",
    title: "Log Your Log",
    desc: "Track your daily deposits. Build streaks. Understand your gut over time.",
    color: "from-pink-500/20 to-rose-500/10 border-pink-500/30",
    label: "text-pink-400",
  },
  {
    href: "/adults",
    emoji: "🔞",
    title: "Adults Only",
    desc: "Age-gated section. You know what you're here for.",
    color: "from-red-500/20 to-orange-500/10 border-red-500/30",
    label: "text-red-400",
  },
];

const trending = [
  { emoji: "💛", title: "What yellow poop means (and when to panic)", href: "/health/poop-colors" },
  { emoji: "😂", title: "What your poop shape says about your personality", href: "/funny/poop-personality-quiz" },
  { emoji: "🚿", title: "We tested 11 bidets. Here's the one worth buying.", href: "/gear/bidet-reviews" },
  { emoji: "📖", title: "This week's Shitter of the Week is unhinged", href: "/community" },
];

export default function Home() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      {/* Hero */}
      <div className="text-center mb-20">
        <div className="text-8xl mb-6 inline-block" style={{ animation: "bounce 1s infinite" }}>💩</div>
        <h1 className="text-5xl md:text-7xl font-black mb-4">
          <span className="gradient-text">pooping.com</span>
        </h1>
        <p className="text-2xl md:text-3xl font-bold text-white/80 mb-3">
          Everyone does it.
        </p>
        <p className="text-lg text-white/50 max-w-xl mx-auto mb-8">
          The internet&apos;s home for #2. Health, humor, gear, and community for every bathroom moment.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <Link
            href="/tracker"
            className="px-6 py-3 rounded-full bg-amber-500 text-black font-bold text-sm hover:bg-amber-400 transition-colors"
          >
            Log Your Log
          </Link>
          <Link
            href="/funny"
            className="px-6 py-3 rounded-full bg-white/10 text-white font-bold text-sm hover:bg-white/20 transition-colors"
          >
            Take the Poop Quiz
          </Link>
        </div>
      </div>

      {/* Trending */}
      <section className="mb-20">
        <h2 className="text-xs font-bold uppercase tracking-widest text-amber-400 mb-4">Trending now</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {trending.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors card-hover"
            >
              <span className="text-2xl">{item.emoji}</span>
              <span className="text-sm font-medium text-white/80">{item.title}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Section Grid */}
      <section className="mb-20">
        <h2 className="text-xs font-bold uppercase tracking-widest text-white/40 mb-6">Explore</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {sections.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              className={`p-6 rounded-2xl bg-gradient-to-br border card-hover ${s.color}`}
            >
              <div className="text-4xl mb-3">{s.emoji}</div>
              <h3 className={`text-lg font-bold mb-2 ${s.label}`}>{s.title}</h3>
              <p className="text-sm text-white/50 leading-relaxed">{s.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Stat Bar */}
      <section className="rounded-2xl bg-white/5 border border-white/10 p-8 text-center">
        <p className="text-white/40 text-sm mb-4 uppercase tracking-widest font-bold">By the numbers</p>
        <div className="grid grid-cols-3 gap-4">
          {[
            { value: "7–10x", label: "Times you poop per week (avg)" },
            { value: "1 year", label: "Spent on the toilet in a lifetime" },
            { value: "100T", label: "Gut bacteria in your body" },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-3xl font-black text-amber-400">{stat.value}</div>
              <div className="text-xs text-white/40 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
