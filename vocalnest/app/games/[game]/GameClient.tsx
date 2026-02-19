"use client";

import { motion } from "framer-motion";

export const ALLOWED_GAMES = ["puzzle", "memory", "focus"] as const;
export type GameKey = typeof ALLOWED_GAMES[number];

export default function GameClient({ keyName }: { keyName: GameKey }) {
  return (
    <div className="space-y-6">
      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-3xl font-bold text-emerald-700 capitalize"
      >
        {keyName} Game
      </motion.h1>

      {keyName === "puzzle" && <PuzzleGame />}
      {keyName === "memory" && <MemoryGame />}
      {keyName === "focus" && <FocusGame />}
    </div>
  );
}

function PuzzleGame() {
  return (
    <div className="card bg-gradient-to-br from-indigo-50 to-blue-100 p-6">
      <p className="text-gray-700">🧩 Arrange letters to make words (Coming Soon!)</p>
    </div>
  );
}

function MemoryGame() {
  return (
    <div className="card bg-gradient-to-br from-yellow-50 to-orange-100 p-6">
      <p className="text-gray-700">🧠 Match pairs and improve memory (Coming Soon!)</p>
    </div>
  );
}

function FocusGame() {
  return (
    <div className="card bg-gradient-to-br from-green-50 to-lime-100 p-6">
      <p className="text-gray-700">🎯 Stay focused and track moving objects (Coming Soon!)</p>
    </div>
  );
}
