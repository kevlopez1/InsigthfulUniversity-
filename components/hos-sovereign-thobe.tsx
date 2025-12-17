"use client"

import { useState } from "react"
import { X, ChevronLeft, ChevronRight, Shield, Cpu, Fingerprint, Check, Copy } from "lucide-react"
import Image from "next/image"
import { motion } from "framer-motion"
import { AnimatePresence } from "framer-motion"

const thobeImages = [
  {
    src: "/images/img-4250.png",
    alt: "H-OS Sovereign Thobe - Front View",
  },
  {
    src: "/images/img-4252.png",
    alt: "H-OS Sovereign Thobe - Side View",
  },
  {
    src: "/images/img-4251.png",
    alt: "H-OS Sovereign Thobe - Back View",
  },
]

const techSpecs = [
  {
    icon: Shield,
    title: "FARADAY VAULT",
    subtitle: "Sovereign Privacy",
    description:
      'Internal pocket ("The Vault") with military-grade silver mesh. Blocks 100% of signals (GPS, GSM, Wi-Fi). You are undetectable.',
  },
  {
    icon: Cpu,
    title: "HYPERION ENGINE",
    subtitle: "Advanced Processing",
    description:
      "Integrated Hyperion Engine for real-time climate adaptation. Ensures optimal performance in any environment.",
  },
  {
    icon: Fingerprint,
    title: "UNIQUE IDENTIFICATION",
    subtitle: "Personalized Fit",
    description:
      "Fingerprint scanning for a perfect fit. Tailored to your unique body measurements for ultimate comfort.",
  },
]

const cryptoOptions = [
  { name: "USDC", color: "#2775CA" },
  { name: "USDT", color: "#26A17B" },
  { name: "BTC", color: "#F7931A" },
  { name: "ETH", color: "#627EEA" },
  { name: "SOL", color: "#9945FF" },
  { name: "BNB", color: "#F3BA2F" },
]

