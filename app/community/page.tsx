"use client";

import { useState } from "react";

const confessions = [
  {
    id: 1,
    text: "I've been lying to my therapist for 2 years. I actually do have a regular morning poop. I just tell her I'm constipated so she thinks I'm more stressed than I am.",
    votes: 2847,
    emoji: "😬",
    time: "2 hours ago",
  },
  {
    id: 2,
    text: "I poop at exactly 7:15am every day. I once missed a flight because I refused to disrupt the routine. Worth it.",
    votes: 5102,
    emoji: "✈️",
    time: "5 hours ago",
  },
  {
    id: 3,
    text: "I convinced my entire office to get Squatty Potties by anonymously sending them to everyone. Three people have thanked the 'building management.' I'll never tell.",
    votes: 9234,
    emoji: "🪑",
    time: "1 day ago",
  },
  {
    id: 4,
    text: "My therapist suggested I journal my feelings. I interpreted this too literally. I now have a poop journal with ratings, descriptions, and haiku. I've been doing it for 3 years.",
    votes: 14500,
    emoji: "📖",
    time: "2 days ago",
  },
  {
    id: 5,
    text: "I once spent so long on the toilet that my legs fell asleep, I tried to stand up, fell over, and had to explain to my partner why I was on the bathroom floor. We do not speak of it.",
    votes: 6712,
    emoji: "😵",
    time: "3 days ago",
  },
];

const poopMapData = [
  { city: "New York", count: 1247, emoji: "🗽" },
  { city: "London", count: 982, emoji: "🎡" },
  { city: "Tokyo", count: 1834, emoji: "⛩️" },
  { city: "Berlin", count: 541, emoji: "🐻" },
  { city: "Sydney", count: 623, emoji: "🦘" },
  { city: "São Paulo", count: 889, emoji: "🌴" },
];

const plop_winners = [
  { week: "Week 15", winner: "The 22-minute first date story", votes: 8423 },
  { week: "Week 14", winner: "The Squatty Potty office prank", votes: 7891 },
  { week: "Week 13", winner: "The poop journal haiku", votes: 9102 },
];

export default function CommunityPage() {
  const [votes, setVotes] = useState<Record<number, boolean>>({});
  const [counts, setCounts] = useState<Record<number, number>>(
    Object.fromEntries(confessions.map((c) => [c.id, c.votes]))
  );
  const [showForm, setShowForm] = useState(false);
  const [confession, setConfession] = useState("");

  function vote(id: number) {
    if (votes[id]) return;
    setVotes((v) => ({ ...v, [id]: true }));
    setCounts((c) => ({ ...c, [id]: c[id] + 1 }));
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="mb-12">
        <p className="text-xs font-bold uppercase tracking-widest text-purple-400 mb-2">Community</p>
        <h1 className="text-4xl font-black mb-3">You are not alone</h1>
        <p className="text-white/50 text-lg">Anonymous confessions, Golden Plop awards, and the global poop map.</p>
      </div>

      {/* Confessions Wall */}
      <section className="mb-16">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Confessions Wall</h2>
          <button
            onClick={() => setShowForm(!showForm)}
            className="px-4 py-2 rounded-full bg-purple-500/20 border border-purple-500/30 text-purple-400 text-sm font-medium hover:bg-purple-500/30 transition-colors"
          >
            + Confess
          </button>
        </div>

        {showForm && (
          <div className="mb-6 p-5 rounded-2xl bg-white/5 border border-purple-500/30">
            <p className="text-sm text-white/60 mb-3">Totally anonymous. No account needed.</p>
            <textarea
              value={confession}
              onChange={(e) => setConfession(e.target.value)}
              placeholder="Tell us what happened..."
              className="w-full bg-black/30 rounded-xl border border-white/10 p-3 text-sm text-white placeholder-white/30 resize-none focus:outline-none focus:border-purple-500/50"
              rows={4}
            />
            <div className="flex justify-end gap-2 mt-3">
              <button
                onClick={() => setShowForm(false)}
                className="px-4 py-2 text-sm text-white/40 hover:text-white"
              >
                Cancel
              </button>
              <button
                onClick={() => { setShowForm(false); setConfession(""); }}
                className="px-4 py-2 rounded-full bg-purple-500 text-white font-bold text-sm hover:bg-purple-400 transition-colors"
              >
                Submit anonymously
              </button>
            </div>
          </div>
        )}

        <div className="space-y-4">
          {confessions.map((c) => (
            <div key={c.id} className="p-5 rounded-2xl bg-white/5 border border-white/10">
              <div className="flex gap-3">
                <span className="text-2xl flex-shrink-0">{c.emoji}</span>
                <p className="text-sm text-white/80 leading-relaxed flex-1">&ldquo;{c.text}&rdquo;</p>
              </div>
              <div className="flex items-center justify-between mt-4 pt-3 border-t border-white/10">
                <span className="text-xs text-white/30">{c.time}</span>
                <button
                  onClick={() => vote(c.id)}
                  className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                    votes[c.id]
                      ? "bg-purple-500/20 text-purple-400 cursor-default"
                      : "bg-white/5 hover:bg-purple-500/20 text-white/40 hover:text-purple-400"
                  }`}
                >
                  {votes[c.id] ? "💜" : "🤍"} {counts[c.id].toLocaleString()}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Golden Plop Awards */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold mb-1">🏆 Golden Plop Awards</h2>
        <p className="text-white/40 text-sm mb-6">Weekly community vote for the most legendary poop story.</p>
        <div className="space-y-3">
          {plop_winners.map((w) => (
            <div key={w.week} className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10">
              <div>
                <div className="text-xs text-amber-400 font-bold mb-0.5">{w.week} Winner</div>
                <div className="text-sm text-white/70">{w.winner}</div>
              </div>
              <div className="text-right flex-shrink-0 ml-4">
                <div className="text-sm font-bold text-white">{w.votes.toLocaleString()}</div>
                <div className="text-xs text-white/30">votes</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Global Poop Map */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold mb-1">🗺️ The Global Poop Map</h2>
        <p className="text-white/40 text-sm mb-6">Anonymous, real-time log of where the world is pooping right now.</p>
        <div className="p-5 rounded-2xl bg-white/5 border border-white/10 mb-4">
          <div className="text-center text-white/30 text-sm py-8">
            [Interactive map coming soon — loading 1,247 live reports]
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {poopMapData.map((d) => (
            <div key={d.city} className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
              <div className="text-2xl mb-1">{d.emoji}</div>
              <div className="text-sm font-medium">{d.city}</div>
              <div className="text-xs text-white/40">{d.count.toLocaleString()} reports today</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
