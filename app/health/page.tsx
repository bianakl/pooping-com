import Link from "next/link";

const bristolTypes = [
  { type: 1, emoji: "🪨", name: "Separate hard lumps", desc: "Like nuts. Severe constipation.", color: "text-red-400" },
  { type: 2, emoji: "🌰", name: "Lumpy sausage", desc: "Mild constipation.", color: "text-orange-400" },
  { type: 3, emoji: "🌭", name: "Sausage with cracks", desc: "Normal. Slight dehydration.", color: "text-yellow-400" },
  { type: 4, emoji: "🍌", name: "Smooth snake", desc: "Perfect. You are thriving.", color: "text-emerald-400" },
  { type: 5, emoji: "🫐", name: "Soft blobs", desc: "Lacking fiber. Drink more water.", color: "text-yellow-400" },
  { type: 6, emoji: "💧", name: "Fluffy pieces", desc: "Mild diarrhea.", color: "text-orange-400" },
  { type: 7, emoji: "🌊", name: "Entirely liquid", desc: "Diarrhea. Hydrate immediately.", color: "text-red-400" },
];

const colors = [
  { color: "Brown", bg: "bg-amber-800", meaning: "Normal. Healthy bile breakdown.", status: "✅" },
  { color: "Yellow", bg: "bg-yellow-400", meaning: "Excess fat, celiac disease, or infection.", status: "⚠️" },
  { color: "Green", bg: "bg-green-500", meaning: "Food moving too fast, or lots of greens.", status: "⚠️" },
  { color: "Black", bg: "bg-gray-900 border border-white/10", meaning: "Iron supplements — or upper GI bleeding.", status: "🚨" },
  { color: "Red", bg: "bg-red-500", meaning: "Lower GI bleeding, hemorrhoids, or beets.", status: "🚨" },
  { color: "White/Clay", bg: "bg-gray-200", meaning: "Bile duct blockage. See a doctor.", status: "🚨" },
];

const articles = [
  { emoji: "🦠", title: "Your gut microbiome explained", desc: "100 trillion bacteria call your gut home. Here's why they matter." },
  { emoji: "🥦", title: "Best foods for a healthy poop", desc: "Fiber, probiotics, and what to eat for a smooth experience." },
  { emoji: "😬", title: "Signs your gut is in trouble", desc: "IBS, Crohn's, and other conditions — symptoms to watch for." },
  { emoji: "💊", title: "Probiotics: do they actually work?", desc: "The science behind the hype, without the wellness-speak." },
  { emoji: "☕", title: "Why coffee makes you poop", desc: "It's not caffeine. The real mechanism, explained." },
  { emoji: "🧻", title: "How often should you really poop?", desc: "The range is wider than you think — and what's actually normal." },
];

export default function HealthPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="mb-12">
        <p className="text-xs font-bold uppercase tracking-widest text-emerald-400 mb-2">Health Hub</p>
        <h1 className="text-4xl font-black mb-3">What your poop is telling you</h1>
        <p className="text-white/50 text-lg">Real health information. No shame, no fluff.</p>
      </div>

      {/* Bristol Stool Chart */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold mb-2">The Bristol Stool Chart</h2>
        <p className="text-white/50 mb-6 text-sm">
          Developed at the University of Bristol. The gold standard for classifying your output.
        </p>
        <div className="space-y-3">
          {bristolTypes.map((t) => (
            <div
              key={t.type}
              className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10"
            >
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center font-black text-white/40 text-sm flex-shrink-0">
                {t.type}
              </div>
              <div className="text-2xl">{t.emoji}</div>
              <div className="flex-1">
                <div className={`font-semibold text-sm ${t.color}`}>{t.name}</div>
                <div className="text-xs text-white/40">{t.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Poop Color Guide */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold mb-2">Poop Color Guide</h2>
        <p className="text-white/50 mb-6 text-sm">Color is one of the most reliable health indicators in your stool.</p>
        <div className="grid sm:grid-cols-2 gap-3">
          {colors.map((c) => (
            <div key={c.color} className="flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/10">
              <div className={`w-10 h-10 rounded-full flex-shrink-0 ${c.bg}`} />
              <div>
                <div className="font-semibold text-sm">{c.color} {c.status}</div>
                <div className="text-xs text-white/40">{c.meaning}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Articles */}
      <section>
        <h2 className="text-2xl font-bold mb-6">Learn more</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {articles.map((a) => (
            <div
              key={a.title}
              className="p-5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors card-hover cursor-pointer"
            >
              <div className="text-2xl mb-2">{a.emoji}</div>
              <div className="font-semibold text-sm mb-1">{a.title}</div>
              <div className="text-xs text-white/40">{a.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <div className="mt-12 p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-center">
        <p className="font-bold mb-2">Want to track your gut health over time?</p>
        <p className="text-white/50 text-sm mb-4">Log your daily movements and spot patterns.</p>
        <Link
          href="/tracker"
          className="inline-block px-6 py-2.5 rounded-full bg-emerald-500 text-black font-bold text-sm hover:bg-emerald-400 transition-colors"
        >
          Start tracking for free
        </Link>
      </div>
    </div>
  );
}