export function HOSSovereignThobe() {
  const [currentImage, setCurrentImage] = useState(0)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [modalStep, setModalStep] = useState(1)
  const [selectedCrypto, setSelectedCrypto] = useState("")
  const [copied, setCopied] = useState(false)
  const [formErrors, setFormErrors] = useState<Record<string, string>>({})
  const [formData, setFormData] = useState({
    email: "",
    country: "",
    phone: "",
    size: "",
    age: "",
    height: "",
    preferences: "",
  })

  const walletAddress = "0x7a3B...9f2E"

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % thobeImages.length)
  }

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + thobeImages.length) % thobeImages.length)
  }

  const handleCopyWallet = () => {
    navigator.clipboard.writeText("0x7a3B4c5D6e7F8a9B0c1D2e3F4a5B6c7D8e9f2E")
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const validateStep1 = () => {
    const errors: Record<string, string> = {}
    if (!formData.email.trim()) errors.email = "Email requerido"
    if (!formData.country.trim()) errors.country = "País requerido"
    if (!formData.phone.trim()) errors.phone = "Teléfono requerido"
    if (!formData.size) errors.size = "Talla requerida"
    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSubmitForm = () => {
    if (validateStep1()) {
      setModalStep(2)
    }
  }

  const validateStep2 = () => {
    if (!selectedCrypto) {
      setFormErrors({ crypto: "Selecciona un método de pago" })
      return false
    }
    setFormErrors({})
    return true
  }

  const sendToWhatsApp = () => {
    const phone = "59174234380"
    const message = `*Nueva Reservación H-OS Sovereign Thobe*
    
📧 Email: ${formData.email}
🌍 País: ${formData.country}
📱 Teléfono: ${formData.phone}
👔 Talla: ${formData.size}
🎂 Edad: ${formData.age}
📏 Altura: ${formData.height}
📝 Preferencias: ${formData.preferences}
💰 Crypto: ${selectedCrypto}
🔖 Código: HOS-SVR-${Math.random().toString(36).substring(2, 8).toUpperCase()}`

    const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")
  }

  const handleConfirmPayment = () => {
    if (validateStep2()) {
      setModalStep(3)
      sendToWhatsApp()
    }
  }

  const resetModal = () => {
    setIsModalOpen(false)
    setModalStep(1)
    setSelectedCrypto("")
    setFormErrors({})
    setFormData({
      email: "",
      country: "",
      phone: "",
      size: "",
      age: "",
      height: "",
      preferences: "",
    })
  }

  return (
    <section
      id="sovereign-thobe"
      className="py-20 px-6 relative overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #0A0A0A 0%, #0d1b2a 50%, #1E3A5F 100%)",
      }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="mb-4">
            <span
              className="inline-block px-4 py-1 rounded-full text-xs font-sans tracking-widest"
              style={{ background: "rgba(30,58,95,0.3)", color: "#60a5fa", border: "1px solid rgba(96,165,250,0.3)" }}
            >
              Producto Exclusivo
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-sans font-black tracking-tight mb-2 text-white"
          >
            The White Oasis
          </motion.h2>

          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-2xl md:text-3xl font-sans font-black tracking-[0.15em]"
            style={{ color: "#60a5fa" }}
          >
            H-OS SOVEREIGN THOBE
          </motion.h3>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-xs font-sans text-white/40 tracking-widest mt-2"
          >
            v1.0 | FOUNDER EDITION
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} className="relative">
            <div
              className="relative rounded-2xl overflow-hidden aspect-[3/4]"
              style={{
                background: "linear-gradient(180deg, rgba(30,58,95,0.2) 0%, rgba(0,0,0,0.4) 100%)",
                border: "1px solid rgba(96,165,250,0.2)",
              }}
            >
              <Image
                src={thobeImages[currentImage].src || "/placeholder.svg"}
                alt={thobeImages[currentImage].alt}
                fill
                className="object-contain p-8"
                style={{ mixBlendMode: "normal" }}
                priority
              />
            </div>

            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center"
              style={{ background: "rgba(30,58,95,0.8)", border: "1px solid rgba(96,165,250,0.3)" }}
            >
              <ChevronLeft className="w-5 h-5" style={{ color: "#60a5fa" }} />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center"
              style={{ background: "rgba(30,58,95,0.8)", border: "1px solid rgba(96,165,250,0.3)" }}
            >
              <ChevronRight className="w-5 h-5" style={{ color: "#60a5fa" }} />
            </button>

            <div className="flex justify-center gap-2 mt-4">
              {thobeImages.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImage(idx)}
                  className="w-2 h-2 rounded-full transition-all"
                  style={{
                    background: currentImage === idx ? "#60a5fa" : "rgba(96,165,250,0.3)",
                  }}
                />
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} className="space-y-8">
            <div>
              <span className="font-bold" style={{ color: "#60a5fa" }}>
                LIMITADO A 100 UNIDADES
              </span>
              <p className="text-white/60 text-sm font-sans mt-2">
                El primer garment tecnológico que fusiona la tradición del Thobe con tecnología H-OS integrada.
                Fabricación premium con materiales sostenibles y bolsillos técnicos ocultos.
              </p>
            </div>

            <div className="space-y-4">
              {techSpecs.map((spec, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-4 p-4 rounded-xl"
                  style={{ background: "rgba(30,58,95,0.2)", border: "1px solid rgba(96,165,250,0.1)" }}
                >
                  <spec.icon className="w-5 h-5" style={{ color: "#60a5fa" }} />
                  <div>
                    <h4 className="text-sm font-sans font-bold tracking-wider" style={{ color: "#60a5fa" }}>
                      {spec.title}
                    </h4>
                    <p className="text-xs font-sans text-white/50">{spec.subtitle}</p>
                    <p className="text-xs font-sans text-white/70 leading-relaxed">{spec.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div
              className="p-6 rounded-2xl text-center"
              style={{ background: "rgba(30,58,95,0.3)", border: "1px solid rgba(96,165,250,0.2)" }}
            >
              <p className="text-xs font-sans text-white/50 tracking-wider">SOVEREIGN EDITION</p>
              <p className="text-4xl font-sans font-black tracking-wider" style={{ color: "#60a5fa" }}>
                $3,000 USD
              </p>
              <p className="text-xs font-sans text-white/40 mt-1">
                Sovereign Thobe + Technical Agal + Digital Twin NFT + Lifetime Membership
              </p>

              <button
                onClick={() => setIsModalOpen(true)}
                className="mt-6 w-full py-4 rounded-xl font-sans font-bold tracking-wider text-sm transition-all hover:opacity-90"
                style={{
                  background: "linear-gradient(135deg, #60a5fa 0%, #3b82f6 100%)",
                  color: "#0A0A0A",
                }}
              >
                RESERVE MY SOVEREIGN EDITION
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: "rgba(0,0,0,0.9)" }}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-md p-6 rounded-2xl relative max-h-[90vh] overflow-y-auto"
              style={{
                background: "linear-gradient(180deg, #0d1b2a 0%, #1E3A5F 100%)",
                border: "1px solid rgba(96,165,250,0.3)",
              }}
            >
              <button
                onClick={resetModal}
                className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center"
                style={{ background: "rgba(96,165,250,0.1)" }}
              >
                <X className="w-4 h-4" style={{ color: "#60a5fa" }} />
              </button>

              {modalStep === 1 && (
                <div className="space-y-5">
                  <div className="text-center">
                    <h3 className="text-xl font-sans font-bold tracking-wider" style={{ color: "#60a5fa" }}>
                      RESERVE SOVEREIGN
                    </h3>
                    <p className="text-xs font-sans text-white/50 mt-1">Step 1 of 3</p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="text-xs font-sans text-white/60 mb-1 block">Email *</label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg text-sm font-sans"
                        style={{
                          background: "rgba(96,165,250,0.05)",
                          border: formErrors.email ? "1px solid #ef4444" : "1px solid rgba(96,165,250,0.2)",
                          color: "white",
                        }}
                        placeholder="your@email.com"
                      />
                      {formErrors.email && <p className="text-red-400 text-xs mt-1">{formErrors.email}</p>}
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs font-sans text-white/60 mb-1 block">Country *</label>
                        <input
                          type="text"
                          value={formData.country}
                          onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                          className="w-full px-4 py-3 rounded-lg text-sm font-sans"
                          style={{
                            background: "rgba(96,165,250,0.05)",
                            border: formErrors.country ? "1px solid #ef4444" : "1px solid rgba(96,165,250,0.2)",
                            color: "white",
                          }}
                          placeholder="Country"
                        />
                        {formErrors.country && <p className="text-red-400 text-xs mt-1">{formErrors.country}</p>}
                      </div>
                      <div>
                        <label className="text-xs font-sans text-white/60 mb-1 block">Phone *</label>
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full px-4 py-3 rounded-lg text-sm font-sans"
                          style={{
                            background: "rgba(96,165,250,0.05)",
                            border: formErrors.phone ? "1px solid #ef4444" : "1px solid rgba(96,165,250,0.2)",
                            color: "white",
                          }}
                          placeholder="+1234567890"
                        />
                        {formErrors.phone && <p className="text-red-400 text-xs mt-1">{formErrors.phone}</p>}
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-sans text-white/60 mb-1 block">Size *</label>
                      <select
                        value={formData.size}
                        onChange={(e) => setFormData({ ...formData, size: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg text-sm font-sans"
                        style={{
                          background: "rgba(96,165,250,0.05)",
                          border: formErrors.size ? "1px solid #ef4444" : "1px solid rgba(96,165,250,0.2)",
                          color: "white",
                        }}
                      >
                        <option value="">Select size</option>
                        <option value="S">S (Small)</option>
                        <option value="M">M (Medium)</option>
                        <option value="L">L (Large)</option>
                        <option value="XL">XL (Extra Large)</option>
                        <option value="XXL">XXL</option>
                      </select>
                      {formErrors.size && <p className="text-red-400 text-xs mt-1">{formErrors.size}</p>}
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs font-sans text-white/60 mb-1 block">Age</label>
                        <input
                          type="number"
                          value={formData.age}
                          onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                          className="w-full px-4 py-3 rounded-lg text-sm font-sans"
                          style={{
                            background: "rgba(96,165,250,0.05)",
                            border: "1px solid rgba(96,165,250,0.2)",
                            color: "white",
                          }}
                          placeholder="Age"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-sans text-white/60 mb-1 block">Height (cm)</label>
                        <input
                          type="number"
                          value={formData.height}
                          onChange={(e) => setFormData({ ...formData, height: e.target.value })}
                          className="w-full px-4 py-3 rounded-lg text-sm font-sans"
                          style={{
                            background: "rgba(96,165,250,0.05)",
                            border: "1px solid rgba(96,165,250,0.2)",
                            color: "white",
                          }}
                          placeholder="175"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-sans text-white/60 mb-1 block">Preferences</label>
                      <textarea
                        value={formData.preferences}
                        onChange={(e) => setFormData({ ...formData, preferences: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg text-sm font-sans resize-none"
                        rows={3}
                        style={{
                          background: "rgba(96,165,250,0.05)",
                          border: "1px solid rgba(96,165,250,0.2)",
                          color: "white",
                        }}
                        placeholder="Any special requests..."
                      />
                    </div>
                  </div>

                  <button
                    onClick={handleSubmitForm}
                    className="w-full py-4 rounded-xl font-sans font-bold tracking-wider text-sm"
                    style={{
                      background: "linear-gradient(135deg, #60a5fa 0%, #3b82f6 100%)",
                      color: "#0A0A0A",
                    }}
                  >
                    CONTINUE
                  </button>
                </div>
              )}

              {modalStep === 2 && (
                <div className="space-y-5">
                  <div className="text-center">
                    <h3 className="text-xl font-sans font-bold tracking-wider" style={{ color: "#60a5fa" }}>
                      SELECT PAYMENT
                    </h3>
                    <p className="text-xs font-sans text-white/50 mt-1">Step 2 of 3</p>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {["BTC", "ETH", "USDT", "SOL"].map((crypto) => (
                      <button
                        key={crypto}
                        onClick={() => {
                          setSelectedCrypto(crypto)
                          setFormErrors({})
                        }}
                        className="p-4 rounded-xl text-center transition-all"
                        style={{
                          background: selectedCrypto === crypto ? "rgba(96,165,250,0.2)" : "rgba(96,165,250,0.05)",
                          border: selectedCrypto === crypto ? "1px solid #60a5fa" : "1px solid rgba(96,165,250,0.2)",
                        }}
                      >
                        <p className="text-white font-bold">{crypto}</p>
                      </button>
                    ))}
                  </div>
                  {formErrors.crypto && <p className="text-red-400 text-xs text-center">{formErrors.crypto}</p>}

                  {selectedCrypto && (
                    <div
                      className="p-4 rounded-xl text-center"
                      style={{ background: "rgba(96,165,250,0.1)", border: "1px solid rgba(96,165,250,0.2)" }}
                    >
                      <p className="text-white/60 text-xs mb-2">Send $3,000 in {selectedCrypto} to:</p>
                      <code className="text-sm font-mono" style={{ color: "#60a5fa" }}>
                        {walletAddress}
                      </code>
                      <button
                        onClick={handleCopyWallet}
                        className="ml-2 p-1 rounded"
                        style={{ background: "rgba(96,165,250,0.2)" }}
                      >
                        <Copy className="w-4 h-4" style={{ color: "#60a5fa" }} />
                      </button>
                      {copied && <p className="text-green-400 text-xs mt-2">Copied!</p>}
                    </div>
                  )}

                  <button
                    onClick={handleConfirmPayment}
                    className="w-full py-4 rounded-xl font-sans font-bold tracking-wider text-sm"
                    style={{
                      background: "linear-gradient(135deg, #60a5fa 0%, #3b82f6 100%)",
                      color: "#0A0A0A",
                    }}
                  >
                    CONFIRM PAYMENT
                  </button>
                </div>
              )}

              {modalStep === 3 && (
                <div className="space-y-5 text-center">
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center mx-auto"
                    style={{ background: "rgba(96,165,250,0.2)" }}
                  >
                    <Check className="w-8 h-8" style={{ color: "#60a5fa" }} />
                  </div>

                  <div>
                    <h3 className="text-xl font-sans font-bold tracking-wider" style={{ color: "#60a5fa" }}>
                      RESERVATION CONFIRMED
                    </h3>
                    <p className="text-xs font-sans text-white/50 mt-2">
                      Your H-OS Sovereign Thobe has been reserved. Your information has been sent to our team via
                      WhatsApp.
                    </p>
                  </div>

                  <div
                    className="p-4 rounded-xl"
                    style={{ background: "rgba(96,165,250,0.1)", border: "1px solid rgba(96,165,250,0.2)" }}
                  >
                    <p className="text-white/60 text-xs">Reservation Code</p>
                    <code className="text-lg font-mono font-bold" style={{ color: "#60a5fa" }}>
                      HOS-SVR-{Math.random().toString(36).substring(2, 8).toUpperCase()}
                    </code>
                  </div>

                  <button
                    onClick={resetModal}
                    className="w-full py-4 rounded-xl font-sans font-bold tracking-wider text-sm"
                    style={{
                      background: "linear-gradient(135deg, #60a5fa 0%, #3b82f6 100%)",
                      color: "#0A0A0A",
                    }}
                  >
                    CLOSE
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
