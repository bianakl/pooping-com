"use client";

import { useState } from "react";

const products = [
  {
    category: "Novelty & Gag Gifts",
    items: [
      {
        name: "Poop by Mail (Anonymous)",
        desc: "Send a hyper-realistic (but completely fake) poop to anyone in the world, anonymously. Arrives in a discreet box. No return address. Absolutely legendary.",
        emoji: "📦",
        price: "$19.99",
        badge: "Best Seller",
      },
      {
        name: "Realistic Poop Plushie",
        desc: "Soft, cuddly, disturbingly realistic. 8-inch premium plush. A thoughtful gift for literally anyone.",
        emoji: "💩",
        price: "$24.99",
        badge: "Fan Fave",
      },
      {
        name: "Poop Scented Candle (Novelty)",
        desc: "Smells exactly like what you think. Perfect white elephant gift. Light it at your next dinner party.",
        emoji: "🕯️",
        price: "$14.99",
        badge: "Controversial",
      },
    ],
  },
  {
    category: "Adult Fiction",
    items: [
      {
        name: "The Library (Written Stories)",
        desc: "A curated collection of adult fiction written by verified adult creators. All content depicts consenting adults. Updated weekly.",
        emoji: "📚",
        price: "$9.99/month",
        badge: "Premium",
      },
      {
        name: "Custom Story Commissions",
        desc: "Request custom written content from verified creators. Communicate directly, pay securely through our platform. 48hr turnaround.",
        emoji: "✍️",
        price: "From $29",
        badge: "Popular",
      },
    ],
  },
  {
    category: "Creator Content",
    items: [
      {
        name: "Creator Affiliate Network",
        desc: "We partner with established adult creators who produce this content. We route you to verified creators for video content with a revenue-share model.",
        emoji: "🎬",
        price: "Various",
        badge: "Curated",
      },
    ],
  },
];

const legalNotice = `All content on this page is intended for adults 18+ only. All adult content depicts consenting adults over the age of 18. We do not sell or facilitate the sale of biological matter. All novelty products are non-biological replicas. Payments for adult content are processed by Segpay, a licensed adult payment processor. By entering this section you confirm you are 18+ and consent to viewing adult-oriented content.`;

export default function AdultsPage() {
  const [confirmed, setConfirmed] = useState(false);

  if (!confirmed) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center">
          <div className="text-6xl mb-6">🔞</div>
          <h1 className="text-3xl font-black mb-3">Adults Only</h1>
          <p className="text-white/50 mb-8 text-sm leading-relaxed">
            This section contains adult content intended for audiences 18 years of age and older.
            You must confirm your age to continue.
          </p>
          <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-xs text-white/30 text-left mb-6 leading-relaxed">
            {legalNotice}
          </div>
          <div className="flex flex-col gap-3">
            <button
              onClick={() => setConfirmed(true)}
              className="w-full py-3 rounded-xl bg-red-500 text-white font-bold hover:bg-red-400 transition-colors"
            >
              I am 18 or older — Enter
            </button>
            <a
              href="/"
              className="w-full py-3 rounded-xl bg-white/5 border border-white/10 text-white/50 font-medium text-sm hover:bg-white/10 transition-colors text-center block"
            >
              I am under 18 — Go back
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-xs text-red-400 flex gap-2 items-center">
        <span>🔞</span>
        <span>Adults only section. All content is legal and depicts consenting adults 18+.</span>
      </div>

      <div className="mb-12 mt-6">
        <p className="text-xs font-bold uppercase tracking-widest text-red-400 mb-2">18+ Section</p>
        <h1 className="text-4xl font-black mb-3">You know what you&apos;re here for</h1>
        <p className="text-white/50 text-lg">
          Novelty products, adult fiction, and creator content. Discreet. Legal. For adults.
        </p>
      </div>

      {products.map((section) => (
        <section key={section.category} className="mb-12">
          <h2 className="text-xl font-bold mb-4 text-white/80">{section.category}</h2>
          <div className="space-y-4">
            {section.items.map((item) => (
              <div key={item.name} className="p-6 rounded-2xl bg-white/5 border border-white/10 card-hover">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">{item.emoji}</span>
                    <div>
                      <h3 className="font-bold mb-1">{item.name}</h3>
                      <p className="text-sm text-white/50 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                  <span className="ml-4 flex-shrink-0 px-2 py-1 rounded-full text-xs font-bold bg-red-500/20 text-red-400 border border-red-500/20">
                    {item.badge}
                  </span>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-white/10">
                  <span className="font-bold text-white">{item.price}</span>
                  <button className="px-4 py-2 rounded-lg bg-red-500/20 border border-red-500/30 text-red-400 text-sm font-medium hover:bg-red-500/30 transition-colors">
                    View →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}

      <div className="p-5 rounded-2xl bg-white/5 border border-white/10">
        <h3 className="font-bold mb-2 text-sm">Become a Creator</h3>
        <p className="text-white/40 text-sm mb-4">
          Produce content in this niche and want to monetize through our platform? We offer revenue sharing,
          audience access, and discreet payment processing for verified adult creators.
        </p>
        <button className="px-5 py-2.5 rounded-full bg-white/10 text-white text-sm font-medium hover:bg-white/20 transition-colors">
          Apply as a creator
        </button>
      </div>

      <div className="mt-6 p-4 rounded-xl bg-white/5 border border-white/10 text-xs text-white/30 leading-relaxed">
        Payments processed by Segpay. All content depicts consenting adults 18+. pooping.com does not sell or facilitate
        the sale of biological matter. Novelty items are non-biological replicas. By using this section you confirm you are 18+.
      </div>
    </div>
  );
}
