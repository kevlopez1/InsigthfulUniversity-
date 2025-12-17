"use client"
import { motion } from "framer-motion"

export function FloatingSphere() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Main Sphere */}
      <motion.div
        className="absolute"
        style={{
          width: "400px",
          height: "400px",
          right: "-100px",
          top: "20%",
        }}
        animate={{
          y: [0, -30, 0],
          rotate: [0, 360],
        }}
        transition={{
          y: {
            duration: 6,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          },
          rotate: {
            duration: 20,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          },
        }}
      >
        <div
          className="w-full h-full rounded-full"
          style={{
            background:
              "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0.1) 30%, rgba(255,255,255,0.02) 60%, transparent 100%)",
            boxShadow: "0 0 100px rgba(255,255,255,0.1), inset 0 0 100px rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.1)",
          }}
        />
        {/* Inner glow ring */}
        <div
          className="absolute inset-4 rounded-full"
          style={{
            border: "1px solid rgba(255,255,255,0.1)",
            background: "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.1) 0%, transparent 50%)",
          }}
        />
      </motion.div>

      {/* Secondary smaller sphere */}
      <motion.div
        className="absolute"
        style={{
          width: "150px",
          height: "150px",
          left: "10%",
          bottom: "20%",
        }}
        animate={{
          y: [0, 20, 0],
          x: [0, 10, 0],
        }}
        transition={{
          duration: 8,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      >
        <div
          className="w-full h-full rounded-full"
          style={{
            background:
              "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0.05) 40%, transparent 70%)",
            boxShadow: "0 0 60px rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.05)",
          }}
        />
      </motion.div>

      {/* Ambient particles */}
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-white/20"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            opacity: [0.1, 0.5, 0.1],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Number.POSITIVE_INFINITY,
            delay: Math.random() * 2,
          }}
        />
      ))}
    </div>
  )
}
