"use client"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Thermometer, Shield, Cpu, Droplet, Box, X, ChevronRight, AlertTriangle } from "lucide-react"

interface HOSReservationModalProps {
  isOpen: boolean
  onClose: () => void
}

function HOSReservationModal({ isOpen, onClose }: HOSReservationModalProps) {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    country: "",
    age: "",
    height: "",
    size: "M",
  })

  const cryptoOptions = [
    { symbol: "USDC", name: "USD Coin", address: "0x742d35Cc6634C0532925a3b844Bc9e7595f..." },
    { symbol: "USDT", name: "Tether", address: "0x742d35Cc6634C0532925a3b844Bc9e7595f..." },
    { symbol: "BTC", name: "Bitcoin", address: "bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh" },
    { symbol: "ETH", name: "Ethereum", address: "0x742d35Cc6634C0532925a3b844Bc9e7595f..." },
    { symbol: "SOL", name: "Solana", address: "7EYnhQoR9YM3N7UoaKRoA44Uy8JeaZV3qy..." },
  ]

  const [selectedCrypto, setSelectedCrypto] = useState(cryptoOptions[0])

  const handleSubmit = () => {
    if (step === 1) {
      if (formData.name && formData.email && formData.phone && formData.country && formData.age && formData.height) {
        setStep(2)
      }
    } else if (step === 2) {
      setStep(3)
    }
  }

  const resetModal = () => {
    setStep(1)
    setFormData({ name: "", email: "", phone: "", country: "", age: "", height: "", size: "M" })
    onClose()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          style={{ background: "rgba(0,0,0,0.9)" }}
          onClick={resetModal}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg rounded-2xl overflow-hidden"
            style={{
              background: "linear-gradient(145deg, #1a1a1a, #0d0d0d)",
              border: "1px solid rgba(255,255,255,0.1)",
              boxShadow: "0 0 60px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255,255,255,0.1)",
            }}
          >
            {/* Header */}
            <div
              className="p-6 border-b"
              style={{
                borderColor: "rgba(255,255,255,0.1)",
                background: "linear-gradient(180deg, rgba(255,255,255,0.05), transparent)",
              }}
            >
              <button
                onClick={resetModal}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5 text-white/60" />
              </button>
              <h3 className="text-xl font-black text-white tracking-[0.15em]">H-OS v1.0 | RESERVACIÓN</h3>
              <div className="flex gap-2 mt-4">
                {[1, 2, 3].map((s) => (
                  <div
                    key={s}
                    className="flex-1 h-1 rounded-full transition-all duration-300"
                    style={{
                      background: step >= s ? "rgba(255,255,255,0.8)" : "rgba(255,255,255,0.1)",
                    }}
                  />
                ))}
              </div>
              <p className="text-white/40 text-xs mt-2 tracking-[0.3em] font-bold">
                {step === 1 && "PASO 1: DATOS DE OPERADOR"}
                {step === 2 && "PASO 2: TRANSFERENCIA CRIPTO"}
                {step === 3 && "PASO 3: CONFIRMACIÓN"}
              </p>
            </div>

            {/* Content */}
            <div className="p-6">
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-white/40 text-xs tracking-[0.2em] font-bold mb-1 block">NOMBRE</label>
                        <input
                          type="text"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-4 py-3 rounded-lg bg-black/50 border border-white/10 text-white text-sm focus:border-white/30 focus:outline-none transition-colors"
                          placeholder="Tu nombre"
                        />
                      </div>
                      <div>
                        <label className="text-white/40 text-xs tracking-[0.2em] font-bold mb-1 block">EMAIL</label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-4 py-3 rounded-lg bg-black/50 border border-white/10 text-white text-sm focus:border-white/30 focus:outline-none transition-colors"
                          placeholder="email@ejemplo.com"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-white/40 text-xs tracking-[0.2em] font-bold mb-1 block">TELÉFONO</label>
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full px-4 py-3 rounded-lg bg-black/50 border border-white/10 text-white text-sm focus:border-white/30 focus:outline-none transition-colors"
                          placeholder="+1 234 567 890"
                        />
                      </div>
                      <div>
                        <label className="text-white/40 text-xs tracking-[0.2em] font-bold mb-1 block">PAÍS</label>
                        <input
                          type="text"
                          value={formData.country}
                          onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                          className="w-full px-4 py-3 rounded-lg bg-black/50 border border-white/10 text-white text-sm focus:border-white/30 focus:outline-none transition-colors"
                          placeholder="Tu país"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <label className="text-white/40 text-xs tracking-[0.2em] font-bold mb-1 block">EDAD</label>
                        <input
                          type="number"
                          value={formData.age}
                          onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                          className="w-full px-4 py-3 rounded-lg bg-black/50 border border-white/10 text-white text-sm focus:border-white/30 focus:outline-none transition-colors"
                          placeholder="25"
                        />
                      </div>
                      <div>
                        <label className="text-white/40 text-xs tracking-[0.2em] font-bold mb-1 block">ESTATURA</label>
                        <input
                          type="number"
                          value={formData.height}
                          onChange={(e) => setFormData({ ...formData, height: e.target.value })}
                          className="w-full px-4 py-3 rounded-lg bg-black/50 border border-white/10 text-white text-sm focus:border-white/30 focus:outline-none transition-colors"
                          placeholder="175"
                        />
                      </div>
                      <div>
                        <label className="text-white/40 text-xs tracking-[0.2em] font-bold mb-1 block">TALLA</label>
                        <select
                          value={formData.size}
                          onChange={(e) => setFormData({ ...formData, size: e.target.value })}
                          className="w-full px-4 py-3 rounded-lg bg-black/50 border border-white/10 text-white text-sm focus:border-white/30 focus:outline-none transition-colors"
                        >
                          <option value="S">S</option>
                          <option value="M">M</option>
                          <option value="L">L</option>
                          <option value="XL">XL</option>
                        </select>
                      </div>
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    <p className="text-white/60 text-sm tracking-wider mb-4">SELECCIONA TU MÉTODO DE PAGO:</p>
                    <div className="grid grid-cols-5 gap-2 mb-6">
                      {cryptoOptions.map((crypto) => (
                        <button
                          key={crypto.symbol}
                          onClick={() => setSelectedCrypto(crypto)}
                          className={`p-3 rounded-lg border transition-all duration-300 ${
                            selectedCrypto.symbol === crypto.symbol
                              ? "border-white/50 bg-white/10"
                              : "border-white/10 bg-black/30 hover:border-white/30"
                          }`}
                        >
                          <p className="text-white font-mono text-xs font-bold">{crypto.symbol}</p>
                        </button>
                      ))}
                    </div>

                    <div
                      className="p-4 rounded-xl"
                      style={{
                        background: "rgba(0,0,0,0.5)",
                        border: "1px solid rgba(255,255,255,0.1)",
                      }}
                    >
                      <p className="text-white/40 text-xs tracking-[0.2em] font-bold mb-2">TOTAL A PAGAR:</p>
                      <p className="text-white text-2xl font-black font-mono">$337 USD</p>
                      <p className="text-white/40 text-xs mt-1">en {selectedCrypto.name}</p>
                    </div>

                    <div
                      className="p-4 rounded-xl"
                      style={{
                        background: "rgba(0,0,0,0.5)",
                        border: "1px solid rgba(255,255,255,0.1)",
                      }}
                    >
                      <p className="text-white/40 text-xs tracking-[0.2em] font-bold mb-2">
                        DIRECCIÓN DE WALLET ({selectedCrypto.symbol}):
                      </p>
                      <p className="text-white/80 text-xs font-mono break-all select-all">{selectedCrypto.address}</p>
                      <button className="mt-2 text-xs text-white/40 hover:text-white/60 tracking-wider transition-colors">
                        [COPIAR DIRECCIÓN]
                      </button>
                    </div>

                    <div className="flex items-center gap-2 p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
                      <AlertTriangle className="w-4 h-4 text-yellow-500" />
                      <p className="text-yellow-500/80 text-xs">
                        Envía exactamente <span className="font-mono font-bold">$337 USD</span> en{" "}
                        {selectedCrypto.symbol}
                      </p>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-8"
                  >
                    <div
                      className="w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center"
                      style={{
                        background: "linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05))",
                        border: "2px solid rgba(255,255,255,0.2)",
                      }}
                    >
                      <Shield className="w-10 h-10 text-white" />
                    </div>
                    <h4 className="text-xl font-black text-white tracking-[0.15em] mb-4">RESERVACIÓN INICIADA</h4>
                    <p className="text-white/60 text-sm leading-relaxed max-w-sm mx-auto">
                      Gracias por tu reservación. Estás preparado para el futuro. Te contactaremos cuando tu equipo H-OS
                      esté listo para envío.
                    </p>
                    <div className="mt-6 p-4 rounded-xl bg-white/5 border border-white/10">
                      <p className="text-white/40 text-xs tracking-[0.2em] font-bold">CÓDIGO DE RESERVACIÓN:</p>
                      <p className="text-white font-mono font-bold mt-1">
                        HOS-{Math.random().toString(36).substring(2, 8).toUpperCase()}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Footer */}
            <div className="p-6 border-t" style={{ borderColor: "rgba(255,255,255,0.1)" }}>
              {step < 3 ? (
                <button
                  onClick={handleSubmit}
                  className="w-full py-4 rounded-xl font-black text-sm tracking-wider transition-all duration-300"
                  style={{
                    background: "linear-gradient(135deg, #ffffff, #cccccc)",
                    color: "#000",
                  }}
                >
                  {step === 1 ? "CONTINUAR" : "CONFIRMAR PAGO"}
                  <ChevronRight className="w-4 h-4 inline-block ml-2" />
                </button>
              ) : (
                <button
                  onClick={resetModal}
                  className="w-full py-4 rounded-xl font-black text-sm tracking-wider transition-all duration-300 bg-white/10 text-white hover:bg-white/20"
                >
                  CERRAR
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function HOSFounderEdition() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  const techSpecs = [
    {
      icon: Thermometer,
      title: "Control Térmico Activo",
      subtitle: "NASA Tech",
      description: "Regulación de temperatura corporal para climas extremos.",
    },
    {
      icon: Shield,
      title: "Modo Incógnito",
      subtitle: "Faraday Shield",
      description: "Invisibilidad digital. Bloqueo total de rastreo y señales.",
    },
    {
      icon: Cpu,
      title: "Llave Maestra",
      subtitle: "NFC Integrado",
      description: "Acceso universal sin contacto y validación de identidad.",
    },
    {
      icon: Droplet,
      title: "Escudo Bio-Repelente",
      subtitle: "Military Grade",
      description: "Protección antibacterial e hidrofóbica de grado militar.",
    },
    {
      icon: Box,
      title: "Gemelo Digital",
      subtitle: "Digital Twin Asset",
      description: "Tu identidad asegurada en el Metaverso.",
    },
  ]

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="mb-20"
      >
        {/* Section Header - Updated to brand typography */}
        <div className="text-center mb-8">
          <p className="text-xs tracking-[0.3em] mb-2 font-bold" style={{ color: "rgba(255,255,255,0.3)" }}>
            HIGH-TECH SURVIVAL GEAR
          </p>
          <h2
            className="text-3xl md:text-4xl font-black text-white tracking-[0.15em]"
            style={{ textShadow: "0 0 40px rgba(255,255,255,0.2)" }}
          >
            H-OS v1.0 | FOUNDER EDITION
          </h2>
          <p className="text-white/40 text-sm mt-2 tracking-wider">URBAN SURVIVAL GEAR</p>
        </div>

        <div className="flex flex-col gap-6">
          {/* Rectangle 1: Product Image - WHITE BACKGROUND */}
          <div
            className="relative rounded-2xl overflow-hidden"
            style={{
              background: "#ffffff",
              border: "1px solid rgba(0,0,0,0.1)",
              boxShadow: "0 10px 40px rgba(0,0,0,0.2)",
            }}
          >
            {/* Corner Brackets - Dark for white background */}
            <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-black/20" />
            <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-black/20" />
            <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-black/20" />
            <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-black/20" />

            <div className="py-12 px-8 flex flex-col items-center justify-center">
              <img
                src="/futuristic-black-tactical-jacket-cyberpunk-style-w.jpg"
                alt="H-OS v1.0 Founder Edition"
                className="w-full max-w-[350px] h-auto object-contain"
                style={{
                  filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.3))",
                }}
              />
              <div
                className="mt-6 px-4 py-1 rounded-full text-xs tracking-[0.2em] font-bold"
                style={{
                  background: "rgba(0,0,0,0.05)",
                  border: "1px solid rgba(0,0,0,0.1)",
                  color: "rgba(0,0,0,0.5)",
                }}
              >
                PROTOTYPE RENDER
              </div>
            </div>
          </div>

          {/* Rectangle 2: Description - Updated typography */}
          <div
            className="relative rounded-2xl overflow-hidden p-6"
            style={{
              background: "linear-gradient(145deg, rgba(30,30,30,0.9), rgba(15,15,15,0.95))",
              border: "1px solid rgba(255,255,255,0.08)",
              boxShadow: "0 0 40px rgba(0,0,0,0.4)",
            }}
          >
            <p className="text-white/60 text-sm leading-relaxed text-center">
              No es moda. Es equipo de supervivencia. Una actualización de hardware para tu cuerpo diseñada para
              protegerte y resistir en el mundo híbrido del 2030.
            </p>
          </div>

          {/* Rectangle 3: Tech Specs */}
          <div
            className="relative rounded-2xl overflow-hidden p-6"
            style={{
              background: "linear-gradient(145deg, rgba(30,30,30,0.9), rgba(15,15,15,0.95))",
              border: "1px solid rgba(255,255,255,0.08)",
              boxShadow: "0 0 40px rgba(0,0,0,0.4)",
            }}
          >
            {/* Grid Pattern Overlay */}
            <div
              className="absolute inset-0 opacity-5"
              style={{
                backgroundImage: `
                  linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
                `,
                backgroundSize: "20px 20px",
              }}
            />

            <div className="relative space-y-3">
              {techSpecs.map((spec, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 p-3 rounded-lg transition-all duration-300 hover:bg-white/5"
                  style={{
                    background: "rgba(255,255,255,0.02)",
                    border: "1px solid rgba(255,255,255,0.05)",
                  }}
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.1)",
                    }}
                  >
                    <spec.icon className="w-5 h-5 text-white/60" strokeWidth={1.5} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-white text-sm font-bold">{spec.title}</p>
                      <span className="text-white/30 text-xs tracking-wider">({spec.subtitle})</span>
                    </div>
                    <p className="text-white/40 text-xs mt-0.5">{spec.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Rectangle 4: Pricing Card - Updated pricing typography */}
          <div
            className="relative rounded-2xl overflow-hidden p-6"
            style={{
              background: "linear-gradient(135deg, rgba(255,255,255,0.08), rgba(255,255,255,0.03))",
              border: "1px solid rgba(255,255,255,0.12)",
              boxShadow: "0 0 40px rgba(0,0,0,0.4)",
            }}
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-white/40 line-through text-xl font-mono">$450 USD</span>
              <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-500/20 border border-yellow-500/30">
                <AlertTriangle className="w-3 h-3 text-yellow-500" />
                <span className="text-yellow-500 text-xs tracking-wider font-bold">PRODUCCIÓN LIMITADA</span>
              </div>
            </div>
            <p className="text-white/40 text-xs tracking-[0.2em] font-bold mb-1">PRECIO PRE-VENTA:</p>
            <p className="text-white text-4xl font-black font-mono">$337 USD</p>
            <p className="text-white/30 text-xs mt-2 tracking-wider">Survival Ready.</p>
          </div>

          {/* Rectangle 5: CTA Button - Updated button typography */}
          <motion.button
            onClick={() => setIsModalOpen(true)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full py-5 rounded-xl font-black text-sm tracking-wider transition-all duration-300 relative overflow-hidden group"
            style={{
              background: "linear-gradient(135deg, #ffffff, #cccccc)",
              color: "#000",
              boxShadow: "0 0 30px rgba(255,255,255,0.2)",
            }}
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              RESERVAR MI EQUIPO H-OS
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity">
              <div
                className="absolute inset-0"
                style={{
                  background: "linear-gradient(90deg, transparent, rgba(0,0,0,0.1), transparent)",
                  animation: "glitch 0.3s infinite",
                }}
              />
            </div>
          </motion.button>
        </div>
      </motion.div>

      <HOSReservationModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      <style jsx global>{`
        @keyframes glitch {
          0%, 100% { transform: translateX(-100%); }
          50% { transform: translateX(100%); }
        }
      `}</style>
    </>
  )
}
