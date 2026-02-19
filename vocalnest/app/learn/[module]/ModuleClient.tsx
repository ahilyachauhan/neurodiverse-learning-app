"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import VoiceButton from "@/components/VoiceButton";
import { useProgress } from "@/lib/useProgress";

export const ALLOWED_MODULES = ["reading", "writing", "memory", "emotion"] as const;
export type ModuleKey = typeof ALLOWED_MODULES[number];

export default function ModuleClient({ keyName }: { keyName: ModuleKey }) {
  return (
    <div className="space-y-6">
      <motion.h1
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-2xl sm:text-3xl font-bold text-emerald-700 capitalize"
      >
        {keyName}
      </motion.h1>
      {keyName === "reading" && <ReadingModule />}
      {keyName === "writing" && <WritingModule />}
      {keyName === "memory" && <MemoryModule />}
      {keyName === "emotion" && <EmotionModule />}
    </div>
  );
}

function ReadingModule() {
  const L1 = [
    "cat", "dog", "sun", "tree", "ball", "fish", "cup", "car", "bird", "moon", "book", "apple", "flower", "rain", "star",
  ];
  const L2 = [
    "The cat is sleeping.",
    "I see the sun.",
    "He has a blue ball.",
    "The bird is flying.",
    "I love reading books.",
    "We play under the tree.",
    "She drinks milk.",
    "It is raining today.",
    "The dog runs fast.",
    "Look at the stars.",
  ];
  const STORY = [
    "It was a sunny day.",
    "Mia and her mom went to the park.",
    "She saw ducks swimming in the pond.",
    "They played on the swings.",
    "They had ice cream and laughed together.",
    "It was a happy day.",
  ];

  const { progress, update, awardBadge } = useProgress();
  const [level, setLevel] = useState(progress.level_reading ?? 1);
  const [current, setCurrent] = useState<string>("");
  const [heard, setHeard] = useState<string>("");
  const [completed, setCompleted] = useState<number>(0);
  const [translate, setTranslate] = useState(false);
  const [storyIndex, setStoryIndex] = useState(0);

  useEffect(() => {
    if (level === 1) setCurrent(L1[Math.floor(Math.random() * L1.length)]);
    if (level === 2) setCurrent(L2[Math.floor(Math.random() * L2.length)]);
    if (level === 3) setCurrent(STORY[storyIndex]);
  }, [level, storyIndex]);

  function speak(text: string, slow = false) {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-US";
    u.rate = slow ? 0.8 : 0.95;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  }

  function recognize(callback: (t: string) => void) {
    const AnyRecognition: any =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!AnyRecognition) return alert("Speech Recognition not supported in this browser.");
    const r = new AnyRecognition();
    r.lang = "en-US";
    r.interimResults = false;
    r.maxAlternatives = 1;
    r.onresult = (e: any) => {
      const t = e.results?.[0]?.[0]?.transcript || "";
      callback(t);
    };
    r.start();
  }

  function similarity(a: string, b: string) {
    const aa = a.toLowerCase().trim();
    const bb = b.toLowerCase().trim();
    const min = Math.min(aa.length, bb.length) || 1;
    let same = 0;
    for (let i = 0; i < min; i++) if (aa[i] === bb[i]) same++;
    return same / Math.max(aa.length, bb.length, 1);
  }

  function onRepeat() {
    recognize((t) => {
      setHeard(t);
      const match = similarity(current, t);
      const ok = level === 1 ? t.toLowerCase() === current.toLowerCase() : match >= 0.7;
      if (ok) {
        setCompleted((c) => c + 1);
        update({ readingScore: Math.min(100, (progress.readingScore ?? 0) + 4) });
        if (navigator?.vibrate) navigator.vibrate(40);
        if (completed + 1 >= 10 && level === 1) {
          setLevel(2);
          update({ level_reading: 2 });
          awardBadge("🎖️ Reading Beginner");
        } else if (completed + 1 >= 10 && level === 2) {
          setLevel(3);
          update({ level_reading: 3 });
        }
      }
    });
  }

  const ProgressRing = ({ value }: { value: number }) => (
    <div className="relative w-14 h-14">
      <svg viewBox="0 0 36 36" className="w-14 h-14">
        <path className="text-emerald-100" strokeWidth="3" stroke="currentColor" fill="none" d="M18 2.0845
              a 15.9155 15.9155 0 0 1 0 31.831
              a 15.9155 15.9155 0 0 1 0 -31.831"/>
        <path className="text-emerald-500" strokeWidth="3" strokeDasharray={`${Math.max(1, Math.min(100, value))}, 100`} strokeLinecap="round" stroke="currentColor" fill="none" d="M18 2.0845
              a 15.9155 15.9155 0 0 1 0 31.831
              a 15.9155 15.9155 0 0 1 0 -31.831"/>
      </svg>
      <div className="absolute inset-0 flex items-center justify-center text-xs text-emerald-700">{Math.round(value)}%</div>
    </div>
  );

  return (
    <div className="card space-y-4 bg-gradient-to-br from-sky-50 to-emerald-50">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button className={level===1?"bg-emerald-600":""} onClick={() => setLevel(1)}>Level 1</button>
          <button className={level===2?"bg-emerald-600":""} onClick={() => setLevel(2)}>Level 2</button>
          <button className={level===3?"bg-emerald-600":""} onClick={() => setLevel(3)}>Level 3</button>
        </div>
        <ProgressRing value={(completed/10)*100} />
      </div>

      {level !== 3 && (
        <p className="text-lg text-gray-700">{current}</p>
      )}

      {level === 3 && (
        <div>
          <p className="text-lg text-gray-700">{current}</p>
          <div className="flex gap-2 mt-2">
            <button onClick={() => setStoryIndex((i)=> Math.min(STORY.length-1, i+1))}>Next Line</button>
            <button onClick={() => speak(STORY.join(" "))}>🔊 Read Story</button>
          </div>
          {storyIndex === STORY.length-1 && (
            <p className="mt-2 text-emerald-700">You finished your first story! 🌟</p>
          )}
        </div>
      )}

      {level !== 3 && (
        <div className="flex flex-wrap gap-3">
          <button onClick={() => speak(current, translate)}>🔊 Listen</button>
          <button onClick={onRepeat}>🎙️ Repeat</button>
          <button onClick={() => setCurrent(level===1? L1[Math.floor(Math.random()*L1.length)] : L2[Math.floor(Math.random()*L2.length)])}>➡️ Next {level===1?"Word":"Sentence"}</button>
          {level===2 && (
            <label className="inline-flex items-center gap-2 text-sm text-gray-700">
              <input type="checkbox" checked={translate} onChange={(e)=> setTranslate(e.target.checked)} />
              Translate (slow)
            </label>
          )}
        </div>
      )}

      {heard && (
        <motion.p initial={{opacity:0}} animate={{opacity:1}} className="text-sm text-gray-600">
          You said: <span className="font-semibold text-gray-800">{heard}</span> {level!==1 && similarity(current, heard)>=0.7 && <span className="ml-2 text-emerald-700">✅ Great pronunciation!</span>}
        </motion.p>
      )}
    </div>
  );
}

