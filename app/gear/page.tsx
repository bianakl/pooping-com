const products = [
  {
    category: "Bidets",
    items: [
      {
        name: "Tushy Classic 3.0",
        rating: 9.2,
        price: "$109",
        verdict: "Best for most people",
        pros: ["Easy install", "No electricity needed", "Strong spray pressure"],
        cons: ["Water pressure takes adjusting", "Cold water only"],
        badge: "Editor's Pick",
        badgeColor: "bg-amber-500 text-black",
        emoji: "🏆",
      },
      {
        name: "Bio Bidet Discovery DLS",
        rating: 8.8,
        price: "$599",
        verdict: "Best heated seat / smart features",
        pros: ["Heated seat & water", "Dryer built in", "Night light"],
        cons: ["Expensive", "Needs electrical outlet"],
        badge: "Premium",
        badgeColor: "bg-blue-500 text-white",
        emoji: "✨",
      },
      {
        name: "Toto C5",
        rating: 8.5,
        price: "$899",
        verdict: "Japanese engineering. Unmatched.",
        pros: ["Deodorizer included", "Auto open/close", "Incredibly reliable"],
        cons: ["Very expensive", "Complex install"],
        badge: "Luxury",
        badgeColor: "bg-purple-500 text-white",
        emoji: "👑",
      },
    ],
  },
  {
    category: "Toilet Paper",
    items: [
      {
        name: "Charmin Ultra Strong",
        rating: 8.7,
        price: "$0.05/sheet",
        verdict: "Best everyday TP",
        pros: ["Strong and soft", "Widely available", "Good value"],
        cons: ["Not septic-safe everywhere"],
        badge: "Best Value",
        badgeColor: "bg-emerald-500 text-black",
        emoji: "💰",
      },
      {
        name: "Who Gives A Crap",
        rating: 8.4,
        price: "$0.09/sheet",
        verdict: "Best eco-friendly",
        pros: ["Bamboo or recycled", "Plastic-free packaging", "50% of profits to sanitation charity"],
        cons: ["Softer than some prefer", "Subscription model"],
        badge: "Eco Pick",
        badgeColor: "bg-green-500 text-black",
        emoji: "🌿",
      },
    ],
  },
  {
    category: "Posture & Accessories",
    items: [
      {
        name: "Squatty Potty Original",
        rating: 8.9,
        price: "$29",
        verdict: "Genuinely changes your life",
        pros: ["Science-backed posture", "Fast and easy poops", "Cheap"],
        cons: ["Takes getting used to", "Kids might trip on it"],
        badge: "Life-Changer",
        badgeColor: "bg-amber-500 text-black",
        emoji: "🦴",
      },
      {
        name: "Poo~Pourri Original",
        rating: 8.1,
        price: "$12",
        verdict: "Best bathroom spray",
        pros: ["Actually works", "Pleasant scent", "Compact"],
        cons: ["Some scents are polarizing"],
        badge: "Crowd Fave",
        badgeColor: "bg-pink-500 text-white",
        emoji: "🌸",
      },
    ],
  },
];

export default function GearPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="mb-12">
        <p className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-2">Gear Reviews</p>
        <h1 className="text-4xl font-black mb-3">We test it so you don&apos;t have to</h1>
        <p className="text-white/50 text-lg">
          Honest, no-BS reviews of bidets, toilet paper, and bathroom gear.
          Affiliate links keep us going. Our opinions do not.
        </p>
      </div>

      {products.map((category) => (
        <section key={category.category} className="mb-14">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            {category.category}
          </h2>
          <div className="space-y-4">
            {category.items.map((item) => (
              <div key={item.name} className="p-6 rounded-2xl bg-white/5 border border-white/10 card-hover">
                <div className="flex items-start justify-between mb-3 flex-wrap gap-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xl">{item.emoji}</span>
                      <h3 className="font-bold text-lg">{item.name}</h3>
                    </div>
                    <p className="text-white/40 text-sm">{item.verdict}</p>
                  </div>
                  <div className="flex items-center gap-3 flex-shrink-0">
                    <span className={`px-2 py-1 rounded-full text-xs font-bold ${item.badgeColor}`}>
                      {item.badge}
                    </span>
                    <div className="text-right">
                      <div className="text-2xl font-black text-amber-400">{item.rating}</div>
                      <div className="text-xs text-white/30">/10</div>
                    </div>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 text-sm mb-4">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-emerald-400 mb-1.5 font-bold">Pros</p>
                    <ul className="space-y-1">
                      {item.pros.map((p) => (
                        <li key={p} className="text-white/60 flex items-start gap-1.5">
                          <span className="text-emerald-400 mt-0.5">✓</span> {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-red-400 mb-1.5 font-bold">Cons</p>
                    <ul className="space-y-1">
                      {item.cons.map((c) => (
                        <li key={c} className="text-white/60 flex items-start gap-1.5">
                          <span className="text-red-400 mt-0.5">✗</span> {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <span className="font-bold text-white">{item.price}</span>
                  <button className="px-4 py-2 rounded-lg bg-blue-500/20 border border-blue-500/30 text-blue-400 text-sm font-medium hover:bg-blue-500/30 transition-colors">
                    Check price →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}

      <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-xs text-white/30 text-center">
        We use affiliate links. If you buy something through our links, we earn a commission at no extra cost to you.
        Our ratings are independent. Nobody paid us to love the Squatty Potty. We just genuinely do.
      </div>
    </div>
  );
}
