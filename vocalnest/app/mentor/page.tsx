"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Mic, Volume2, Send, Wind } from "lucide-react";

const RESPONSES: Record<string, string> = {
  anxious: "It's okay to feel anxious. Let's take a slow breath in... and out. You're safe here.",
  focus: "Try the 4-7-8 breathing. In for 4, hold for 7, out for 8. You can do this.",
  good: "Here's something good: You took a step forward today. I'm proud of you.",
};

type Message = { role: "user" | "assistant"; text: string };

export default function MentorPage() {
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", text: "Hello, I'm your voice mentor. How are you feeling today?" },
  ]);
  const [input, setInput] = useState("");
  const [calmMode, setCalmMode] = useState(false);

  function speak(text: string) {
    const u = new SpeechSynthesisUtterance(text);
    u.rate = 0.95;
    u.pitch = 1;
    u.lang = "en-US";
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  }

  function handleSend(text?: string) {
    const content = (text ?? input).trim();
    if (!content) return;
    setMessages((m) => [...m, { role: "user", text: content }]);
    setInput("");
    const lower = content.toLowerCase();
    let reply = "I'm here with you. You're doing great.";
    if (lower.includes("anxious")) reply = RESPONSES.anxious;
    else if (lower.includes("focus")) reply = RESPONSES.focus;
    else if (lower.includes("good")) reply = RESPONSES.good;
    setTimeout(() => {
      setMessages((m) => [...m, { role: "assistant", text: reply }]);
      speak(reply);
    }, 300);
  }

  function startListening() {
    const AnyRecognition: any =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!AnyRecognition) return alert("Speech Recognition not supported in this browser.");
    const recognition = new AnyRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.onresult = (e: any) => {
      const transcript = e.results?.[0]?.[0]?.transcript || "";
      handleSend(transcript);
    };
    recognition.onerror = () => {};
    recognition.start();
  }

  return (
    <div className="space-y-6">
      <motion.h1
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-2xl sm:text-3xl font-bold text-emerald-700"
      >
        AI Voice Mentor
      </motion.h1>

      <div className="card space-y-4">
        <div className="h-64 overflow-y-auto space-y-3 pr-2" role="log" aria-live="polite">
          {messages.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              className={
                m.role === "assistant"
                  ? "bg-emerald-50 border border-emerald-100 text-emerald-900 px-4 py-3 rounded-2xl w-fit max-w-[85%]"
                  : "bg-white border border-gray-100 text-gray-800 px-4 py-3 rounded-2xl ml-auto w-fit max-w-[85%]"
              }
            >
              {m.text}
            </motion.div>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button onClick={() => speak(messages.filter(m=>m.role==='assistant').slice(-1)[0]?.text || "")}
            aria-label="Speak last message">
            <span className="inline-flex items-center gap-2"><Volume2 className="w-4 h-4"/> Speak</span>
          </button>
          <button onClick={startListening} aria-label="Start listening">
            <span className="inline-flex items-center gap-2"><Mic className="w-4 h-4"/> Listen</span>
          </button>
          <button onClick={() => setCalmMode((v) => !v)} aria-label="Toggle Calm Mode">
            <span className="inline-flex items-center gap-2"><Wind className="w-4 h-4"/> Calm Mode</span>
          </button>
        </div>

        <div className="flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type how you feel..."
            className="flex-1 rounded-xl border border-emerald-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-400"
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSend();
            }}
          />
          <button onClick={() => handleSend()} aria-label="Send">
            <span className="inline-flex items-center gap-2"><Send className="w-4 h-4"/> Send</span>
          </button>
        </div>

        {calmMode && <CalmBreathing />}
      </div>
    </div>
  );
}

function CalmBreathing() {
  return (
    <div className="mt-2">
      <p className="text-gray-700 mb-2">Breathe with the circle. Inhale as it grows, exhale as it shrinks.</p>
      <motion.div
        aria-label="Breathing guide"
        className="mx-auto bg-emerald-100 rounded-full"
        style={{ width: 120, height: 120 }}
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}


