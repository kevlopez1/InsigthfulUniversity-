"use client"

import { useEffect, useState } from "react"

export function ChristmasSnowfall() {
  const [snowflakes, setSnowflakes] = useState<
    Array<{
      id: number
      left: number
      delay: number
      duration: number
      size: number
      opacity: number
    }>
  >([])

  useEffect(() => {
    const flakes = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 8,
      duration: 10 + Math.random() * 8,
      size: 4 + Math.random() * 8,
      opacity: 0.2 + Math.random() * 0.4,
    }))
    setSnowflakes(flakes)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-[999] overflow-hidden">
      {snowflakes.map((flake) => (
        <div
          key={flake.id}
          className="absolute text-white"
          style={{
            left: `${flake.left}%`,
            top: "-20px",
            fontSize: `${flake.size}px`,
            opacity: flake.opacity,
            animation: `snowfall ${flake.duration}s linear ${flake.delay}s infinite`,
            willChange: "transform",
          }}
        >
          ❄
        </div>
      ))}

      <style jsx>{`
        @keyframes snowfall {
          0% {
            transform: translateY(-20px) rotate(0deg) translateX(0);
          }
          25% {
            transform: translateY(25vh) rotate(90deg) translateX(10px);
          }
          50% {
            transform: translateY(50vh) rotate(180deg) translateX(-10px);
          }
          75% {
            transform: translateY(75vh) rotate(270deg) translateX(5px);
          }
          100% {
            transform: translateY(105vh) rotate(360deg) translateX(0);
          }
        }
      `}</style>
    </div>
  )
}

export function ChristmasTree() {
  return (
    <div className="fixed bottom-4 left-4 pointer-events-none z-[998]" style={{ opacity: 0.25 }}>
      <div className="relative">
        {/* Star on top */}
        <div
          className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-xl"
          style={{
            animation: "twinkle 2s ease-in-out infinite",
            filter: "drop-shadow(0 0 4px rgba(255,215,0,0.3))",
            opacity: 0.4,
          }}
        >
          ⭐
        </div>

        {/* Tree */}
        <div className="text-3xl" style={{ filter: "drop-shadow(0 0 6px rgba(0,128,0,0.2))", opacity: 0.4 }}>
          🎄
        </div>

        {/* Presents */}
        <div className="flex gap-1 mt-1 justify-center" style={{ opacity: 0.35 }}>
          <span className="text-xs">🎁</span>
          <span className="text-xs">🎁</span>
        </div>
      </div>

      <style jsx>{`
        @keyframes twinkle {
          0%,
          100% {
            opacity: 0.3;
            transform: translateX(-50%) scale(1);
          }
          50% {
            opacity: 0.5;
            transform: translateX(-50%) scale(1.1);
          }
        }
      `}</style>
    </div>
  )
}

export function ChristmasLights() {
  return (
    <div className="fixed top-0 left-0 right-0 z-[998] pointer-events-none h-8 overflow-visible">
      {/* Cable principal */}
      <svg className="absolute top-0 left-0 w-full h-5" preserveAspectRatio="none">
        <path
          d="M0,8 Q50,18 100,8 Q150,0 200,8 Q250,18 300,8 Q350,0 400,8 Q450,18 500,8 Q550,0 600,8 Q650,18 700,8 Q750,0 800,8 Q850,18 900,8 Q950,0 1000,8 Q1050,18 1100,8 Q1150,0 1200,8 Q1250,18 1300,8 Q1350,0 1400,8"
          stroke="rgba(255,255,255,0.04)"
          strokeWidth="1"
          fill="none"
          style={{ vectorEffect: "non-scaling-stroke" }}
        />
      </svg>

      <div className="flex justify-around pt-2 px-2">
        {Array.from({ length: 15 }).map((_, i) => (
          <div
            key={i}
            className="relative flex flex-col items-center"
            style={{
              animation: `light-swing 4s ease-in-out ${i * 0.2}s infinite`,
              transformOrigin: "top center",
            }}
          >
            {/* Bombilla */}
            <div
              className="w-1.5 h-2.5 rounded-b-full rounded-t-sm"
              style={{
                background: i % 4 === 0 ? "#ff3333" : i % 4 === 1 ? "#00ff9d" : i % 4 === 2 ? "#FFD700" : "#4da6ff",
                opacity: 0.35,
                boxShadow:
                  i % 4 === 0
                    ? "0 0 4px 1px rgba(255,51,51,0.2), 0 0 6px 1px rgba(255,51,51,0.1)"
                    : i % 4 === 1
                      ? "0 0 4px 1px rgba(0,255,157,0.2), 0 0 6px 1px rgba(0,255,157,0.1)"
                      : i % 4 === 2
                        ? "0 0 4px 1px rgba(255,215,0,0.2), 0 0 6px 1px rgba(255,215,0,0.1)"
                        : "0 0 4px 1px rgba(77,166,255,0.2), 0 0 6px 1px rgba(77,166,255,0.1)",
                animation: `light-glow ${1.2 + (i % 3) * 0.4}s ease-in-out ${i * 0.1}s infinite alternate`,
              }}
            />
          </div>
        ))}
      </div>

      <style jsx>{`
        @keyframes light-swing {
          0%, 100% { transform: rotate(-2deg); }
          50% { transform: rotate(2deg); }
        }
        @keyframes light-glow {
          0% { opacity: 0.25; filter: brightness(0.6); }
          100% { opacity: 0.35; filter: brightness(0.8); }
        }
      `}</style>
    </div>
  )
}

