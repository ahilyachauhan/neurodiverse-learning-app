"use client";

import { useEffect, useState } from "react";

/**
 * Progress type — represents user skill and learning progress
 */
export interface Progress {
  // Core Scores
  readingScore?: number;
  writingScore?: number;
  memoryScore?: number;
  emotionScore?: number;

  // Levels
  level_reading?: number;
  level_writing?: number;
  level_memory?: number;
  level_emotion?: number; // ✅ added for Emotion module

  // Attempts
  attempts_reading?: number;
  attempts_writing?: number;
  attempts_memory?: number;
  attempts_emotion?: number;

  // Badges earned
  badges?: string[];

  // Other meta (optional)
  username?: string;
  lastUpdated?: number;
}

/**
 * Hook for managing user learning progress locally.
 * Automatically saves to localStorage.
 */
export function useProgress() {
  const [progress, setProgress] = useState<Progress>(() => {
    if (typeof window !== "undefined") {
      try {
        const data = localStorage.getItem("vocalnest_progress");
        if (data) return JSON.parse(data);
      } catch (e) {
        console.warn("Failed to parse progress from localStorage:", e);
      }
    }
    return {
      readingScore: 0,
      writingScore: 0,
      memoryScore: 0,
      emotionScore: 0,
      level_reading: 1,
      level_writing: 1,
      level_memory: 1,
      level_emotion: 1,
      attempts_reading: 0,
      attempts_writing: 0,
      attempts_memory: 0,
      attempts_emotion: 0,
      badges: [],
    };
  });

  /**
   * Save progress to localStorage automatically whenever it changes.
   */
  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("vocalnest_progress", JSON.stringify(progress));
    }
  }, [progress]);

  /**
   * Update progress fields (merging new data with old).
   */
  function update(data: Partial<Progress>) {
    setProgress((prev) => ({
      ...prev,
      ...data,
      lastUpdated: Date.now(),
    }));
  }

  /**
   * Reset everything (for testing or new user)
   */
  function reset() {
    const base: Progress = {
      readingScore: 0,
      writingScore: 0,
      memoryScore: 0,
      emotionScore: 0,
      level_reading: 1,
      level_writing: 1,
      level_memory: 1,
      level_emotion: 1,
      attempts_reading: 0,
      attempts_writing: 0,
      attempts_memory: 0,
      attempts_emotion: 0,
      badges: [],
    };
    setProgress(base);
    if (typeof window !== "undefined") {
      localStorage.setItem("vocalnest_progress", JSON.stringify(base));
    }
  }

  /**
   * Award a new badge (avoids duplicates)
   */
  function awardBadge(name: string) {
    setProgress((prev) => {
      const badges = new Set(prev.badges || []);
      badges.add(name);
      return {
        ...prev,
        badges: Array.from(badges),
      };
    });
  }

  /**
   * Simple derived stats
   */
  const averageScore =
    ((progress.readingScore ?? 0) +
      (progress.writingScore ?? 0) +
      (progress.memoryScore ?? 0) +
      (progress.emotionScore ?? 0)) /
    4;

  return {
    progress,
    update,
    reset,
    awardBadge,
    averageScore,
  };
}

