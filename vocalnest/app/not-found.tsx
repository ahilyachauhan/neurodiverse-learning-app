"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function NotFound() {
  return (
    <div className="min-h-[50vh] flex flex-col items-center justify-center text-center">
      <motion.h1 initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} transition={{duration:0.5}} className="text-3xl font-bold text-emerald-700 mb-2">Page not found</motion.h1>
      <p className="text-gray-600 mb-4">Let’s head back to a calm place.</p>
      <Link className="card" href="/">Go Home</Link>
    </div>
  );
}


