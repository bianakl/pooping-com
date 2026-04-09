"use client";

import { useState } from "react";

type Entry = {
  id: number;
  date: string;
  time: string;
  type: number;
  color: string;
  duration: string;
  notes: string;
  rating: number;
};

const bristolOptions = [
  { type: 1, emoji: "🪨", label: "Type 1 — Separate hard lumps" },
  { type: 2, emoji: "🌰", label: "Type 2 — Lumpy sausage" },
  { type: 3, emoji: "🌭", label: "Type 3 — Sausage with cracks" },
  { type: 4, emoji: "🍌", label: "Type 4 — Smooth snake (ideal)" },
  { type: 5, emoji: "🫐", label: "Type 5 — Soft blobs" },
  { type: 6, emoji: "💧", label: "Type 6 — Fluffy pieces" },
  { type: 7, emoji: "🌊", label: "Type 7 — Liquid" },
];

const colorOptions = ["Brown", "Dark Brown", "Yellow", "Green", "Black", "Red", "Clay"];
const durationOptions = ["< 2 min", "2–5 min", "5–10 min", "10–20 min", "20+ min"];

const sampleEntries: Entry[] = [
  { id: 1, date: "2026-04-08", time: "07:43", type: 4, color: "Brown", duration: "5–10 min", notes: "Excellent start to the day.", rating: 9 },
  { id: 2, date: "2026-04-07", time: "08:12", type: 3, color: "Brown", duration: "2–5 min", notes: "", rating: 7 },
  { id: 3, date: "2026-04-06", time: "09:01", type: 5, color: "Dark Brown", duration: "5–10 min", notes: "Skipped fiber yesterday.", rating: 5 },
];

export default function TrackerPage() {
  const [entries, setEntries] = useState<Entry[]>(sampleEntries);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    type: 4,
    color: "Brown",
    duration: "5–10 min",
    notes: "",
    rating: 7,
  });

  function submit() {
    const now = new Date();
    const newEntry: Entry = {
      id: Date.now(),
      date: now.toISOString().split("T")[0],
      time: now.toTimeString().slice(0, 5),
      ...form,
    };
    setEntries([newEntry, ...entries]);
    setShowForm(false);
    setForm({ type: 4, color: "Brown", duration: "5–10 min", notes: "", rating: 7 });
  }

  const avg = entries.length ? (entries.reduce((a, b) => a + b.rating, 0) / entries.length).toFixed(1) : "—";
  const streak = 3; // demo

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <div className="mb-12">
        <p className="text-xs font-bold uppercase tracking-widest text-pink-400 mb-2">Log Your Log</p>
        <h1 className="text-4xl font-black mb-3">Your poop tracker</h1>
        <p className="text-white/50 text-lg">Daily logging. Streaks. Pattern insights. Know your gut.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-10">
        {[
          { label: "Day streak", value: `${streak} 🔥` },
          { label: "Avg rating", value: avg },
          { label: "Total logs", value: entries.length },
        ].map((s) => (
          <div key={s.label} className="p-4 rounded-2xl bg-white/5 border border-white/10 text-center">
            <div className="text-2xl font-black text-pink-400">{s.value}</div>
            <div className="text-xs text-white/40 mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Log Button */}
      <button
        onClick={() => setShowForm(!showForm)}
        className="w-full mb-8 py-4 rounded-2xl bg-pink-500 text-white font-black text-lg hover:bg-pink-400 transition-colors"
      >
        + Log a poop
      </button>

      {/* Form */}
      {showForm && (
        <div className="mb-8 p-6 rounded-2xl bg-white/5 border border-pink-500/30">
          <h3 className="font-bold mb-4">New entry</h3>

          <div className="space-y-5">
            {/* Bristol type */}
            <div>
              <label className="text-xs font-bold uppercase tracking-widest text-white/40 mb-2 block">Bristol Type</label>
              <div className="space-y-1.5">
                {bristolOptions.map((b) => (
                  <button
                    key={b.type}
                    onClick={() => setForm({ ...form, type: b.type })}
                    className={`w-full flex items-center gap-3 p-2.5 rounded-xl text-sm text-left transition-colors border ${
                      form.type === b.type
                        ? "bg-pink-500/20 border-pink-500/50 text-pink-300"
                        : "bg-white/5 border-white/10 hover:bg-white/10"
                    }`}
                  >
                    <span>{b.emoji}</span>
                    <span>{b.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Color */}
            <div>
              <label className="text-xs font-bold uppercase tracking-widest text-white/40 mb-2 block">Color</label>
              <div className="flex flex-wrap gap-2">
                {colorOptions.map((c) => (
                  <button
                    key={c}
                    onClick={() => setForm({ ...form, color: c })}
                    className={`px-3 py-1.5 rounded-full text-sm transition-colors border ${
                      form.color === c
                        ? "bg-pink-500/20 border-pink-500/50 text-pink-300"
                        : "bg-white/5 border-white/10 hover:bg-white/10"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {/* Duration */}
            <div>
              <label className="text-xs font-bold uppercase tracking-widest text-white/40 mb-2 block">Duration</label>
              <div className="flex flex-wrap gap-2">
                {durationOptions.map((d) => (
                  <button
                    key={d}
                    onClick={() => setForm({ ...form, duration: d })}
                    className={`px-3 py-1.5 rounded-full text-sm transition-colors border ${
                      form.duration === d
                        ? "bg-pink-500/20 border-pink-500/50 text-pink-300"
                        : "bg-white/5 border-white/10 hover:bg-white/10"
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            {/* Rating */}
            <div>
              <label className="text-xs font-bold uppercase tracking-widest text-white/40 mb-2 block">
                Rating: {form.rating}/10
              </label>
              <input
                type="range"
                min={1}
                max={10}
                value={form.rating}
                onChange={(e) => setForm({ ...form, rating: +e.target.value })}
                className="w-full accent-pink-500"
              />
              <div className="flex justify-between text-xs text-white/30 mt-1">
                <span>1 — tragedy</span>
                <span>10 — transcendence</span>
              </div>
            </div>

            {/* Notes */}
            <div>
              <label className="text-xs font-bold uppercase tracking-widest text-white/40 mb-2 block">Notes (optional)</label>
              <textarea
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                placeholder="What happened? Diet changes? Stress? The gas station sushi?"
                className="w-full bg-black/30 rounded-xl border border-white/10 p-3 text-sm text-white placeholder-white/30 resize-none focus:outline-none focus:border-pink-500/50"
                rows={2}
              />
            </div>

            <button
              onClick={submit}
              className="w-full py-3 rounded-xl bg-pink-500 text-white font-bold hover:bg-pink-400 transition-colors"
            >
              Save entry
            </button>
          </div>
        </div>
      )}

      {/* Log History */}
      <div>
        <h2 className="text-lg font-bold mb-4">History</h2>
        <div className="space-y-3">
          {entries.map((e) => {
            const b = bristolOptions.find((b) => b.type === e.type);
            return (
              <div key={e.id} className="p-4 rounded-xl bg-white/5 border border-white/10 flex gap-4 items-start">
                <div className="text-2xl">{b?.emoji}</div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium">{e.date} at {e.time}</span>
                    <span className="text-pink-400 font-bold text-sm">{e.rating}/10</span>
                  </div>
                  <div className="text-xs text-white/40">
                    {b?.label} · {e.color} · {e.duration}
                    {e.notes && ` · "${e.notes}"`}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
