"use client";

import { Volume2 } from "lucide-react";

type VoiceButtonProps = {
  text: string;
  label?: string;
};

export default function VoiceButton({ text, label = "Speak" }: VoiceButtonProps) {
  function speak() {
    if (typeof window === "undefined") return;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.95;
    utterance.pitch = 1;
    utterance.lang = "en-US";
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  }

  return (
    <button onClick={speak} aria-label={label} title={label}>
      <span className="inline-flex items-center gap-2">
        <Volume2 className="w-4 h-4" /> {label}
      </span>
    </button>
  );
}


