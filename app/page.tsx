"use client";
import { useState, useEffect, useRef } from "react";

const SONGS = [
  { icon: "🐑", title: "Baa Baa Black Sheep", age: "Ages 2–4", duration: "1:30" },
  { icon: "⭐", title: "Twinkle Twinkle", age: "Ages 2–5", duration: "1:15" },
  { icon: "🦆", title: "Five Little Ducks", age: "Ages 3–6", duration: "2:00" },
  { icon: "🚌", title: "Wheels on the Bus", age: "Ages 2–5", duration: "1:45" },
  { icon: "🌈", title: "Rainbow Colors", age: "Ages 4–7", duration: "2:10" },
  { icon: "🐸", title: "Jump Like a Frog", age: "Ages 5–8", duration: "1:55" },
];

const CARDS = [
  { icon: "📚", title: "Reading & Stories", desc: "Magical tales and interactive reading adventures.", bg: "from-yellow-200 to-yellow-300" },
  { icon: "🔢", title: "Math & Numbers", desc: "Fun games that turn counting into exciting challenges.", bg: "from-green-200 to-green-300" },
  { icon: "🎵", title: "Songs & Rhymes", desc: "Hundreds of singalong songs — nursery rhymes to dance hits!", bg: "from-sky-200 to-sky-300" },
  { icon: "🎨", title: "Art & Creativity", desc: "Draw, color, and create masterpieces with digital tools.", bg: "from-purple-200 to-purple-300" },
  { icon: "🌍", title: "Science & Nature", desc: "Explore animals, planets, and the wonders of our world.", bg: "from-red-200 to-red-300" },
  { icon: "🧩", title: "Puzzles & Games", desc: "Brain-building games that are seriously addictive fun.", bg: "from-orange-200 to-orange-300" },
];

const AGE_GROUPS = [
  { emoji: "🐣", label: "2–4" },
  { emoji: "🦋", label: "5–7" },
  { emoji: "🦁", label: "8–10" },
  { emoji: "🚀", label: "11–13" },
];

const PRESETS = [15, 30, 45, 60];

