"use client"

import type React from "react"
import { motion } from "framer-motion"

import { useState, useEffect, useRef, useCallback } from "react"

interface IntroSequenceProps {
  onComplete: () => void
}

const INTRO_TAP_LOCK_KEY = "intro_tap_lock"

export function IntroSequence({ onComplete }: IntroSequenceProps) {
  const [stage, setStage] = useState<"tap" | "black" | "text" | "glitch" | "fade" | "done">("tap")
  const audioContextRef = useRef<AudioContext | null>(null)
  const compressorRef = useRef<DynamicsCompressorNode | null>(null)
  const timersRef = useRef<NodeJS.Timeout[]>([])
  const hasCalledCompleteRef = useRef(false)

  useEffect(() => {
    return () => {
      timersRef.current.forEach(clearTimeout)
      if (audioContextRef.current) {
        audioContextRef.current.close()
      }
    }
  }, [])

  const playCinematicSound = useCallback(() => {
    try {
      if (!audioContextRef.current || !compressorRef.current) return

      const ctx = audioContextRef.current
      const masterBus = compressorRef.current

      if (ctx.state === "suspended") {
        ctx.resume()
      }

      const now = ctx.currentTime

      const brassVoices = [
        { freq: 43.65, gain: 0.22 },
        { freq: 65.41, gain: 0.2 },
        { freq: 87.31, gain: 0.16 },
        { freq: 130.81, gain: 0.13 },
      ]

      brassVoices.forEach(({ freq, gain: vol }) => {
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        const filter = ctx.createBiquadFilter()

        osc.type = "sawtooth"
        osc.frequency.setValueAtTime(freq, now)

        filter.type = "lowpass"
        filter.frequency.setValueAtTime(100, now)
        filter.frequency.exponentialRampToValueAtTime(2000, now + 0.08)
        filter.frequency.exponentialRampToValueAtTime(400, now + 0.8)
        filter.frequency.exponentialRampToValueAtTime(100, now + 2.5)
        filter.Q.setValueAtTime(3, now)

        gain.gain.setValueAtTime(0, now)
        gain.gain.linearRampToValueAtTime(vol, now + 0.04)
        gain.gain.exponentialRampToValueAtTime(vol * 0.3, now + 0.8)
        gain.gain.exponentialRampToValueAtTime(0.001, now + 3)

        osc.connect(filter)
        filter.connect(gain)
        gain.connect(masterBus)
        osc.start(now)
        osc.stop(now + 3.5)
      })

      const subOsc = ctx.createOscillator()
      const subGain = ctx.createGain()

      subOsc.type = "sine"
      subOsc.frequency.setValueAtTime(28, now)
      subOsc.frequency.linearRampToValueAtTime(20, now + 2.5)

      subGain.gain.setValueAtTime(0, now)
      subGain.gain.linearRampToValueAtTime(0.5, now + 0.05)
      subGain.gain.linearRampToValueAtTime(0.25, now + 2)
      subGain.gain.exponentialRampToValueAtTime(0.001, now + 3.5)

      subOsc.connect(subGain)
      subGain.connect(masterBus)
      subOsc.start(now)
      subOsc.stop(now + 4)

      const timpani = ctx.createOscillator()
      const timpaniGain = ctx.createGain()

      timpani.type = "triangle"
      timpani.frequency.setValueAtTime(80, now)
      timpani.frequency.exponentialRampToValueAtTime(35, now + 0.3)

      timpaniGain.gain.setValueAtTime(0.35, now)
      timpaniGain.gain.exponentialRampToValueAtTime(0.001, now + 1)

      timpani.connect(timpaniGain)
      timpaniGain.connect(masterBus)
      timpani.start(now)
      timpani.stop(now + 1.2)
    } catch (e) {
      // Silent fail
    }
  }, [])

  const startExperience = useCallback(() => {
    if (hasCalledCompleteRef.current) {
      return
    }

    hasCalledCompleteRef.current = true

    sessionStorage.setItem(INTRO_TAP_LOCK_KEY, "true")

    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext
      const audioContext = new AudioCtx({ sampleRate: 48000, latencyHint: "playback" })
      audioContextRef.current = audioContext

      audioContext.resume().then(() => {
        const compressor = audioContext.createDynamicsCompressor()
        compressor.threshold.setValueAtTime(-18, audioContext.currentTime)
        compressor.knee.setValueAtTime(20, audioContext.currentTime)
        compressor.ratio.setValueAtTime(10, audioContext.currentTime)
        compressor.attack.setValueAtTime(0.001, audioContext.currentTime)
        compressor.release.setValueAtTime(0.15, audioContext.currentTime)
        compressorRef.current = compressor

        const masterGain = audioContext.createGain()
        masterGain.gain.setValueAtTime(0.95, audioContext.currentTime)

        compressor.connect(masterGain)
        masterGain.connect(audioContext.destination)
      })
    } catch (e) {
      // Silent fail
    }

    setStage("black")

    const t1 = setTimeout(() => {
      setStage("text")
      playCinematicSound()
    }, 100) // Faster start - reduced from 150 to 100

    const t2 = setTimeout(() => setStage("glitch"), 800) // Faster - reduced from 2200 to 800
    const t3 = setTimeout(() => setStage("fade"), 1000) // Faster - reduced from 2800 to 1000
    const t4 = setTimeout(() => {
      setStage("done")
      onComplete()
    }, 1200)

    timersRef.current.push(t1, t2, t3, t4)
  }, [onComplete, playCinematicSound])

  const handlePointerDown = useCallback(
    (e: React.PointerEvent) => {
      if (hasCalledCompleteRef.current || sessionStorage.getItem(INTRO_TAP_LOCK_KEY) === "true") {
        return
      }
      e.preventDefault()
      e.stopPropagation()
      startExperience()
    },
    [startExperience],
  )

  const handleTap = useCallback(() => {
    if (hasCalledCompleteRef.current || sessionStorage.getItem(INTRO_TAP_LOCK_KEY) === "true") {
      return
    }
    startExperience()
  }, [startExperience])

  if (stage === "done") {
    return null
  }

  if (stage === "tap") {
    if (hasCalledCompleteRef.current || sessionStorage.getItem(INTRO_TAP_LOCK_KEY) === "true") {
      return (
        <div
          className="fixed inset-0 z-50"
          style={{ background: "linear-gradient(180deg, #0a1628 0%, #0d1f3c 50%, #0a1628 100%)" }}
        />
      )
    }

    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex flex-col items-center justify-center cursor-pointer select-none"
        style={{ background: "linear-gradient(180deg, #0a1628 0%, #0d1f3c 50%, #0a1628 100%)" }}
        onClick={handleTap}
      >
        <div className="relative flex flex-col items-center justify-center">
          <div className="relative mb-8">
            <div
              className="w-28 h-28 rounded-full border border-white/20 flex items-center justify-center"
              style={{ animation: "pulse-smooth 2s ease-in-out infinite" }}
            />
            <div
              className="absolute inset-0 w-28 h-28 rounded-full border border-white/10"
              style={{ animation: "ping-smooth 3s cubic-bezier(0, 0, 0.2, 1) infinite" }}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div
                className="w-20 h-20 rounded-full bg-white/5 backdrop-blur-sm flex items-center justify-center"
                style={{
                  boxShadow: "0 0 40px rgba(255,255,255,0.2)",
                  transition: "transform 0.15s ease-out",
                }}
              >
                <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </div>
          </div>
          <p
            className="text-white/60 text-base tracking-[0.25em] uppercase font-medium"
            style={{ animation: "fade-pulse 2s ease-in-out infinite" }}
          >
            Toca para iniciar
          </p>
          <p className="text-white/30 text-xs mt-3 tracking-widest uppercase">Activa el sonido</p>
        </div>

        <style jsx>{`
          @keyframes pulse-smooth {
            0%, 100% { opacity: 0.3; transform: scale(1); }
            50% { opacity: 0.6; transform: scale(1.02); }
          }
          @keyframes ping-smooth {
            0% { transform: scale(1); opacity: 0.3; }
            75%, 100% { transform: scale(1.5); opacity: 0; }
          }
          @keyframes fade-pulse {
            0%, 100% { opacity: 0.5; }
            50% { opacity: 0.8; }
          }
        `}</style>
      </motion.div>
    )
  }

  if (stage === "black") {
    return (
      <div
        className="fixed inset-0 z-50"
        style={{ background: "linear-gradient(180deg, #0a1628 0%, #0d1f3c 50%, #0a1628 100%)" }}
      />
    )
  }

  if (stage === "fade") {
    return (
      <div
        className="fixed inset-0 z-50"
        style={{
          background: "linear-gradient(180deg, #0a1628 0%, #0d1f3c 50%, #0a1628 100%)",
          animation: "fade-out 400ms ease-out forwards",
          willChange: "opacity",
        }}
      >
        <style jsx>{`
          @keyframes fade-out {
            from { opacity: 1; }
            to { opacity: 0; }
          }
        `}</style>
      </div>
    )
  }

  return (
    <div
      className="fixed inset-0 flex items-center justify-center z-50 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #0a1628 0%, #0d1f3c 50%, #0a1628 100%)" }}
    >
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        style={{
          filter: "hue-rotate(200deg) brightness(0.4) saturate(1.3)",
          opacity: 0.3,
          willChange: "opacity",
          transform: "translateZ(0)",
        }}
      >
        <source src="https://cdn.pixabay.com/video/2024/03/16/204433-923909691_large.mp4" type="video/mp4" />
      </video>

      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(180deg, rgba(10,22,40,0.7) 0%, rgba(13,31,60,0.5) 50%, rgba(10,22,40,0.7) 100%)",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/60" />

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              left: `${15 + i * 14}%`,
              top: `${25 + (i % 3) * 20}%`,
              width: `${3 + (i % 2)}px`,
              height: `${3 + (i % 2)}px`,
              background: "#60a5fa",
              boxShadow: "0 0 8px #60a5fa",
              animation: `particle-float ${4 + i * 0.5}s ease-in-out infinite`,
              opacity: 0.6,
              willChange: "transform",
            }}
          />
        ))}
      </div>

      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at center, transparent 40%, black 100%)", opacity: 0.7 }}
      />

      <div className="relative z-10 text-center">
        <div
          className="absolute inset-0 blur-3xl -z-10"
          style={{ background: "radial-gradient(ellipse at center, rgba(96,165,250,0.25) 0%, transparent 70%)" }}
        />

        <h1
          className="text-4xl md:text-6xl lg:text-8xl font-extralight tracking-[0.3em] text-white uppercase"
          style={{
            textShadow: "0 0 30px rgba(255,255,255,0.6), 0 0 60px rgba(255,255,255,0.3)",
            animation:
              stage === "text"
                ? "text-fade-in 600ms cubic-bezier(0.16, 1, 0.3, 1) forwards"
                : stage === "glitch"
                  ? "glitch 80ms infinite"
                  : "none",
            willChange: "transform, opacity",
          }}
        >
          Insightful
        </h1>
        <h1
          className="text-4xl md:text-6xl lg:text-8xl font-bold tracking-[0.2em] text-white uppercase mt-2"
          style={{
            textShadow: "0 0 30px rgba(255,255,255,0.6), 0 0 60px rgba(255,255,255,0.3)",
            animation:
              stage === "text"
                ? "text-fade-in 600ms cubic-bezier(0.16, 1, 0.3, 1) 150ms forwards"
                : stage === "glitch"
                  ? "glitch 80ms infinite reverse"
                  : "none",
            opacity: stage === "text" ? 0 : 1,
            willChange: "transform, opacity",
          }}
        >
          University
        </h1>
      </div>

      <style jsx>{`
        @keyframes text-fade-in {
          from { opacity: 0; transform: translateY(15px) scale(0.98); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes glitch {
          0% { transform: translate(0); }
          25% { transform: translate(-2px, 2px); }
          50% { transform: translate(2px, -2px); }
          75% { transform: translate(-2px, -1px); }
          100% { transform: translate(0); }
        }
        @keyframes particle-float {
          0%, 100% { transform: translateY(0) translateX(0); }
          50% { transform: translateY(-10px) translateX(5px); }
        }
      `}</style>
    </div>
  )
}
