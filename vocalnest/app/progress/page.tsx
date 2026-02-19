"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Award, Flame, RefreshCw, Trophy, Star } from "lucide-react";
import { useProgress } from "@/lib/useProgress";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

function ProgressRing({ value }: { value: number }) {
  const clamped = Math.max(0, Math.min(100, value || 0));
  return (
    <div className="relative w-16 h-16" aria-label={`Progress ${Math.round(clamped)} percent`}>
      <svg viewBox="0 0 36 36" className="w-16 h-16">
        <path className="text-emerald-100" strokeWidth="3" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"/>
        <motion.path
          className="text-emerald-500"
          strokeWidth="3"
          strokeLinecap="round"
          stroke="currentColor"
          fill="none"
          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: clamped / 100 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center text-xs text-emerald-700 font-semibold">{Math.round(clamped)}%</div>
    </div>
  );
}

export default function ProgressPage() {
  const { progress, reset } = useProgress();
  const [streak, setStreak] = useState(1);

  // Streak handling via localStorage
  useEffect(() => {
    try {
      const today = new Date();
      const keyDate = "vocalnest_lastVisitedDate";
      const keyStreak = "vocalnest_streak";
      const rawDate = localStorage.getItem(keyDate);
      const rawStreak = localStorage.getItem(keyStreak);
      const prev = rawDate ? new Date(rawDate) : null;
      const prevStreak = rawStreak ? parseInt(rawStreak, 10) : 0;

      let nextStreak = 1;
      if (prev) {
        const diffDays = Math.floor((+today - +prev) / (1000 * 60 * 60 * 24));
        if (diffDays === 0) nextStreak = prevStreak || 1; // same day, keep
        else if (diffDays === 1) nextStreak = (prevStreak || 0) + 1; // consecutive
        else nextStreak = 1; // broken streak
      }

      setStreak(nextStreak);
      localStorage.setItem(keyDate, today.toISOString());
      localStorage.setItem(keyStreak, String(nextStreak));
    } catch {}
  }, []);

  const metrics = [
    {
      key: "reading" as const,
      title: "Reading Progress",
      score: progress.readingScore ?? 0,
      level: progress.level_reading ?? 1,
      caption: "Consistency builds confidence",
    },
    {
      key: "writing" as const,
      title: "Writing Progress",
      score: progress.writingScore ?? ((progress.attempts_writing ?? 0) > 0 ? Math.min(100, (progress.attempts_writing ?? 0) * 10) : 0),
      level: progress.level_writing ?? 1,
      caption: "Practice grows your voice",
    },
    {
      key: "memory" as const,
      title: "Memory Progress",
      score: progress.memoryScore ?? 0,
      level: progress.level_memory ?? 1,
      caption: "Remember more each day",
    },
    {
      key: "emotion" as const,
      title: "Emotion Progress",
      score: progress.emotionScore ?? 0,
      level: progress.level_emotion ?? 1,
      caption: "Understanding brings calm",
    },
  ];

  const avg = useMemo(() => {
    const vals = metrics.map((m) => m.score || 0);
    return vals.reduce((a, b) => a + b, 0) / vals.length;
  }, [metrics]);

  const message = avg > 80
    ? "Outstanding! You’re mastering your skills 🏆"
    : avg > 50
      ? "You’re making great progress! 🌟"
      : "Keep going, every small step matters 💚";

  const chartData = [
    { name: "Reading", value: progress.readingScore ?? 0, fill: "#34d399" },
    { name: "Writing", value: progress.writingScore ?? Math.min(100, (progress.attempts_writing ?? 0) * 10), fill: "#60a5fa" },
    { name: "Memory", value: progress.memoryScore ?? 0, fill: "#f472b6" },
    { name: "Emotion", value: progress.emotionScore ?? 0, fill: "#f59e0b" },
  ];

  function handleReset() {
    if (!confirm("Reset all progress?")) return;
    try {
      localStorage.removeItem("vocalnest_progress");
      localStorage.removeItem("vocalnest_lastVisitedDate");
      localStorage.removeItem("vocalnest_streak");
    } catch {}
    reset();
    const u = new SpeechSynthesisUtterance("Progress reset. Let's start fresh!");
    u.rate = 0.95; u.lang = "en-US";
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  }

  return (
    <div className="space-y-8">
      <motion.h1
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-2xl sm:text-3xl font-bold text-emerald-700"
      >
        📈 Your Learning Journey
      </motion.h1>

      {/* Score Summary Cards */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
      >
        {metrics.map((m, i) => (
          <motion.div
            key={m.key}
            initial={{ y: 8, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.05 * i }}
            className="card bg-white/85"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-gray-800">{m.title}</h3>
                <p className="text-sm text-gray-600">Level {m.level}</p>
              </div>
              <ProgressRing value={m.score} />
            </div>
            <p className="mt-3 text-sm text-gray-600">{m.caption}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Streak Tracker */}
      <div className="card flex items-center gap-3">
        <Flame className="text-amber-500" />
        <div>
          <p className="font-semibold text-gray-800">Learning Streak</p>
          <p className="text-sm text-gray-600">You’ve practiced {streak} day{streak === 1 ? "" : "s"} in a row!</p>
        </div>
      </div>

      {/* Badge Collection */}
      <div className="card">
        <p className="font-semibold text-gray-800 mb-3">Badges</p>
        {(progress.badges ?? []).length === 0 ? (
          <p className="text-sm text-gray-600">No badges yet — start learning to unlock rewards!</p>
        ) : (
          <div className="flex flex-wrap gap-3">
            {(progress.badges ?? []).map((b, idx) => (
              <motion.div
                key={`${b}-${idx}`}
                whileHover={{ scale: 1.05, rotate: 0.5 }}
                className="px-3 py-2 rounded-2xl bg-emerald-100 text-emerald-800 shadow-sm"
                aria-label={b}
              >
                <span className="mr-1">{b.split(" ")[0]}</span>
                <span className="font-medium">{b.replace(/^\S+\s/, "")}</span>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* XP Overview Chart */}
      <div className="card">
        <p className="font-semibold text-gray-800 mb-3">XP Overview</p>
        <div className="w-full h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 8, right: 16, left: 0, bottom: 8 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="name" tick={{ fill: "#4b5563" }} />
              <YAxis tick={{ fill: "#4b5563" }} domain={[0, 100]} />
              <Tooltip cursor={{ fill: "#f9fafb" }} />
              <Bar dataKey="value">
                {chartData.map((entry, index) => (
                  <motion.rect
                    key={`bar-${index}`}
                    width={0}
                    animate={{ height: undefined }}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Motivational Message + Reset */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="card flex items-center gap-3 w-full sm:w-auto">
          {avg > 80 ? <Trophy className="text-amber-500"/> : avg > 50 ? <Star className="text-emerald-500"/> : <Award className="text-sky-500"/>}
          <p className="text-gray-800">{message}</p>
        </div>

        <button onClick={handleReset} className="inline-flex items-center gap-2" aria-label="Reset Progress">
          <RefreshCw className="w-4 h-4"/> Reset Progress
        </button>
      </div>
    </div>
  );
}