export function ChristmasCornerDecor() {
  return (
    <>
      {/* Decoración esquina superior izquierda */}
      <div className="fixed top-8 left-4 z-[997] pointer-events-none" style={{ opacity: 0.15 }}>
        <div className="text-3xl" style={{ filter: "drop-shadow(0 0 5px rgba(0,255,157,0.2))" }}>
          🎄
        </div>
      </div>

      {/* Decoración esquina superior derecha */}
      <div className="fixed top-8 right-4 z-[997] pointer-events-none" style={{ opacity: 0.15 }}>
        <div className="text-3xl" style={{ filter: "drop-shadow(0 0 5px rgba(255,215,0,0.2))" }}>
          ⭐
        </div>
      </div>

      {/* Pequeño mensaje navideño flotante */}
      <div
        className="fixed bottom-6 right-6 z-[997] pointer-events-none px-4 py-2 rounded-full"
        style={{
          background: "rgba(255,51,51,0.15)",
          border: "1px solid rgba(255,51,51,0.3)",
          backdropFilter: "blur(10px)",
          animation: "float-gentle 3s ease-in-out infinite",
        }}
      >
        <span className="text-xs text-white/70 tracking-wider flex items-center gap-2">
          <span>🎅</span>
          <span>Felices Fiestas</span>
          <span>🎁</span>
        </span>
      </div>

      <style jsx>{`
        @keyframes float-gentle {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
      `}</style>
    </>
  )
}

export function AICodeRain() {
  const [codeSnippets, setCodeSnippets] = useState<
    Array<{
      id: number
      left: number
      delay: number
      duration: number
      size: number
      opacity: number
      text: string
    }>
  >([])

  const codeTexts = [
    "const",
    "=>",
    "{}",
    "[]",
    "AI",
    "async",
    "await",
    "func",
    "</>",
    "0x",
    "//",
    "&&",
    "||",
    "===",
    "import",
    "export",
    "return",
    "true",
    "null",
    "let",
    "var",
    "if",
    "else",
    "for",
    "map",
    "filter",
    "reduce",
    "promise",
    "fetch",
    "data",
    "query",
    "model",
    "train",
    "neural",
    "tensor",
    "GPT",
    "ML",
    "LLM",
    "API",
    "JSON",
    "HTTP",
    "GET",
    "POST",
    "npm",
    "git",
    "deploy",
    "build",
  ]

  useEffect(() => {
    const snippets = Array.from({ length: 25 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 10,
      duration: 15 + Math.random() * 10,
      size: 8 + Math.random() * 4,
      opacity: 0.08 + Math.random() * 0.12,
      text: codeTexts[Math.floor(Math.random() * codeTexts.length)],
    }))
    setCodeSnippets(snippets)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-[999] overflow-hidden">
      {codeSnippets.map((snippet) => (
        <div
          key={snippet.id}
          className="absolute font-mono text-[#00ff9d]"
          style={{
            left: `${snippet.left}%`,
            top: "-30px",
            fontSize: `${snippet.size}px`,
            opacity: snippet.opacity,
            animation: `codefall ${snippet.duration}s linear ${snippet.delay}s infinite`,
            willChange: "transform",
            textShadow: "0 0 8px rgba(0, 255, 157, 0.3)",
          }}
        >
          {snippet.text}
        </div>
      ))}

      <style jsx>{`
        @keyframes codefall {
          0% {
            transform: translateY(-30px) translateX(0);
            opacity: 0;
          }
          5% {
            opacity: 0.15;
          }
          95% {
            opacity: 0.1;
          }
          100% {
            transform: translateY(105vh) translateX(20px);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  )
}
