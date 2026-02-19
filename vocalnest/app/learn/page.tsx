"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { BookOpen, Pencil, Brain, Smile } from "lucide-react";

const modules = [
  { href: "/learn/reading", title: "Reading", desc: "Listen and practice reading.", icon: BookOpen },
  { href: "/learn/writing", title: "Writing", desc: "Write the words you hear.", icon: Pencil },
  { href: "/learn/memory", title: "Memory", desc: "Remember what you see.", icon: Brain },
  { href: "/learn/emotion", title: "Emotion", desc: "Understand feelings.", icon: Smile },
];

export default function LearnPage() {
  return (
    <div className="space-y-6">
      <motion.h1
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-2xl sm:text-3xl font-bold text-emerald-700"
      >
        Learn
      </motion.h1>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2"
      >
        {modules.map(({ href, title, desc, icon: Icon }) => (
          <Link key={href} href={href} className="card focus:outline-none focus:ring-2 focus:ring-emerald-400">
            <div className="flex items-start gap-4">
              <div className="rounded-xl bg-emerald-100 text-emerald-700 p-3">
                <Icon className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
                <p className="text-sm text-gray-600 mt-1">{desc}</p>
              </div>
            </div>
          </Link>
        ))}
      </motion.div>
    </div>
  );
}


