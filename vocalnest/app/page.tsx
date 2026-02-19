"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Brain, Gamepad2, MessageCircle, BarChart3, BookOpen } from "lucide-react";

export default function Home() {
  const cards = [
    { href: "/learn", title: "Learn", icon: BookOpen, desc: "Reading, writing, memory, and emotion modules." },
    { href: "/games", title: "Games", icon: Gamepad2, desc: "Play calming, skill-building games." },
    { href: "/mentor", title: "Mentor", icon: MessageCircle, desc: "Voice mentor for gentle guidance." },
    { href: "/progress", title: "Progress", icon: BarChart3, desc: "Track improvements over time." },
    { href: "/about", title: "About", icon: Brain, desc: "Project goals and research basis." },
  ];

  return (
    <div className="space-y-8">
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="text-center sm:text-left"
      >
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-emerald-700">
          🪶 VocalNest — Where Every Voice Learns Differently.
        </h1>
        <p className="mt-3 text-gray-600 max-w-2xl">
          A calm, voice-enabled learning space designed for neurodiverse minds.
        </p>
      </motion.section>

      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.15, duration: 0.6 }}
        className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
      >
        {cards.map(({ href, title, icon: Icon, desc }) => (
          <Link key={href} href={href} className="card group focus:outline-none focus:ring-2 focus:ring-emerald-400">
            <div className="flex items-start gap-4">
              <div className="rounded-xl bg-emerald-100 text-emerald-700 p-3">
                <Icon className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800">
                  {title}
                </h3>
                <p className="text-sm text-gray-600 mt-1">
                  {desc}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </motion.section>
    </div>
  );
}
