"use client";

import { notFound } from "next/navigation";
import { use } from "react";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

const ALLOWED = ["puzzle", "memory", "focus"] as const;
type GameKey = (typeof ALLOWED)[number];

export default function GamePage({ params }: { params: Promise<{ game: string }> }) {
  // ✅ Properly unwrap the promise using React.use()
  const { game } = use(params);
  const key = game as GameKey;

  if (!ALLOWED.includes(key)) return notFound();

  return (
    <div className="p-6 space-y-4">
      <motion.h1
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="text-3xl font-bold text-emerald-700 capitalize"
      >
        {key} Game
      </motion.h1>

      {key === "memory" && <MemoryGame />}
      {key === "puzzle" && <ComingSoon name="Puzzle" />}
      {key === "focus" && <ComingSoon name="Focus" />}
    </div>
  );
}

// 🧩 Placeholder for other games
function ComingSoon({ name }: { name: string }) {
  return (
    <div className="card p-6 bg-emerald-50 border border-emerald-200 rounded-xl text-lg text-gray-700 text-center shadow-sm">
      <p>🎮 {name} Game — coming soon!</p>
    </div>
  );
}

// 🧠 MEMORY GAME
function MemoryGame() {
  const [cards, setCards] = useState<
    { id: number; emoji: string; flipped: boolean; matched: boolean }[]
  >([]);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [score, setScore] = useState(0);
  const [time, setTime] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  const EMOJIS = ["🐶", "🐱", "🐭", "🐹", "🦊", "🐻", "🐼", "🐸"];

  // Initialize cards
  useEffect(() => {
    const duplicated = [...EMOJIS, ...EMOJIS]
      .sort(() => Math.random() - 0.5)
      .map((emoji, id) => ({ id, emoji, flipped: false, matched: false }));
    setCards(duplicated);
    setScore(0);
    setTime(0);
    setGameOver(false);
  }, []);

  // Timer
  useEffect(() => {
    if (gameOver) return;
    const timer = setInterval(() => setTime((t) => t + 1), 1000);
    return () => clearInterval(timer);
  }, [gameOver]);

  function flipCard(id: number) {
    const newCards = [...cards];
    const card = newCards.find((c) => c.id === id);
    if (!card || card.flipped || card.matched || flipped.length === 2) return;

    card.flipped = true;
    const newFlipped = [...flipped, id];
    setFlipped(newFlipped);
    setCards(newCards);

    if (newFlipped.length === 2) {
      setTimeout(() => checkMatch(newFlipped), 600);
    }
  }

  function checkMatch([firstId, secondId]: number[]) {
    const newCards = [...cards];
    const first = newCards.find((c) => c.id === firstId);
    const second = newCards.find((c) => c.id === secondId);

    if (first && second && first.emoji === second.emoji) {
      first.matched = true;
      second.matched = true;
      setScore((s) => s + 10);
    } else {
      first!.flipped = false;
      second!.flipped = false;
    }

    setFlipped([]);
    setCards(newCards);

    const allMatched = newCards.every((c) => c.matched);
    if (allMatched) setGameOver(true);
  }

  function restartGame() {
    const duplicated = [...EMOJIS, ...EMOJIS]
      .sort(() => Math.random() - 0.5)
      .map((emoji, id) => ({ id, emoji, flipped: false, matched: false }));
    setCards(duplicated);
    setFlipped([]);
    setScore(0);
    setTime(0);
    setGameOver(false);
  }

  return (
    <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6 space-y-4 shadow-sm">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-emerald-700">🧠 Memory Match</h2>
        <div className="flex gap-4 text-gray-600">
          <p>
            Score: <span className="font-semibold text-emerald-700">{score}</span>
          </p>
          <p>
            Time: <span className="font-semibold text-emerald-700">{time}s</span>
          </p>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-3 justify-items-center">
        {cards.map((card) => (
          <motion.button
            key={card.id}
            onClick={() => flipCard(card.id)}
            className={`h-20 w-20 text-2xl rounded-xl flex items-center justify-center font-bold
              ${
                card.matched
                  ? "bg-emerald-300"
                  : card.flipped
                  ? "bg-white"
                  : "bg-emerald-200"
              }
              transition-all shadow-sm hover:shadow-md`}
            whileTap={{ scale: 0.9 }}
          >
            {card.flipped || card.matched ? card.emoji : "❓"}
          </motion.button>
        ))}
      </div>

      {gameOver && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center mt-4 space-y-2"
        >
          <p className="text-emerald-700 font-semibold text-lg">
            🎉 Great job! You matched all pairs!
          </p>
          <p className="text-gray-700">
            Final Score: {score} | Time: {time}s
          </p>
          <button
            onClick={restartGame}
            className="bg-emerald-600 text-white px-4 py-2 rounded-xl hover:bg-emerald-700 mt-2"
          >
            🔁 Play Again
          </button>
        </motion.div>
      )}
    </div>
  );
}
