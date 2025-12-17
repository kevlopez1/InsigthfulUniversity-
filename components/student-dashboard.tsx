"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Radio, Zap, Trophy, Flame, Crosshair, Terminal, CheckCircle2, Brain, Lock, Construction } from "lucide-react"
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from "recharts"
import { FloatingSphere } from "./floating-sphere"

// --- DATOS DE EJEMPLO (SIMULACIÓN DE RPG) ---
const skillData = [
  { subject: "Strategy", A: 120, fullMark: 150 },
  { subject: "Tech", A: 98, fullMark: 150 },
  { subject: "Sales", A: 86, fullMark: 150 },
  { subject: "Ops", A: 99, fullMark: 150 },
  { subject: "Intel", A: 85, fullMark: 150 },
  { subject: "Speed", A: 65, fullMark: 150 },
]

const leaderboard = [
  { name: "Operador_X99", xp: 2450, rank: 1, status: "online" },
  { name: "Neon_Architect", xp: 2300, rank: 2, status: "offline" },
  { name: "Tu Usuario", xp: 1250, rank: 42, status: "online" },
]

export function StudentDashboard() {
  const [activeTab, setActiveTab] = useState<"mission" | "armory" | "intel">("mission")
  const [terminalOutput, setTerminalOutput] = useState<string[]>([
    "> Conectando a Neural Nexus...",
    "> Identidad verificada.",
    "> Protocolo H-OS v2.1 cargado.",
    "> Esperando input de misión...",
  ])
  const [webhookInput, setWebhookInput] = useState("")
  const [isValidating, setIsValidating] = useState(false)
  const [missionStatus, setMissionStatus] = useState<"pending" | "success" | "failed">("pending")

  const addLog = (text: string) => {
    setTerminalOutput((prev) => [...prev, `> ${text}`])
  }

  const handleValidation = async () => {
    if (!webhookInput) return
    setIsValidating(true)
    addLog(`Iniciando handshake con: ${webhookInput}`)
    addLog("Enviando payload de prueba...")

    setTimeout(() => {
      setIsValidating(false)
      if (webhookInput.includes("http")) {
        setMissionStatus("success")
        addLog("SUCCESS: Respuesta 200 OK recibida.")
        addLog("Firma digital verificada.")
        addLog("XP transferido a la cuenta.")
      } else {
        setMissionStatus("failed")
        addLog("ERROR: Timeout en la conexión.")
        addLog("Verifica tu endpoint.")
      }
    }, 2000)
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans overflow-hidden relative selection:bg-yellow-400/30">
      {/* Fondo Sutil */}
      <div className="absolute inset-0 z-0 opacity-30 pointer-events-none">
        <FloatingSphere />
        <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />
      </div>

      <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-md bg-black/60">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center p-8 rounded-2xl max-w-md"
          style={{
            background: "linear-gradient(135deg, rgba(30,58,95,0.4), rgba(0,0,0,0.6))",
            border: "1px solid rgba(255,255,255,0.2)",
          }}
        >
          <Construction className="w-16 h-16 mx-auto mb-4 text-yellow-400" />
          <h2 className="text-3xl font-black text-white tracking-wider mb-3">EN CONSTRUCCIÓN</h2>
          <p className="text-white/60 text-sm mb-4">
            El dashboard está siendo actualizado con nuevas funcionalidades. Vuelve pronto para ver las mejoras.
          </p>
          <div className="inline-block px-6 py-2 rounded-full bg-yellow-400/20 border border-yellow-400/40">
            <span className="text-yellow-400 text-sm font-bold tracking-wider">EN PROCESO</span>
          </div>
        </motion.div>
      </div>

      <div className="relative z-10 max-w-[1600px] mx-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-screen">
        {/* --- COLUMNA IZQUIERDA: PERFIL DEL JUGADOR (RPG STYLE) --- */}
        <div className="lg:col-span-3 flex flex-col gap-6 overflow-y-auto pb-20 no-scrollbar">
          {/* ID Card */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="bg-[#0a0a0f]/80 backdrop-blur-xl border border-white/10 rounded-2xl p-6 relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="relative z-10 flex flex-col items-center">
              <div className="w-24 h-24 rounded-full border-2 border-blue-500/50 p-1 mb-4 relative">
                <div className="w-full h-full rounded-full bg-gray-800 overflow-hidden">
                  <img src="/futuristic-avatar.png" alt="User" className="w-full h-full object-cover" />
                </div>
                <div className="absolute -bottom-1 -right-1 bg-black rounded-full p-1">
                  <div className="w-6 h-6 bg-green-500 rounded-full border-2 border-black animate-pulse" />
                </div>
              </div>

              <h2 className="text-xl font-bold tracking-wider">OPERADOR ALPHA</h2>
              <span className="text-xs text-blue-400 font-mono bg-blue-500/10 px-2 py-1 rounded mt-1 border border-blue-500/20">
                RANGO: ARQUITECTO (NIVEL 4)
              </span>

              {/* XP Bar */}
              <div className="w-full mt-6">
                <div className="flex justify-between text-xs text-gray-400 mb-1">
                  <span>XP</span>
                  <span>2,450 / 3,000</span>
                </div>
                <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "82%" }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="h-full bg-gradient-to-r from-blue-600 to-cyan-400"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Skill Radar */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="bg-[#0a0a0f]/80 backdrop-blur-xl border border-white/10 rounded-2xl p-4 min-h-[300px] flex flex-col items-center justify-center relative"
          >
            <h3 className="text-xs uppercase tracking-widest text-gray-500 absolute top-4 left-6">Skill Matrix</h3>
            <div className="w-full h-[250px] relative z-10">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={skillData}>
                  <PolarGrid stroke="rgba(255,255,255,0.1)" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: "#666", fontSize: 10 }} />
                  <Radar name="Skills" dataKey="A" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Habit/Streak Tracker */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-[#0a0a0f]/80 backdrop-blur-xl border border-white/10 rounded-2xl p-6"
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Flame className="w-4 h-4 text-orange-500" />
                RACHA DE OPERACIÓN
              </h3>
              <span className="text-2xl font-black text-orange-500">12 DÍAS</span>
            </div>
            <div className="flex justify-between gap-1">
              {[...Array(7)].map((_, i) => (
                <div key={i} className={`h-8 w-full rounded-sm ${i < 5 ? "bg-orange-500" : "bg-gray-800"}`} />
              ))}
            </div>
            <p className="text-xs text-gray-500 mt-3 text-center">No rompas la cadena. Multa de reactivación: $20</p>
          </motion.div>
        </div>

        {/* --- COLUMNA CENTRAL: MISSION CONTROL --- */}
        <div className="lg:col-span-6 flex flex-col overflow-hidden">
          {/* Navigation Tabs */}
          <div className="flex gap-4 mb-6 overflow-x-auto no-scrollbar">
            <button
              onClick={() => setActiveTab("mission")}
              className={`px-6 py-3 rounded-xl font-bold text-sm tracking-wide transition-all ${activeTab === "mission" ? "bg-white text-black shadow-lg shadow-white/10" : "bg-white/5 text-gray-400 hover:bg-white/10"}`}
            >
              MISIONES ACTIVAS
            </button>
            <button
              onClick={() => setActiveTab("armory")}
              className={`px-6 py-3 rounded-xl font-bold text-sm tracking-wide transition-all ${activeTab === "armory" ? "bg-yellow-400 text-black shadow-lg shadow-yellow-400/20" : "bg-white/5 text-gray-400 hover:bg-white/10"}`}
            >
              ARMORY
            </button>
            <button
              onClick={() => setActiveTab("intel")}
              className={`px-6 py-3 rounded-xl font-bold text-sm tracking-wide transition-all ${activeTab === "intel" ? "bg-blue-500 text-white shadow-lg shadow-blue-500/20" : "bg-white/5 text-gray-400 hover:bg-white/10"}`}
            >
              INTEL FEED
            </button>
          </div>

          {/* CONTENIDO PRINCIPAL */}
          <div className="flex-1 bg-[#0a0a0f] border border-white/10 rounded-3xl overflow-hidden relative flex flex-col">
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#333_1px,transparent_1px)] [background-size:16px_16px]" />

            {activeTab === "mission" && (
              <div className="relative z-10 h-full flex flex-col">
                {/* Mission Header */}
                <div className="p-8 border-b border-white/10 bg-gradient-to-r from-red-900/20 to-transparent">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/20 border border-red-500/30 text-red-400 text-[10px] font-bold uppercase tracking-widest mb-2 animate-pulse">
                        <Crosshair className="w-3 h-3" /> Prioridad Alta
                      </span>
                      <h1 className="text-3xl font-black text-white tracking-tight">MISIÓN 01: FIRST BLOOD</h1>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-400">Recompensa</p>
                      <p className="text-xl font-bold text-yellow-400 flex items-center justify-end gap-1">
                        <Zap className="w-4 h-4 fill-yellow-400" /> 500 XP
                      </p>
                    </div>
                  </div>
                </div>

                {/* Mission Briefing */}
                <div className="flex-1 p-8 overflow-y-auto">
                  <div className="prose prose-invert max-w-none">
                    <h3 className="text-white font-bold flex items-center gap-2">
                      <Brain className="w-5 h-5 text-blue-400" /> OBJETIVO ESTRATÉGICO
                    </h3>
                    <p className="text-gray-300 text-sm leading-relaxed">
                      Tu objetivo es configurar tu primer <strong>Agente "Hunter"</strong>. Este agente debe ser capaz
                      de escanear una URL de LinkedIn, identificar leads cualificados y extraer sus correos electrónicos
                      en formato JSON.
                    </p>

                    <div className="my-6 p-4 bg-blue-500/5 border-l-2 border-blue-500 rounded-r-lg">
                      <p className="text-blue-200 text-xs font-mono">
                        REQUISITO TÉCNICO: El tiempo de respuesta del webhook debe ser inferior a 3000ms.
                      </p>
                    </div>
                  </div>

                  {/* TERMINAL */}
                  <div className="mt-8 bg-black rounded-xl border border-white/20 overflow-hidden shadow-2xl">
                    <div className="bg-[#1a1a1a] px-4 py-2 flex items-center gap-2 border-b border-white/10">
                      <div className="flex gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-red-500" />
                        <div className="w-3 h-3 rounded-full bg-yellow-500" />
                        <div className="w-3 h-3 rounded-full bg-green-500" />
                      </div>
                      <span className="text-xs text-gray-500 font-mono ml-2">H-OS Terminal -- Proof of Work</span>
                    </div>

                    <div className="p-4 h-40 overflow-y-auto font-mono text-xs text-green-400 space-y-1">
                      {terminalOutput.map((line, i) => (
                        <div key={i} className="opacity-80">
                          {line}
                        </div>
                      ))}
                      {isValidating && <div className="animate-pulse">_ Procesando datos...</div>}
                    </div>

                    <div className="p-4 border-t border-white/10 bg-[#0f0f0f] flex gap-3">
                      <div className="relative flex-1">
                        <Terminal className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                        <input
                          type="text"
                          value={webhookInput}
                          onChange={(e) => setWebhookInput(e.target.value)}
                          placeholder="Pega tu Webhook URL aquí para validar..."
                          className="w-full bg-[#050505] border border-white/20 rounded-lg pl-10 pr-4 py-3 text-white text-sm font-mono focus:border-green-500 focus:ring-1 focus:ring-green-500 outline-none transition-all"
                          disabled={missionStatus === "success"}
                        />
                      </div>
                      <button
                        onClick={handleValidation}
                        disabled={isValidating || missionStatus === "success"}
                        className={`px-6 py-3 font-bold rounded-lg text-sm transition-all flex items-center gap-2 ${missionStatus === "success" ? "bg-green-500 text-black" : "bg-white text-black hover:bg-gray-200"}`}
                      >
                        {missionStatus === "success" ? (
                          <>
                            VALIDADO <CheckCircle2 className="w-4 h-4" />
                          </>
                        ) : (
                          "EJECUTAR"
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "armory" && (
              <div className="p-8 flex items-center justify-center h-full">
                <div className="text-center">
                  <Lock className="w-16 h-16 text-yellow-400/20 mx-auto mb-4" />
                  <h2 className="text-2xl font-bold text-white">ARSENAL RESTRINGIDO</h2>
                  <p className="text-gray-400 mt-2">Completa la Misión 01 para desbloquear las herramientas.</p>
                </div>
              </div>
            )}

            {activeTab === "intel" && (
              <div className="p-8 flex items-center justify-center h-full">
                <div className="text-center">
                  <Radio className="w-16 h-16 text-blue-400/20 mx-auto mb-4" />
                  <h2 className="text-2xl font-bold text-white">INTEL FEED</h2>
                  <p className="text-gray-400 mt-2">Actualizaciones en tiempo real próximamente.</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* --- COLUMNA DERECHA: RED Y COMPETENCIA --- */}
        <div className="lg:col-span-3 flex flex-col gap-6 overflow-y-auto pb-20 no-scrollbar">
          {/* Leaderboard */}
          <div className="bg-[#0a0a0f]/80 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4 flex items-center gap-2">
              <Trophy className="w-4 h-4 text-yellow-400" /> Leaderboard Global
            </h3>
            <div className="space-y-4">
              {leaderboard.map((user, i) => (
                <div
                  key={i}
                  className={`flex items-center justify-between p-3 rounded-lg ${user.name === "Tu Usuario" ? "bg-white/10 border border-white/20" : "hover:bg-white/5"}`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`text-sm font-mono ${i === 0 ? "text-yellow-400" : "text-gray-500"}`}>
                      #{user.rank}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-white">{user.name}</p>
                      <div className="flex items-center gap-1">
                        <div
                          className={`w-1.5 h-1.5 rounded-full ${user.status === "online" ? "bg-green-500" : "bg-gray-600"}`}
                        />
                        <span className="text-[10px] text-gray-500">{user.status}</span>
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-gray-400">{user.xp} XP</span>
                </div>
              ))}
            </div>
            <button className="w-full mt-4 text-xs text-center text-gray-500 hover:text-white transition-colors">
              Ver clasificación completa
            </button>
          </div>

          {/* Live Intel Feed */}
          <div className="bg-[#0a0a0f]/80 backdrop-blur-xl border border-white/10 rounded-2xl p-6 flex-1">
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4 flex items-center gap-2">
              <Radio className="w-4 h-4 text-blue-400" /> Intel Feed (En Vivo)
            </h3>
            <div className="space-y-6 relative">
              <div className="absolute left-[7px] top-2 bottom-0 w-px bg-gray-800" />

              {[
                { time: "10:42 AM", title: "GPT-5 Rumores Confirmados", type: "alert" },
                { time: "09:15 AM", title: "Nueva API de TikTok Shop", type: "update" },
                { time: "Ayer", title: "Caída de precios en Ads", type: "info" },
              ].map((intel, i) => (
                <div key={i} className="relative pl-6">
                  <div
                    className={`absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full border-2 border-[#0a0a0f] ${intel.type === "alert" ? "bg-red-500" : intel.type === "update" ? "bg-green-500" : "bg-blue-500"}`}
                  />
                  <p className="text-xs text-gray-500 font-mono mb-1">{intel.time}</p>
                  <p className="text-sm text-white font-medium hover:text-blue-400 cursor-pointer transition-colors">
                    {intel.title}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StudentDashboard
