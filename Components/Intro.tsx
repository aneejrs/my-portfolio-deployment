
"use client";

import { motion } from "framer-motion";
import { useEffect } from "react";

interface IntroProps {
  onComplete: () => void;
}

export default function Intro({ onComplete }: IntroProps) {
  const name = "ANEEJ R SUKU";

  useEffect(() => {
    const timer = window.setTimeout(() => {
      onComplete();
    }, 4000);

    return () => window.clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7 }}
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100vh",
        zIndex: 999999,
        background: "#05070d",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        color: "#ffffff",
      }}
    >
      {/* Welcome text */}
      <motion.p
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{
          color: "#a78bfa",
          fontSize: 11,
          letterSpacing: 7,
          marginBottom: 28,
          zIndex: 1,
          textAlign: "center",
        }}
      >
        WELCOME TO MY WORLD
      </motion.p>

      {/* Animated name */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          padding: "0 15px",
          zIndex: 1,
        }}
      >
        {name.split("").map((letter, index) => (
          <motion.span
            key={index}
            initial={{
              opacity: 0,
              y: 45,
              filter: "blur(10px)",
            }}
            animate={{
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
            }}
            transition={{
              delay: 0.3 + index * 0.09,
              duration: 0.5,
              ease: "easeOut",
            }}
            style={{
              fontSize: "clamp(28px, 6vw, 70px)",
              fontWeight: 800,
              letterSpacing: 2,
              background:
                "linear-gradient(100deg, #ffffff, #c4b5fd, #67e8f9)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            {letter === " " ? "\u00a0" : letter}
          </motion.span>
        ))}
      </div>

      {/* Animated underline */}
      <motion.div
        initial={{ width: 0, opacity: 0 }}
        animate={{ width: 140, opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.7 }}
        style={{
          height: 2,
          marginTop: 28,
          background: "linear-gradient(90deg, #9333ea, #22d3ee)",
          boxShadow: "0 0 12px rgba(34, 211, 238, 0.2)",
          zIndex: 1,
        }}
      />

      {/* Developer title */}
      <motion.p
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 0.7 }}
        style={{
          marginTop: 24,
          fontSize: 13,
          letterSpacing: 5,
          color: "#e5e7eb",
          textAlign: "center",
          zIndex: 1,
        }}
      >
        FULLSTACK DEVELOPER
      </motion.p>

      {/* Tagline */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        transition={{ delay: 2.5, duration: 0.6 }}
        style={{
          marginTop: 35,
          fontSize: 10,
          letterSpacing: 4,
          color: "#9ca3af",
          textAlign: "center",
          zIndex: 1,
        }}
      >
        DESIGN · DEVELOP · CREATE
      </motion.p>
    </motion.div>
  );
}
