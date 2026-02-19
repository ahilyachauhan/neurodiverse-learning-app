"use client";
import Link from "next/link";

export default function GamesPage() {
  return (
    <div className="p-6 space-y-4">
      <h1 className="text-3xl font-bold text-emerald-700">🎮 Games</h1>
      <div className="space-y-2">
        <Link href="/games/puzzle" className="block text-emerald-600 hover:underline">🧩 Puzzle Game</Link>
        <Link href="/games/memory" className="block text-emerald-600 hover:underline">🧠 Memory Game</Link>
        <Link href="/games/focus" className="block text-emerald-600 hover:underline">🎯 Focus Game</Link>
      </div>
    </div>
  );
}