export default function Home() {
  const [selectedAge, setSelectedAge] = useState<string | null>(null);
  const [timerMins, setTimerMins] = useState(30);
  const [remaining, setRemaining] = useState(30 * 60);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const total = timerMins * 60;
  const progress = remaining / total;
  const circumference = 2 * Math.PI * 55;
  const offset = circumference * (1 - progress);

  const fmt = (s: number) =>
    `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setRemaining((r) => {
          if (r <= 1) {
            clearInterval(intervalRef.current!);
            setRunning(false);
            alert("⏰ Time's up! Great job today! 🌟");
            return 0;
          }
          return r - 1;
        });
      }, 1000);
    } else {
      clearInterval(intervalRef.current!);
    }
    return () => clearInterval(intervalRef.current!);
  }, [running]);

  const setTimer = (mins: number) => {
    setRunning(false);
    setTimerMins(mins);
    setRemaining(mins * 60);
  };

  const stopTimer = () => {
    setRunning(false);
    setRemaining(timerMins * 60);
  };

  const ringColor = remaining < 60 ? "#FF6B6B" : remaining < 300 ? "#FF9F43" : "#FFD93D";

  return (
    <main className="min-h-screen font-sans overflow-x-hidden" style={{ fontFamily: "'Nunito', sans-serif" }}>
      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fredoka+One&family=Nunito:wght@400;600;700;800&display=swap');
        .fredoka { font-family: 'Fredoka One', cursive; }
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-16px)} }
        @keyframes pop { from{transform:scale(0) rotate(-5deg);opacity:0} to{transform:scale(1) rotate(0);opacity:1} }
        .float { animation: float 5s ease-in-out infinite; }
        .pop { animation: pop .6s cubic-bezier(.175,.885,.32,1.275) both; }
      `}</style>

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4 py-16"
        style={{ background: "linear-gradient(160deg,#a8edff 0%,#c3f7d4 50%,#ffe8a8 100%)" }}>
        {/* blobs */}
        <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full opacity-40 float" style={{ background: "#FFD93D", animationDelay: "0s" }} />
        <div className="absolute -bottom-10 -right-10 w-48 h-48 rounded-full opacity-40 float" style={{ background: "#FF6B6B", animationDelay: "1.5s" }} />
        <div className="absolute top-1/4 right-12 w-36 h-36 rounded-full opacity-30 float" style={{ background: "#C77DFF", animationDelay: "3s" }} />

        <h1 className="fredoka pop text-7xl md:text-8xl text-gray-800 z-10 text-center"
          style={{ textShadow: "4px 4px 0 #FFD93D, 8px 8px 0 rgba(0,0,0,.07)" }}>
          Kid<span className="text-red-400">Space</span> 🌈
        </h1>
        <p className="z-10 text-xl font-bold text-gray-600 mt-2 mb-8 text-center">
          Learn, Sing & Grow — the magical world made just for kids! ✨
        </p>

        {/* Age Picker */}
        <div className="z-10 bg-white/70 backdrop-blur-md rounded-3xl p-6 shadow-xl max-w-md w-full text-center">
          <h3 className="fredoka text-xl text-gray-800 mb-4">🎂 How old are you?</h3>
          <div className="flex gap-3 justify-center flex-wrap mb-5">
            {AGE_GROUPS.map((a) => (
              <button key={a.label}
                onClick={() => setSelectedAge(a.label)}
                className={`flex flex-col items-center px-4 py-2 rounded-xl border-2 font-bold text-lg transition-all duration-200
                  ${selectedAge === a.label ? "border-red-400 bg-red-50 scale-105 shadow-md" : "border-gray-200 bg-white hover:scale-105 hover:shadow-md"}`}>
                <span className="text-3xl">{a.emoji}</span>
                {a.label}
              </button>
            ))}
          </div>
          <button
            onClick={() => selectedAge && alert(`🎉 Welcome! Loading world for age ${selectedAge}...`)}
            className="fredoka text-xl text-white px-8 py-3 rounded-full transition-all duration-200 hover:scale-105 hover:shadow-lg"
            style={{ background: "linear-gradient(135deg,#FF6B6B,#FF9F43)", boxShadow: "0 6px 20px rgba(255,107,107,.4)" }}>
            Let&apos;s Go! 🎉
          </button>
        </div>
      </section>

      {/* ── WHAT'S INSIDE ── */}
      <section className="max-w-5xl mx-auto px-4 py-20">
        <h2 className="fredoka text-4xl md:text-5xl text-center text-gray-800 mb-12">
          What&apos;s Inside <span className="text-red-400">KidSpace?</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {CARDS.map((c) => (
            <div key={c.title}
              className={`bg-gradient-to-br ${c.bg} rounded-3xl p-6 text-center cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:shadow-xl`}>
              <span className="text-5xl block mb-3">{c.icon}</span>
              <h3 className="fredoka text-xl text-gray-800 mb-2">{c.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── SONGS ── */}
      <section className="py-16 px-4" style={{ background: "linear-gradient(135deg,#fff0f8,#ffe8ff)" }}>
        <div className="max-w-5xl mx-auto">
          <h2 className="fredoka text-4xl text-center text-gray-800 mb-8">🎵 Now <span className="text-red-400">Playing</span></h2>
          <div className="flex gap-4 overflow-x-auto pb-4">
            {SONGS.map((s) => (
              <div key={s.title}
                className="flex-shrink-0 bg-white rounded-2xl p-4 shadow-md flex items-center gap-3 min-w-[210px] cursor-pointer border-2 border-transparent hover:border-purple-400 hover:-translate-y-1 transition-all duration-200">
                <span className="text-4xl">{s.icon}</span>
                <div className="flex-1">
                  <h4 className="fredoka text-base text-gray-800">{s.title}</h4>
                  <p className="text-xs text-gray-400 mt-1">{s.age} · {s.duration}</p>
                </div>
                <button className="w-9 h-9 rounded-full text-white text-sm flex items-center justify-center flex-shrink-0 hover:scale-110 transition-transform"
                  style={{ background: "#C77DFF" }}>▶</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PARENT TIMER ── */}
      <section className="py-20 px-4" style={{ background: "linear-gradient(135deg,#2D2D2D,#3d3d3d)" }}>
        <div className="max-w-4xl mx-auto flex flex-wrap gap-12 items-center justify-center">
          {/* Text */}
          <div className="flex-1 min-w-[260px] text-white">
            <h2 className="fredoka text-4xl md:text-5xl leading-tight mb-4">
              ⏱ Parent <span className="text-yellow-300">Timer Control</span>
            </h2>
            <p className="text-gray-300 leading-relaxed mb-6">
              Set screen time limits and KidSpace will gently pause when time&apos;s up — keeping screen time healthy and worry-free.
            </p>
            {[
              { color: "#6BCB77", text: "Custom session lengths" },
              { color: "#5BC8F5", text: "Friendly countdown alerts" },
              { color: "#FFD93D", text: "Daily time budgets per child" },
              { color: "#C77DFF", text: "Password-protected parent settings" },
              { color: "#FF6B6B", text: "Weekly usage reports" },
            ].map((f) => (
              <div key={f.text} className="flex items-center gap-3 mb-2">
                <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: f.color }} />
                <span className="text-gray-200 font-semibold text-sm">{f.text}</span>
              </div>
            ))}
          </div>

          {/* Timer Widget */}
          <div className="rounded-3xl p-6 text-center min-w-[240px]"
            style={{ background: "rgba(255,255,255,.07)", border: "1px solid rgba(255,255,255,.15)" }}>
            {/* Ring */}
            <div className="relative w-32 h-32 mx-auto mb-2">
              <svg className="rotate-[-90deg]" width="128" height="128" viewBox="0 0 130 130">
                <circle cx="65" cy="65" r="55" fill="none" stroke="rgba(255,255,255,.1)" strokeWidth="10" />
                <circle cx="65" cy="65" r="55" fill="none" stroke={ringColor} strokeWidth="10"
                  strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={offset}
                  style={{ transition: "stroke-dashoffset 1s linear" }} />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center fredoka text-2xl" style={{ color: ringColor }}>
                {fmt(remaining)}
              </div>
            </div>
            <p className="text-gray-400 text-xs mb-4">Session Timer</p>

            <div className="flex gap-2 justify-center mb-4">
              <button onClick={() => setRunning(true)}
                className="fredoka px-4 py-2 rounded-full text-white text-sm transition-all hover:scale-105"
                style={{ background: "#6BCB77" }}>▶ Start</button>
              <button onClick={stopTimer}
                className="fredoka px-4 py-2 rounded-full text-white text-sm transition-all hover:scale-105"
                style={{ background: "#FF6B6B" }}>⏹ Stop</button>
            </div>

            <div className="flex gap-2 justify-center flex-wrap">
              {PRESETS.map((m) => (
                <button key={m} onClick={() => setTimer(m)}
                  className="text-xs font-bold px-3 py-1 rounded-full transition-all hover:scale-105"
                  style={{ background: "rgba(255,255,255,.1)", border: "1px solid rgba(255,255,255,.2)", color: "#ddd" }}>
                  {m < 60 ? `${m} min` : "1 hr"}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-gray-900 text-gray-400 text-center py-8">
        <p>Made with <span className="text-red-400">♥</span> for little explorers everywhere · KidSpace © 2026</p>
        <p className="text-xs mt-1">Safe · Ad-free · Parent-approved</p>
      </footer>
    </main>
  );
}