function WritingModule() {
  const L1 = [
    "cat", "dog", "sun", "tree", "ball", "fish", "cup", "car", "bird", "moon", "book", "apple", "flower", "rain", "star",
  ];
  const L2 = [
    "The cat is sleeping.",
    "I see the sun.",
    "He has a blue ball.",
    "The bird is flying.",
    "I love reading books.",
    "We play under the tree.",
    "She drinks milk.",
    "It is raining today.",
    "The dog runs fast.",
    "Look at the stars.",
  ];
  const L3 = [
    { s: "The ___ is blue.", opts: ["sky", "cat", "milk"], ans: "sky" },
    { s: "She has a ___ ball.", opts: ["blue", "run", "book"], ans: "blue" },
    { s: "I love to eat ___.", opts: ["apple", "sleep", "tree"], ans: "apple" },
    { s: "It is a ___ day.", opts: ["sunny", "bird", "fast"], ans: "sunny" },
    { s: "The bird can ___ fast.", opts: ["fly", "milk", "blue"], ans: "fly" },
  ];

  const { progress, update, awardBadge } = useProgress();
  const [level, setLevel] = useState(progress.level_writing ?? 1);
  const [prompt, setPrompt] = useState<string>("");
  const [value, setValue] = useState("");
  const [correctCount, setCorrectCount] = useState(0);
  const [l3Index, setL3Index] = useState(0);

  useEffect(() => {
    if (level === 1) setPrompt(L1[Math.floor(Math.random() * L1.length)]);
    if (level === 2) setPrompt(L2[Math.floor(Math.random() * L2.length)]);
  }, [level]);

  function speak(text: string) {
    const u = new SpeechSynthesisUtterance(text);
    u.rate = 0.95; u.lang = "en-US";
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  }

  function similarity(a: string, b: string) {
    const aa = a.toLowerCase().replace(/[^a-z ]/g, "").trim();
    const bb = b.toLowerCase().replace(/[^a-z ]/g, "").trim();
    const min = Math.min(aa.length, bb.length) || 1;
    let same = 0; for (let i=0;i<min;i++) if (aa[i]===bb[i]) same++;
    return same / Math.max(aa.length, bb.length, 1);
  }

  function checkL1L2() {
    const ok = level === 1 ? value.trim().toLowerCase() === prompt : similarity(value, prompt) >= 0.8;
    if (ok) {
      setCorrectCount((c)=> c+1);
      if (navigator?.vibrate) navigator.vibrate(40);
      if (level === 1 && correctCount + 1 >= 5) { setLevel(2); update({ level_writing: 2 }); awardBadge("🥈 Writing Explorer"); }
      if (level === 2 && correctCount + 1 >= 5) { setLevel(3); update({ level_writing: 3 }); }
      update({ attempts_writing: (progress.attempts_writing ?? 0) + 1, writingScore: Math.min(100, (progress.writingScore ?? 0) + 5) });
      setValue("");
      setPrompt(level===1? L1[Math.floor(Math.random()*L1.length)] : L2[Math.floor(Math.random()*L2.length)]);
      speak("Perfect!");
    } else {
      speak("Almost! Try again slowly.");
    }
  }

  function checkL3(choice: string) {
    const cur = L3[l3Index];
    const ok = choice === cur.ans;
    if (ok) {
      setCorrectCount((c)=> c+1);
      if (navigator?.vibrate) navigator.vibrate(30);
      speak("Great job!");
      setL3Index((i)=> (i+1) % L3.length);
    } else {
      speak("Let's try again gently.");
    }
  }

  return (
    <div className="card space-y-4">
      <div className="flex items-center gap-2">
        <button className={level===1?"bg-emerald-600":""} onClick={()=> setLevel(1)}>Level 1</button>
        <button className={level===2?"bg-emerald-600":""} onClick={()=> setLevel(2)}>Level 2</button>
        <button className={level===3?"bg-emerald-600":""} onClick={()=> setLevel(3)}>Level 3</button>
      </div>

      {level !== 3 && (
        <>
          <p className="text-gray-700">Write what you hear:</p>
          <div className="flex flex-wrap gap-3 items-center">
            <VoiceButton text={prompt} label="🔊 Speak" />
            <input value={value} onChange={(e)=> setValue(e.target.value)} className="rounded-xl border border-emerald-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-400" placeholder="Type here" />
            <button onClick={checkL1L2}>Check</button>
          </div>
        </>
      )}

      {level === 3 && (
        <div>
          <p className="text-gray-700 mb-2">Fill in the blank:</p>
          <div className="text-lg text-gray-800 mb-3">{L3[l3Index].s}</div>
          <div className="flex flex-wrap gap-2">
            {L3[l3Index].opts.map((o) => (
              <button key={o} onClick={()=> checkL3(o)}>{o}</button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function MemoryModule() {
  const WORDS = ["cat","dog","sun","tree","ball","fish","cup","car","bird","moon","book","apple","flower","rain","star"];
  const SENTENCES = ["I see the moon.", "The cat drinks milk.", "The boy runs fast."];
  const PAIRS = [
    { e:"🐶", w:"dog" }, { e:"🌞", w:"sun" }, { e:"🍎", w:"apple" }, { e:"🏀", w:"ball" },
    { e:"🌳", w:"tree" }, { e:"☔", w:"rain" }, { e:"⭐", w:"star" }, { e:"🚗", w:"car" },
  ];
  const { progress, update, awardBadge } = useProgress();
  const [level, setLevel] = useState((progress.level_memory ?? 1) as 1 | 2 | 3);
  const [phase, setPhase] = useState<1|2|3>(1);
  const [showWords, setShowWords] = useState<string[]>([]);
  const [typedWords, setTypedWords] = useState<string>("");
  const [accuracy1, setAccuracy1] = useState<number | null>(null);
  const [board, setBoard] = useState<{e:string;w:string; id:number}[]>([]);
  const [revealed, setRevealed] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [feedback2, setFeedback2] = useState("");
  const [sentence, setSentence] = useState<string>("");
  const [response, setResponse] = useState<string>("");
  const [accuracy3, setAccuracy3] = useState<number | null>(null);

  useEffect(() => {
    if (phase === 1) {
      const sample = WORDS.sort(()=> Math.random()-0.5).slice(0, 4);
      setShowWords(sample);
      setAccuracy1(null);
      setTimeout(()=> setShowWords([]), 3000);
    }
    if (phase === 2) {
      const sample = PAIRS.sort(()=> Math.random()-0.5).slice(0, 4);
      const flat = sample.flatMap((p, idx)=> ([{e:p.e, w:p.w, id: idx*2}, {e:p.e, w:p.w, id: idx*2+1}]));
      const shuffled = flat.sort(()=> Math.random()-0.5);
      setBoard(shuffled);
      setRevealed(shuffled.map((_,i)=> i));
      setMatched([]); setFeedback2("");
      setTimeout(()=> setRevealed([]), 4000);
    }
    if (phase === 3) {
      setSentence(SENTENCES[Math.floor(Math.random()*SENTENCES.length)]);
      setAccuracy3(null); setResponse("");
    }
  }, [phase]);

  function sim(a:string,b:string){
    const aa = a.toLowerCase().replace(/[^a-z ]/g,"");
    const bb = b.toLowerCase().replace(/[^a-z ]/g,"");
    const min = Math.min(aa.length, bb.length) || 1; let same=0; for(let i=0;i<min;i++) if(aa[i]===bb[i]) same++; return same/Math.max(aa.length,bb.length,1);
  }

  function submitPhase1(){
    const typed = typedWords.split(/[\,\s]+/).filter(Boolean);
    const correct = typed.filter(t=> showWords.includes(t)).length;
    const acc = Math.round((correct / Math.max(1, showWords.length)) * 100);
    setAccuracy1(acc);
    update({ memoryScore: Math.min(100, (progress.memoryScore ?? 0) + Math.round(acc/20)) });
    if (acc >= 80) {
      setLevel(2); update({ level_memory: 2 });
    }
  }

  function flip2(i:number){
    if (revealed.includes(i) || matched.includes(i) || revealed.length===2) return;
    setRevealed((r)=> [...r, i]);
    if (revealed.length===1){
      const [a] = revealed; const b = i;
      setTimeout(()=>{
        if (board[a].w === board[b].w && a!==b){ setMatched((m)=> [...m, a, b]); setFeedback2("Nice match!"); }
        else setFeedback2("Try again");
        setRevealed([]);
        if (matched.length+2 >= 8) {
          update({ memoryScore: Math.min(100, (progress.memoryScore ?? 0) + 10) });
          setPhase(3);
        }
      }, 600);
    }
  }

  function submitPhase3(){
    const acc = Math.round(sim(response, sentence)*100);
    setAccuracy3(acc);
    update({ memoryScore: Math.min(100, (progress.memoryScore ?? 0) + Math.round(acc/20)) });
    if (acc >= 80) { awardBadge("🥇 Memory Master"); }
  }

  return (
    <div className="card space-y-4">
      <div className="flex items-center gap-2">
        <button className={phase===1?"bg-emerald-600":""} onClick={()=> setPhase(1)}>Phase 1</button>
        <button className={phase===2?"bg-emerald-600":""} onClick={()=> setPhase(2)}>Phase 2</button>
        <button className={phase===3?"bg-emerald-600":""} onClick={()=> setPhase(3)}>Phase 3</button>
      </div>

      {phase===1 && (
        <div>
          <p className="text-gray-700 mb-2">Memorize the words:</p>
          <div className="min-h-10 mb-3 text-emerald-700">{showWords.join("  ")}</div>
          <input value={typedWords} onChange={(e)=> setTypedWords(e.target.value)} placeholder="Type remembered words, separated by spaces" className="w-full rounded-xl border border-emerald-200 px-3 py-2" />
          <div className="mt-2 flex gap-2">
            <button onClick={submitPhase1}>Check</button>
            <button onClick={()=> setPhase(1)}>Try Again</button>
          </div>
          {accuracy1 !== null && <p className="mt-2 text-sm text-gray-700">Accuracy: {accuracy1}%</p>}
        </div>
      )}

      {phase===2 && (
        <div>
          <p className="text-gray-700 mb-2">Match emoji pairs:</p>
          <div className="grid grid-cols-4 gap-2">
            {board.map((c, i)=>{
              const up = revealed.includes(i) || matched.includes(i);
              return (
                <motion.button key={i} onClick={()=> flip2(i)} className="h-16 rounded-2xl bg-emerald-100 text-2xl flex items-center justify-center" initial={false} animate={{ rotateY: up?180:0}} transition={{duration:0.35}} style={{ transformStyle: "preserve-3d" }}>
                  <span style={{backfaceVisibility:"hidden"}}>🍃</span>
                  <span style={{backfaceVisibility:"hidden", transform:"rotateY(180deg)"}} className="absolute select-none">{c.e}</span>
                </motion.button>
              );
            })}
          </div>
          {feedback2 && <p className="mt-2 text-sm text-gray-700">{feedback2}</p>}
        </div>
      )}

      {phase===3 && (
        <div>
          <p className="text-gray-700">Remember the sentence, then type it:</p>
          <div className="my-2 text-emerald-700">{sentence}</div>
          <button className="mb-2" onClick={()=> { const u=new SpeechSynthesisUtterance(sentence); u.rate=0.95; u.lang='en-US'; window.speechSynthesis.cancel(); window.speechSynthesis.speak(u);} }>🔊 Speak Again</button>
          <input value={response} onChange={(e)=> setResponse(e.target.value)} className="w-full rounded-xl border border-emerald-200 px-3 py-2" placeholder="Type what you remember" />
          <div className="mt-2 flex gap-2">
            <button onClick={submitPhase3}>Check</button>
            <button onClick={()=> setPhase(3)}>Next Sentence</button>
          </div>
          {accuracy3 !== null && <p className="mt-2 text-sm text-gray-700">Memory: {accuracy3}%</p>}
        </div>
      )}
    </div>
  );
}

function EmotionModule() {
  // --- Always keep hook order stable ---
  const { progress, update, awardBadge } = useProgress();

  const [hydrated, setHydrated] = useState(false);
  const [level, setLevel] = useState(1);
  const [idx, setIdx] = useState(0);
  const [correctStreak, setCorrectStreak] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [options, setOptions] = useState<{ emoji: string; label: string }[]>([]);

  // --- Hydration guard ---
  useEffect(() => {
    setHydrated(true);
  }, []);

  // --- Sync saved progress only after hydration ---
  useEffect(() => {
    if (hydrated && progress?.level_emotion) {
      setLevel(progress.level_emotion);
    }
  }, [hydrated, progress]);

  // --- Question & Emoji data (static, SSR safe) ---
  const QUESTIONS = [
    { q: "Which one is happy?", a: "Happy" },
    { q: "Which one is sad?", a: "Sad" },
    { q: "Which one is angry?", a: "Angry" },
    { q: "Which one is surprised?", a: "Surprised" },
    { q: "Which one is calm?", a: "Calm" },
  ];

  const EMOJIS = [
    { emoji: "😊", label: "Happy" },
    { emoji: "😢", label: "Sad" },
    { emoji: "😠", label: "Angry" },
    { emoji: "😲", label: "Surprised" },
    { emoji: "😌", label: "Calm" },
    { emoji: "😐", label: "Neutral" },
    { emoji: "😍", label: "Loving" },
    { emoji: "😱", label: "Scared" },
  ];

  // --- Pick current question ---
  const q = QUESTIONS[idx % QUESTIONS.length];

  // --- Generate emoji options after hydration ---
  useEffect(() => {
    if (!hydrated) return; // prevent SSR randomization
    const correct = EMOJIS.find((e) => e.label === q.a)!;
    const shuffled = EMOJIS.filter((e) => e.label !== q.a)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
    const finalSet = [...shuffled, correct].sort(() => Math.random() - 0.5);
    setOptions(finalSet);
  }, [idx, hydrated]);

  // --- Voice feedback (simple, no useCallback) ---
  function speak(text: string) {
    if (typeof window === "undefined") return;
    const u = new SpeechSynthesisUtterance(text);
    u.rate = 0.95;
    u.lang = "en-US";
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  }

  // --- Main logic ---
  function choose(label: string) {
    const isCorrect = label === q.a;

    if (isCorrect) {
      const newStreak = correctStreak + 1;
      setCorrectStreak(newStreak);

      const nextScore = Math.min(100, (progress?.emotionScore ?? 0) + 5);
      update({ emotionScore: nextScore });

      setFeedback(`✅ You recognized the ${q.a.toLowerCase()} face!`);
      speak(`You recognized the ${q.a.toLowerCase()} face!`);

      setIdx((i) => i + 1);

      if (newStreak >= 3) {
        const nextLevel = Math.min(3, level + 1);
        setLevel(nextLevel);
        update({ level_emotion: nextLevel });

        if (nextLevel === 3) awardBadge("💬 Emotion Expert");
        setCorrectStreak(0);
      }
    } else {
      setCorrectStreak(0);
      setFeedback("❌ Try again!");
      speak("That's okay, let's try again gently.");
    }
  }

  // --- UI render ---
  return (
    <div className="card space-y-4 bg-white p-6 rounded-xl shadow-md">
      {!hydrated ? (
        <div className="text-gray-500 text-center">
          Loading Emotion Module…
        </div>
      ) : (
        <>
          {/* Level Buttons */}
          <div className="flex items-center gap-2 mb-3 justify-center">
            {[1, 2, 3].map((lvl) => (
              <button
                key={lvl}
                onClick={() => setLevel(lvl)}
                className={`px-3 py-1 rounded-lg font-semibold transition-colors ${
                  level === lvl
                    ? "bg-emerald-600 text-white"
                    : "bg-emerald-100 text-emerald-800 hover:bg-emerald-200"
                }`}
              >
                Level {lvl}
              </button>
            ))}
          </div>

          {/* Question */}
          <p className="text-lg font-medium text-gray-800 text-center">{q.q}</p>

          {/* Emoji Options */}
          <div className="flex flex-wrap gap-3 justify-center mt-3">
            {options.map((o) => (
              <button
                key={o.label}
                onClick={() => choose(o.label)}
                className="flex items-center gap-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-semibold px-4 py-2 rounded-xl shadow-sm transition-transform transform hover:scale-105"
              >
                <span className="text-2xl">{o.emoji}</span>
                {o.label}
              </button>
            ))}
          </div>

          {/* Feedback */}
          {feedback && (
            <motion.p
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 text-md font-medium text-emerald-700 text-center"
            >
              {feedback}
            </motion.p>
          )}
        </>
      )}
    </div>
  );
}
