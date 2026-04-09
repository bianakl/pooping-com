"use client";

import { useState } from "react";
import Link from "next/link";

const quizQuestions = [
  {
    q: "How long do you usually spend on the toilet?",
    options: ["Under 2 min (speedrunner)", "5–10 min (healthy)", "15+ min (this is my office)", "I bring a snack (legend)"],
  },
  {
    q: "What do you do on the toilet?",
    options: ["Scroll Instagram", "Read a book/article", "Stare at the wall (meditate)", "Play mobile games"],
  },
  {
    q: "How do you feel after a great poop?",
    options: ["Reborn. A new person.", "Relieved, nothing more", "I rate it out of 10", "I text someone about it"],
  },
];

const results = [
  { title: "The Philosopher", emoji: "🧠", desc: "You treat the toilet as sacred space. You probably have deep thoughts in there and emerge slightly wiser each time." },
  { title: "The Speedrunner", emoji: "⚡", desc: "In and out. No nonsense. You respect your gut and your time. Type A, but make it sanitary." },
  { title: "The Connoisseur", emoji: "🍷", desc: "You know a good one when you have one. You probably rate them. This is not a problem. This is self-awareness." },
  { title: "The Social Media Sufferer", emoji: "📱", desc: "Your legs go numb but the feed keeps scrolling. You've spent cumulative weeks on the toilet just doomscrolling. We don't judge." },
];

const horoscopes = [
  { sign: "♈ Aries", text: "You will have an urgent, powerful poop this week. It will feel like a victory. It is." },
  { sign: "♉ Taurus", text: "Slow and steady wins the race. Your poop will take its time this week but it will be worth the wait." },
  { sign: "♊ Gemini", text: "Two poops today. One will be good. One will be suspicious. The universe is balanced." },
  { sign: "♋ Cancer", text: "You will feel emotionally connected to this week's bathroom visit. That's normal. You're a Cancer." },
  { sign: "♌ Leo", text: "Your poop will demand an audience. You will tell at least one person about it unprompted." },
  { sign: "♍ Virgo", text: "Type 4 on the Bristol chart. You've been eating right. You deserve this." },
  { sign: "♎ Libra", text: "You will debate whether to poop now or later for 45 minutes before deciding now." },
  { sign: "♏ Scorpio", text: "Dark. Mysterious. No one must know what happened in there." },
  { sign: "♐ Sagittarius", text: "You will poop somewhere unexpected this week. An adventure. A story to tell." },
  { sign: "♑ Capricorn", text: "You have scheduled your poop for 7:43am. It will arrive at 7:43am. You are extraordinary." },
  { sign: "♒ Aquarius", text: "You will poop and simultaneously have your best idea of the month. Write it down." },
  { sign: "♓ Pisces", text: "You will zone out on the toilet for so long that when you return, you feel like you traveled." },
];

export default function FunnyPage() {
  const [quizAnswers, setQuizAnswers] = useState<number[]>([]);
  const [showResult, setShowResult] = useState(false);

  function selectAnswer(qi: number, oi: number) {
    const updated = [...quizAnswers];
    updated[qi] = oi;
    setQuizAnswers(updated);
    if (updated.filter((a) => a !== undefined).length === quizQuestions.length) {
      setShowResult(true);
    }
  }

  const result = results[quizAnswers[0] % results.length] ?? results[0];

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="mb-12">
        <p className="text-xs font-bold uppercase tracking-widest text-yellow-400 mb-2">Poop Humor</p>
        <h1 className="text-4xl font-black mb-3">We go there. 😂</h1>
        <p className="text-white/50 text-lg">Quizzes, horoscopes, and bathroom humor for people who know it's funny.</p>
      </div>

      {/* Quiz */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold mb-1">What type of pooper are you?</h2>
        <p className="text-white/40 text-sm mb-6">Answer 3 questions. Find out the truth.</p>

        {!showResult ? (
          <div className="space-y-6">
            {quizQuestions.map((q, qi) => (
              <div key={qi} className="p-5 rounded-2xl bg-white/5 border border-white/10">
                <p className="font-semibold mb-3 text-sm">{q.q}</p>
                <div className="grid sm:grid-cols-2 gap-2">
                  {q.options.map((opt, oi) => (
                    <button
                      key={oi}
                      onClick={() => selectAnswer(qi, oi)}
                      className={`p-3 rounded-xl text-sm text-left transition-colors border ${
                        quizAnswers[qi] === oi
                          ? "bg-yellow-500/20 border-yellow-500/50 text-yellow-300"
                          : "bg-white/5 border-white/10 hover:bg-white/10"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-8 rounded-2xl bg-yellow-500/10 border border-yellow-500/20 text-center">
            <div className="text-6xl mb-4">{result.emoji}</div>
            <h3 className="text-2xl font-black text-yellow-400 mb-2">{result.title}</h3>
            <p className="text-white/70 mb-6">{result.desc}</p>
            <button
              onClick={() => { setQuizAnswers([]); setShowResult(false); }}
              className="px-5 py-2 rounded-full bg-yellow-500 text-black font-bold text-sm hover:bg-yellow-400 transition-colors"
            >
              Try again
            </button>
          </div>
        )}
      </section>

      {/* Poop Horoscopes */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold mb-1">Poop Horoscopes</h2>
        <p className="text-white/40 text-sm mb-6">The cosmos has consulted your colon. Here is what they found.</p>
        <div className="grid sm:grid-cols-2 gap-3">
          {horoscopes.map((h) => (
            <div key={h.sign} className="p-4 rounded-xl bg-white/5 border border-white/10">
              <div className="font-bold text-yellow-400 text-sm mb-1">{h.sign}</div>
              <div className="text-xs text-white/60 leading-relaxed">{h.text}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Poop-O-Meter */}
      <section className="mb-16 p-6 rounded-2xl bg-white/5 border border-white/10">
        <h2 className="text-2xl font-bold mb-1">The Poop-O-Meter</h2>
        <p className="text-white/40 text-sm mb-6">Rate your most recent experience.</p>
        <div className="flex gap-2 justify-center flex-wrap">
          {[1,2,3,4,5,6,7,8,9,10].map((n) => (
            <button
              key={n}
              className="w-12 h-12 rounded-xl bg-white/10 hover:bg-amber-500/30 hover:border-amber-500/50 border border-white/10 font-bold text-sm transition-colors"
            >
              {n}
            </button>
          ))}
        </div>
        <p className="text-center text-white/30 text-xs mt-4">1 = tragedy · 10 = transcendence</p>
      </section>

      {/* Shitter of the Week */}
      <section className="p-6 rounded-2xl bg-gradient-to-br from-yellow-500/20 to-amber-500/10 border border-yellow-500/20">
        <div className="flex items-center gap-3 mb-4">
          <div className="text-3xl">🏆</div>
          <div>
            <h2 className="text-xl font-black text-yellow-400">Shitter of the Week</h2>
            <p className="text-xs text-white/40">Community-voted. Deeply unhinged.</p>
          </div>
        </div>
        <div className="p-4 rounded-xl bg-black/30 text-sm text-white/70 leading-relaxed italic mb-4">
          &ldquo;I was on a first date at a nice restaurant and had to excuse myself for what I can only describe as a spiritual emergency. I was in there for 22 minutes. She was still at the table when I returned. Reader, I married her.&rdquo;
        </div>
        <div className="flex items-center justify-between text-xs text-white/40">
          <span>— Anonymous, winner of Week 14</span>
          <Link href="/community" className="text-yellow-400 hover:text-yellow-300">Submit yours →</Link>
        </div>
      </section>
    </div>
  );
}
