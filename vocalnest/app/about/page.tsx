"use client";

import { motion } from "framer-motion";
import { Feather, Sparkles, Library, MicVocal } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="space-y-8">
      <motion.h1
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-2xl sm:text-3xl font-bold text-emerald-700"
      >
        ℹ️ About VocalNest
      </motion.h1>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="card bg-white/85"
      >
        <div className="flex items-start gap-4">
          <motion.div
            animate={{ rotate: [0, 3, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="rounded-xl bg-emerald-100 text-emerald-700 p-3"
          >
            🪶
          </motion.div>
          <div>
            <p className="text-gray-700">
              VocalNest supports neurodiverse learners through voice-based, gamified learning.
              It blends speech technologies, gentle motion, and accessible design to build
              confidence in reading, writing, memory, and emotional understanding.
            </p>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        <div className="card">
          <h2 className="font-semibold text-gray-800 mb-2">M.Tech Project</h2>
          <p className="text-gray-700">
            Developed by <span className="font-medium">[Ahilya Chauhan , Nainshi tikait ]</span>, M.Tech Programming in Data Science project, VIT Vellore.
            Project Title: <span className="font-medium">VocalNest — Empowering Neurodiverse Minds to Learn, Express, and Thrive</span>.
          </p>
        </div>
        <div className="card">
          <h2 className="font-semibold text-gray-800 mb-2">Technology</h2>
          <p className="text-gray-700">
            Next.js 14 (App Router), TypeScript, Tailwind CSS, Framer Motion, Web Speech API
            (Text-to-Speech and Speech Recognition), and localStorage for progress persistence.
          </p>
        </div>
        <div className="card">
          <h2 className="font-semibold text-gray-800 mb-2">Mission</h2>
          <p className="text-gray-700">
            Provide a calm, accessible, and voice-enabled learning environment for autistic learners,
            focusing on confidence, clarity, and consistency.
          </p>
        </div>
        <div className="card">
          <h2 className="font-semibold text-gray-800 mb-2">Research Basis</h2>
          <p className="text-gray-700">
            Inspired by research on multi-sensory learning, structured literacy, and emotion recognition.
            The design emphasizes low-sensory load, high-contrast visuals, and predictable interactions.
          </p>
        </div>
      </div>
    </div>
  );
}


