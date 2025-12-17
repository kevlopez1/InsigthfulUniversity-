"use client"

import { useState } from "react"
import { Check, ArrowRight, Zap, Gift, Clock, AlertCircle, ArrowLeft, Wallet, QrCode, Copy } from "lucide-react"

interface FunnelCheckoutProps {
  onClose: () => void
  onSuccess?: () => void
  onEnterDashboard?: () => void
  courseId?: string
}

interface CourseInfo {
  title: string
  subtitle: string
  description: string
  protocol: string
  price: number
  bumpPrice: number
}

export function FunnelCheckout({
  onClose,
  onSuccess,
  onEnterDashboard,
  courseId = "software-architect",
}: FunnelCheckoutProps) {
  const [step, setStep] = useState<"checkout" | "payment" | "qr-payment" | "confirm" | "upsell" | "success">("checkout")
  const [includeBump, setIncludeBump] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [selectedCrypto, setSelectedCrypto] = useState<string | null>(null)
  const [selectedPaymentType, setSelectedPaymentType] = useState<"crypto" | "qr" | null>(null)
  const [txHash, setTxHash] = useState("")
  const [paymentError, setPaymentError] = useState("")
  const [selectedSemester, setSelectedSemester] = useState<string>("Q1-2025")
  const [paymentMethod, setPaymentMethod] = useState<"crypto" | "qr" | null>("crypto")
  const [copiedAddress, setCopiedAddress] = useState(false)

  const courseData: Record<string, CourseInfo> = {
    "software-architect": {
      title: "INSIGHTFUL CODE",
      subtitle: "DESARROLLA CON SOLO TEXTO EN MINUTOS",
      description:
        "Pasa de ser un Desarrollador que tarda 1 año en una web, a un Desarrollador con AI que demora 7 días y factura $10.000 al mes. Hackea el tiempo.",
      protocol: "PROTOCOLO 1",
      price: 0,
      bumpPrice: 0,
    },
    "content-creator": {
      title: "LA MÁQUINA DE VIRALIDAD AUTÓNOMA",
      subtitle: "El sistema para automatizar tu fábrica de contenido y escalar ingresos 10X",
      description:
        "Deja de depender de la suerte o el algoritmo. Automatiza tu fábrica de contenido y escala ingresos 10X con IA.",
      protocol: "PROTOCOLO 2",
      price: 0,
      bumpPrice: 0,
    },
    "agent-architect": {
      title: "DE TRADER COMUN A DUEÑO DE AGENTES",
      subtitle: "Las mismas tecnologías que usan fondos, DAOs y laboratorios privados",
      description:
        "Despliega agentes autónomos que trabajan 24/7. Tokeniza tu código, genera ingresos pasivos en DeFi y construye tu imperio digital.",
      protocol: "PROTOCOLO 3",
      price: 0,
      bumpPrice: 0,
    },
    "ai-workforce": {
      title: "AI WORKFORCE ARCHITECT",
      subtitle: "El Reemplazo de la Nómina",
      description:
        "Domina la creación de sistemas de IA que reemplazan equipos completos. Automatiza procesos, reduce costos y escala sin límites.",
      protocol: "PROTOCOLO 4",
      price: 0,
      bumpPrice: 0,
    },
    "global-english": {
      title: "GLOBAL ENGLISH",
      subtitle: "Fluidez con Inteligencia",
      description:
        "Genera fluidez y confianza en semanas, no en años. Clona el lenguaje funcional para comunicarte globalmente sin barreras.",
      protocol: "NECESSARY SKILLS",
      price: 0,
      bumpPrice: 0,
    },
  }

  const currentCourse = courseData[courseId] || courseData["software-architect"]

  const CORE_PRICE = currentCourse.price
  const BUMP_PRICE = currentCourse.bumpPrice
  const UPSELL_PRICE = 0

  const total = CORE_PRICE + (includeBump ? BUMP_PRICE : 0)

  const walletAddresses: Record<string, { address: string; network: string }> = {
    USDC: { address: "0x1234...USDC_WALLET_ADDRESS", network: "ERC-20 / Polygon / Solana" },
    USDT: { address: "0x1234...USDT_WALLET_ADDRESS", network: "ERC-20 / TRC-20 / Polygon" },
    BTC: { address: "bc1q...BTC_WALLET_ADDRESS", network: "Bitcoin" },
    ETH: { address: "0x1234...ETH_WALLET_ADDRESS", network: "Ethereum / Arbitrum / Base" },
    BNB: { address: "0x1234...BNB_WALLET_ADDRESS", network: "BNB Smart Chain" },
    SOL: { address: "SOLANA_WALLET_ADDRESS...xxx", network: "Solana" },
  }

  const cryptoInfo: Record<string, { color: string; icon: string }> = {
    USDC: { color: "from-blue-400 to-blue-600", icon: "💵" },
    USDT: { color: "from-green-400 to-green-600", icon: "💲" },
    BTC: { color: "from-orange-400 to-orange-600", icon: "₿" },
    ETH: { color: "from-indigo-400 to-indigo-600", icon: "⟠" },
    BNB: { color: "from-yellow-400 to-yellow-600", icon: "🔶" },
    SOL: { color: "from-purple-400 to-purple-600", icon: "◎" },
  }

  const qrPaymentMethods = [
    { id: "yape", name: "Yape", country: "Perú", color: "from-purple-500 to-purple-700" },
    { id: "plin", name: "Plin", country: "Perú", color: "from-green-500 to-green-700" },
    { id: "mercadopago", name: "Mercado Pago", country: "LATAM", color: "from-blue-400 to-blue-600" },
    { id: "nequi", name: "Nequi", country: "Colombia", color: "from-pink-500 to-pink-700" },
    { id: "pse", name: "PSE", country: "Colombia", color: "from-blue-600 to-blue-800" },
    { id: "transferencia", name: "Transferencia Bancaria", country: "LATAM", color: "from-gray-500 to-gray-700" },
  ]

  const handleSelectCrypto = (crypto: string) => {
    setSelectedCrypto(crypto)
    setSelectedPaymentType("crypto")
    setStep("payment")
  }

  const handleSelectQR = () => {
    setSelectedPaymentType("qr")
    setStep("qr-payment")
  }

  const handleConfirmPayment = () => {
    if (!txHash.trim()) {
      setPaymentError("Por favor ingresa el hash de la transacción o número de operación")
      return
    }
    setPaymentError("")
    setStep("confirm")
  }

  const handlePaymentVerified = () => {
    setIsProcessing(true)
    setTimeout(() => {
      setIsProcessing(false)
      setStep("upsell")
    }, 2000)
  }

  const handleUpsell = (accepted: boolean) => {
    setIsProcessing(true)
    setTimeout(() => {
      setIsProcessing(false)
      setStep("success")
    }, 1500)
  }

  const handleComplete = () => {
    if (onEnterDashboard) {
      onEnterDashboard()
    } else if (onSuccess) {
      onSuccess()
    }
    onClose()
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopiedAddress(true)
    setTimeout(() => setCopiedAddress(false), 2000)
  }

  return (
    <div
      className="fixed inset-0 z-[200] overflow-y-auto"
      style={{
        background: "linear-gradient(180deg, #0a0f1a 0%, #0d1526 50%, #0a0f1a 100%)",
      }}
    >
      {/* Header */}
      <div
        className="sticky top-0 z-10 px-6 py-4"
        style={{
          background: "rgba(10, 15, 26, 0.95)",
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(255,255,255,0.05)",
        }}
      >
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <button
            onClick={onClose}
            className="flex items-center gap-2 text-white/50 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">Volver</span>
          </button>
          <div className="flex items-center gap-2">
            <img src="/images/recurso-201-402x-203.png" alt="IU Logo" className="w-20 h-20 object-contain opacity-90" />
          </div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="h-0.5 w-full bg-white/5">
        <div
          className="h-full transition-all duration-700 ease-out"
          style={{
            width:
              step === "checkout"
                ? "20%"
                : step === "payment" || step === "qr-payment"
                  ? "40%"
                  : step === "confirm"
                    ? "60%"
                    : step === "upsell"
                      ? "80%"
                      : "100%",
            background: "linear-gradient(90deg, #3b82f6, #8b5cf6)",
          }}
        />
      </div>

      {/* Steps indicator */}
      <div className="flex justify-center gap-8 py-6">
        {["Checkout", "Pago", "Confirmar", "Oferta", "Acceso"].map((label, i) => {
          const stepOrder = ["checkout", "payment", "confirm", "upsell", "success"]
          const currentIndex = step === "qr-payment" ? 1 : stepOrder.indexOf(step)
          return (
            <div key={label} className="flex items-center gap-2">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium transition-all ${
                  i === currentIndex
                    ? "bg-white text-black"
                    : i < currentIndex
                      ? "bg-green-500 text-white"
                      : "bg-white/5 text-white/30"
                }`}
              >
                {i < currentIndex ? <Check className="w-4 h-4" /> : i + 1}
              </div>
              <span className={`text-xs hidden sm:inline ${i === currentIndex ? "text-white" : "text-white/30"}`}>
                {label}
              </span>
            </div>
          )
        })}
      </div>

      {/* Main content */}
      <div className="max-w-2xl mx-auto px-6 pb-12">
        {/* STEP 1: CHECKOUT */}
        {step === "checkout" && (
          <div className="space-y-6">
            {/* Course card */}
            <div
              className="p-8 rounded-2xl"
              style={{
                background: "linear-gradient(135deg, rgba(59,130,246,0.05) 0%, rgba(139,92,246,0.05) 100%)",
                border: "1px solid rgba(255,255,255,0.05)",
              }}
            >
              <div className="flex items-start justify-between mb-6">
                <div>
                  <span className="text-xs text-white/40 tracking-widest">{currentCourse.protocol}</span>
                  <h2 className="text-2xl font-bold text-white mt-1">{currentCourse.title}</h2>
                  <p className="text-white/50 text-sm mt-2">{currentCourse.subtitle}</p>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-light text-white">${total}</p>
                  <span className="text-xs text-green-400">PRE-VENTA</span>
                </div>
              </div>
              <p className="text-white/40 text-sm leading-relaxed">{currentCourse.description}</p>
            </div>

            {/* Semester selector */}
            <div
              className="p-6 rounded-2xl"
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.05)",
              }}
            >
              <p className="text-xs text-white/40 tracking-widest mb-4">¿CUÁNDO TE GUSTARÍA EMPEZAR?</p>
              <div className="grid grid-cols-4 gap-3">
                {[
                  { id: "Q1-2025", label: "Q1 2025", date: "Enero - Marzo" },
                  { id: "Q2-2025", label: "Q2 2025", date: "Abril - Junio" },
                  { id: "Q3-2025", label: "Q3 2025", date: "Julio - Sept" },
                  { id: "Q4-2025", label: "Q4 2025", date: "Oct - Dic" },
                ].map((quarter) => (
                  <button
                    key={quarter.id}
                    onClick={() => setSelectedSemester(quarter.id)}
                    className={`p-4 rounded-xl text-center transition-all ${
                      selectedSemester === quarter.id
                        ? "bg-white/10 border-white/20"
                        : "bg-transparent border-white/5 hover:border-white/10"
                    }`}
                    style={{ border: "1px solid" }}
                  >
                    <p
                      className={`text-sm font-bold ${selectedSemester === quarter.id ? "text-white" : "text-white/60"}`}
                    >
                      {quarter.label}
                    </p>
                    <p className="text-[10px] text-white/30 mt-1">{quarter.date}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Included features */}
            <div
              className="p-6 rounded-2xl"
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.05)",
              }}
            >
              <p className="text-xs text-white/40 tracking-widest mb-4">INCLUIDO EN TU ACCESO</p>
              <div className="space-y-3">
                {[
                  "Todos los módulos del protocolo completo",
                  "Certificado verificado en Blockchain",
                  "Comunidad VIP Discord + Telegram + WhatsApp",
                  "Acceso de por vida + Actualizaciones",
                  "Soporte prioritario 24/7",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center">
                      <Check className="w-3 h-3 text-green-400" />
                    </div>
                    <span className="text-white/60 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Payment methods */}
            <div className="space-y-4">
              <p className="text-xs text-white/40 tracking-widest text-center">MÉTODO DE PAGO</p>

              <div className="grid grid-cols-5 gap-2">
                {Object.keys(cryptoInfo).map((crypto) => (
                  <button
                    key={crypto}
                    onClick={() => handleSelectCrypto(crypto)}
                    className="p-4 rounded-xl transition-all hover:bg-white/5"
                    style={{
                      background: "rgba(255,255,255,0.02)",
                      border: "1px solid rgba(255,255,255,0.05)",
                    }}
                  >
                    <span className="text-2xl block text-center">{cryptoInfo[crypto].icon}</span>
                    <span className="text-[10px] text-white/40 block text-center mt-2">{crypto}</span>
                  </button>
                ))}
              </div>

              <button
                onClick={handleSelectQR}
                className="w-full p-4 rounded-xl transition-all hover:bg-white/5 flex items-center justify-center gap-3"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  border: "1px solid rgba(255,255,255,0.05)",
                }}
              >
                <span className="text-xl">📱</span>
                <span className="text-white/60 text-sm">Pago QR LATAM (Yape, Plin, Mercado Pago, Nequi)</span>
              </button>
            </div>
          </div>
        )}

        {step === "payment" && (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-white mb-2">Método de Pago</h2>
              <p className="text-white/50 text-sm">Selecciona cómo prefieres completar tu acceso</p>
            </div>

            {/* Payment method selector */}
            <div className="grid gap-4">
              <button
                onClick={() => setPaymentMethod("crypto")}
                className={`p-4 rounded-xl text-left transition-all ${
                  paymentMethod === "crypto"
                    ? "bg-white/10 border-white/20"
                    : "bg-transparent border-white/5 hover:border-white/10"
                }`}
                style={{ border: "1px solid" }}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white font-medium">Criptomonedas</p>
                    <p className="text-white/40 text-xs">USDT, BTC, ETH, BNB</p>
                  </div>
                  <Wallet className="w-5 h-5 text-white/60" />
                </div>
              </button>

              <button
                onClick={() => setPaymentMethod("qr")}
                className={`p-4 rounded-xl text-left transition-all ${
                  paymentMethod === "qr"
                    ? "bg-white/10 border-white/20"
                    : "bg-transparent border-white/5 hover:border-white/10"
                }`}
                style={{ border: "1px solid" }}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white font-medium">Transferencia QR</p>
                    <p className="text-white/40 text-xs">LATAM Banks</p>
                  </div>
                  <QrCode className="w-5 h-5 text-white/60" />
                </div>
              </button>
            </div>

            {paymentMethod === "crypto" && (
              <div
                className="p-6 rounded-2xl"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  border: "1px solid rgba(255,255,255,0.05)",
                }}
              >
                <p className="text-white text-sm mb-4">Selecciona tu criptomoneda preferida:</p>
                <div className="grid grid-cols-3 gap-3 mb-6">
                  {["USDC", "USDT", "BTC", "ETH", "BNB", "SOL"].map((crypto) => (
                    <button
                      key={crypto}
                      onClick={() => setSelectedCrypto(crypto)}
                      className={`p-3 rounded-lg text-center transition-all ${
                        selectedCrypto === crypto
                          ? "bg-white/10 border-white/20"
                          : "bg-transparent border-white/5 hover:border-white/10"
                      }`}
                      style={{ border: "1px solid" }}
                    >
                      <p className="text-lg mb-1">{cryptoInfo[crypto]?.icon}</p>
                      <p className="text-white text-sm font-bold">{crypto}</p>
                    </button>
                  ))}
                </div>

                {selectedCrypto && (
                  <div
                    className="p-4 rounded-xl mb-4"
                    style={{
                      background: "rgba(34,197,94,0.1)",
                      border: "1px solid rgba(34,197,94,0.3)",
                    }}
                  >
                    <p className="text-green-400 text-sm font-bold mb-3 text-center">
                      Envía {selectedCrypto} a esta dirección:
                    </p>

                    {/* QR Code placeholder */}
                    <div className="flex justify-center mb-4">
                      <div
                        className="w-40 h-40 rounded-xl flex items-center justify-center"
                        style={{
                          background: "white",
                          padding: "8px",
                        }}
                      >
                        <div className="w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMSAyMSI+PHBhdGggZmlsbD0iIzAwMCIgZD0iTTAgMGg3djdIMHptMiAzaDN2M0gyem0xMi0yaDd2N2gtN3ptMiAzaDN2M2gtM3pNMCAxNGg3djdIMHptMiAzaDN2M0gyem00LTEyaDFWM2gxVjJoMXYxaDJ2MUg5djFoMlY0aDFWMmgxdjFoMXYxaC0xdjJoMXYxaC0yVjZoLTF2MUg5VjZINnYxSDV2MUg0VjZINXYtMkg0VjNoMXYxem00IDRoMXYxaC0xem0xIDFoMXYxaC0xem0tMSAxaDF2MWgtMXptMSAxaDF2MWgtMXptMSAwdjFoMXYtMXptMS0xaDF2MWgtMXptMC0yaDF2MWgtMXptMS0xaDF2MWgtMXptMSAxaDF2MWgtMXptMCAxdjFoMXYtMXptMSAxaDF2MWgtMXptMSAxaDF2MWgtMXptMCAxdjFoMXYtMXptMC0zaDF2MWgtMXptMC0yaDF2MWgtMXptMCAxdjFoMXYtMXptMSAyaDF2MWgtMXptMC0yaDF2MWgtMXptMC0yaDF2MWgtMXptLTMgMmgxdjFoLTF6bS03IDloMXYxSDV6bTEgMWgxdjFINnptMSAxaDF2MUg3em0xIDF2MWgxdi0xem0wLTJoMXYxSDh6bTEtMWgxdjFIOXptMS0xaDF2MWgtMXptMS0xaDF2MWgtMXptMSAxaDF2MWgtMXptMCAxdjFoMXYtMXptMSAxaDF2MWgtMXptMSAxaDF2MWgtMXptMCAxdjFoMXYtMXptMC0zaDF2MWgtMXptMC0yaDF2MWgtMXptMCAxdjFoMXYtMXptMSAyaDF2MWgtMXptMC0yaDF2MWgtMXptMC0yaDF2MWgtMXptLTMgMmgxdjFoLTF6bS0xIDF2MWgxdi0xem0tMSAwdi0xaC0xdjFoMXptLTEgMHYxaC0xdi0xaDF6bS0xIDBoLTF2MWgxdi0xem0tMSAwdi0xSDl2MWgxem0tMSAwaC0xdjFoMXYtMXptLTEgMHYtMUg3djFoMXptMCAyaDF2MUg3em0yIDBoMXYxSDl6bTEgMWgxdjFoLTF6Ii8+PC9zdmc+')] bg-contain bg-center bg-no-repeat"></div>
                      </div>
                    </div>

                    {/* Wallet Address */}
                    <div className="space-y-2">
                      <p className="text-white/60 text-xs text-center">
                        Dirección de Wallet ({walletAddresses[selectedCrypto]?.network}):
                      </p>
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          readOnly
                          value={walletAddresses[selectedCrypto]?.address || ""}
                          className="flex-1 bg-black/30 border border-white/10 rounded-lg px-3 py-2 text-white text-xs font-mono"
                        />
                        <button
                          onClick={() => copyToClipboard(walletAddresses[selectedCrypto]?.address || "")}
                          className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
                        >
                          <Copy className="w-4 h-4 text-white" />
                        </button>
                      </div>
                      {copiedAddress && <p className="text-green-400 text-xs text-center">¡Dirección copiada!</p>}
                    </div>

                    <div className="mt-4 p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
                      <p className="text-yellow-400 text-xs text-center">
                        Monto a enviar: <strong>${total} USD</strong> en {selectedCrypto}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}

            {paymentMethod === "qr" && (
              <div
                className="p-6 rounded-2xl"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  border: "1px solid rgba(255,255,255,0.05)",
                }}
              >
                <p className="text-white text-sm mb-4">Selecciona tu método de pago QR LATAM:</p>
                <div className="grid grid-cols-2 gap-3 mb-6">
                  {qrPaymentMethods.map((method) => (
                    <button
                      key={method.id}
                      onClick={() => setSelectedPaymentType("qr")}
                      className="p-4 rounded-lg text-center transition-all hover:bg-white/10"
                      style={{
                        background: "rgba(255,255,255,0.03)",
                        border: "1px solid rgba(255,255,255,0.1)",
                      }}
                    >
                      <p className="text-white text-sm font-bold">{method.name}</p>
                      <p className="text-white/40 text-xs">{method.country}</p>
                    </button>
                  ))}
                </div>

                <div
                  className="p-4 rounded-xl mb-4"
                  style={{
                    background: "rgba(59,130,246,0.1)",
                    border: "1px solid rgba(59,130,246,0.3)",
                  }}
                >
                  <p className="text-blue-400 text-sm font-bold mb-3 text-center">Escanea el código QR para pagar:</p>

                  {/* QR Code placeholder */}
                  <div className="flex justify-center mb-4">
                    <div
                      className="w-40 h-40 rounded-xl flex items-center justify-center"
                      style={{
                        background: "white",
                        padding: "8px",
                      }}
                    >
                      <div className="w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMSAyMSI+PHBhdGggZmlsbD0iIzAwMCIgZD0iTTAgMGg3djdIMHptMiAzaDN2M0gyem0xMi0yaDd2N2gtN3ptMiAyaDN2M2gtM3pNMCAxNGg3djdIMHptMiAyaDN2M0gyem00LTEyaDFWM2gxVjJoMXYxaDJ2MUg5djFoMlY0aDFWMmgxdjFoMXYxaC0xdjJoMXYxaC0yVjZoLTF2MUg5VjZINnYxSDV2MUg0VjZINXYtMkg0VjNoMXYxem00IDRoMXYxaC0xem0xIDFoMXYxaC0xem0tMSAxaDF2MWgtMXptMSAxaDF2MWgtMXptMSAwdjFoMXYtMXptMS0xaDF2MWgtMXptMC0yaDF2MWgtMXptMS0xaDF2MWgtMXptMSAxaDF2MWgtMXptMCAxdjFoMXYtMXptMSAxaDF2MWgtMXptMSAxaDF2MWgtMXptMCAxdjFoMXYtMXptMC0zaDF2MWgtMXptMC0yaDF2MWgtMXptMCAxdjFoMXYtMXptMSAyaDF2MWgtMXptMC0yaDF2MWgtMXptMC0yaDF2MWgtMXptLTMgMmgxdjFoLTF6bS03IDloMXYxSDV6bTEgMWgxdjFINnptMSAxaDF2MUg3em0xIDF2MWgxdi0xem0wLTJoMXYxSDh6bTEtMWgxdjFIOXptMS0xaDF2MWgtMXptMS0xaDF2MWgtMXptMSAxaDF2MWgtMXptMCAxdjFoMXYtMXptMSAxaDF2MWgtMXptMSAxaDF2MWgtMXptMCAxdjFoMXYtMXptMC0zaDF2MWgtMXptMC0yaDF2MWgtMXptMCAxdjFoMXYtMXptMSAyaDF2MWgtMXptMC0yaDF2MWgtMXptMC0yaDF2MWgtMXptLTMgMmgxdjFoLTF6bS0xIDF2MWgxdi0xem0tMSAwdi0xaC0xdjFoMXptLTEgMHYxaC0xdi0xaDF6bS0xIDBoLTF2MWgxdi0xem0tMSAwdi0xSDl2MWgxem0tMSAwaC0xdjFoMXYtMXptLTEgMHYtMUg3djFoMXptMCAyaDF2MUg3em0yIDBoMXYxSDl6bTEgMWgxdjFoLTF6Ii8+PC9zdmc+')] bg-contain bg-center bg-no-repeat"></div>
                    </div>
                  </div>

                  <div className="mt-4 p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
                    <p className="text-yellow-400 text-xs text-center">
                      Monto a pagar: <strong>${total} USD</strong>
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div className="mb-4">
              <label className="text-xs text-gray-400 mb-2 block">Hash de Transacción (TX ID):</label>
              <input
                type="text"
                value={txHash}
                onChange={(e) => setTxHash(e.target.value)}
                placeholder="0x... o el hash de tu transacción"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-white/30"
              />
            </div>

            {paymentError && (
              <div className="flex items-center gap-2 text-red-400 text-sm mb-4">
                <AlertCircle className="w-4 h-4" />
                {paymentError}
              </div>
            )}

            <div className="flex gap-3">
              <button
                onClick={() => setStep("checkout")}
                className="px-6 py-3 rounded-xl bg-white/5 text-white/60 hover:bg-white/10 transition-all"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleConfirmPayment}
                className="flex-1 py-4 rounded-xl font-bold text-black transition-all hover:opacity-90"
                style={{ background: "linear-gradient(135deg, #ffffff 0%, #e0e0e0 100%)" }}
              >
                VERIFICAR PAGO
                <ArrowRight className="w-4 h-4 inline ml-2" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: CONFIRM */}
        {step === "confirm" && (
          <div className="p-6 md:p-8 text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-yellow-400/20 to-yellow-600/20 rounded-full flex items-center justify-center mx-auto mb-6 border border-yellow-400/30">
              <div className="w-12 h-12 border-4 border-yellow-400/30 border-t-yellow-400 rounded-full animate-spin"></div>
            </div>

            <h2 className="text-2xl font-bold text-white mb-2">Verificando Pago</h2>
            <p className="text-gray-400 text-sm mb-6">Estamos confirmando tu transacción...</p>

            <div className="bg-white/5 rounded-xl p-4 mb-6 border border-white/10 text-left">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-400">Método:</span>
                <span className="text-white font-medium">
                  {selectedPaymentType === "qr" ? "QR LATAM" : selectedCrypto}
                </span>
              </div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-400">Monto:</span>
                <span className="text-yellow-400 font-bold">${total} USD</span>
              </div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-400">Semestre:</span>
                <span className="text-white">
                  {selectedSemester === "Q1-2025"
                    ? "Q1 2025"
                    : selectedSemester === "Q2-2025"
                      ? "Q2 2025"
                      : selectedSemester === "Q3-2025"
                        ? "Q3 2025"
                        : "Q4 2025"}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Referencia:</span>
                <span className="text-green-400 font-mono text-xs">{txHash.substring(0, 20)}...</span>
              </div>
            </div>

            <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-4 mb-6">
              <p className="text-blue-400 text-sm">
                <Clock className="w-4 h-4 inline mr-2" />
                La verificación puede tomar entre 1-5 minutos.
              </p>
            </div>

            <button
              onClick={handlePaymentVerified}
              disabled={isProcessing}
              className="w-full py-4 bg-gradient-to-r from-green-500 to-green-600 text-white font-bold rounded-xl hover:scale-[1.02] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isProcessing ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  VERIFICANDO...
                </>
              ) : (
                <>
                  <Check className="w-5 h-5" />
                  PAGO VERIFICADO - CONTINUAR
                </>
              )}
            </button>
          </div>
        )}

        {/* STEP 4: UPSELL */}
        {step === "upsell" && (
          <div className="p-6 md:p-8 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-500/20 text-red-400 text-xs font-bold rounded-full mb-4 border border-red-500/50 animate-pulse">
              <Zap className="w-4 h-4 inline mr-2" />
              ESPERA! OFERTA ÚNICA - SOLO AHORA
            </div>

            <h2 className="text-2xl font-bold text-white mb-2">¿Quieres el Pack Premium?</h2>
            <p className="text-gray-400 text-sm mb-6">Esta oferta no estará disponible después</p>

            <div className="bg-gradient-to-b from-white/10 to-white/5 border border-white/10 rounded-xl p-6 mb-6 text-left">
              <div className="flex items-center gap-2 mb-4">
                <Gift className="w-5 h-5 text-green-400" />
                <span className="text-white font-bold">Incluye:</span>
              </div>
              <ul className="space-y-3 text-sm text-gray-300">
                <li className="flex gap-3">
                  <div className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center">
                    <Check className="w-3 h-3 text-green-400" />
                  </div>
                  <span>
                    <strong className="text-white">Mentorías 1-a-1</strong> con expertos
                  </span>
                </li>
                <li className="flex gap-3">
                  <div className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center">
                    <Check className="w-3 h-3 text-green-400" />
                  </div>
                  <span>
                    <strong className="text-white">Templates & Scripts Premium</strong> listos para usar
                  </span>
                </li>
                <li className="flex gap-3">
                  <div className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center">
                    <Check className="w-3 h-3 text-green-400" />
                  </div>
                  <span>
                    <strong className="text-white">Acceso VIP</strong> a eventos exclusivos
                  </span>
                </li>
              </ul>
              <div className="mt-6 pt-4 border-t border-white/10 flex justify-between items-center">
                <div>
                  <span className="text-gray-400 text-sm">Precio Normal:</span>
                  <span className="ml-2 line-through text-gray-500">$197</span>
                </div>
                <div className="text-right">
                  <span className="text-green-400 font-bold text-2xl">${UPSELL_PRICE} USD</span>
                  <span className="block text-green-400/70 text-xs">Solo hoy</span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <button
                onClick={() => handleUpsell(true)}
                disabled={isProcessing}
                className="w-full py-4 bg-gradient-to-r from-green-500 to-green-600 text-white font-bold rounded-xl hover:scale-[1.02] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isProcessing ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                ) : (
                  <>
                    <Check className="w-5 h-5" />
                    SÍ, AGREGAR POR ${UPSELL_PRICE} USD
                  </>
                )}
              </button>

              <button
                onClick={() => handleUpsell(false)}
                disabled={isProcessing}
                className="w-full py-3 text-gray-500 text-sm hover:text-gray-300 transition-colors"
              >
                No gracias, continuar sin esto
              </button>
            </div>
          </div>
        )}

        {/* STEP 5: SUCCESS */}
        {step === "success" && (
          <div className="text-center py-12">
            <div className="flex items-center justify-center gap-4 mb-8">
              <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center">
                <Check className="w-8 h-8 text-green-400" />
              </div>
              <img src="/images/recurso-201-402x-203.png" alt="IU Logo" className="w-24 h-24 object-contain" />
            </div>

            <h2 className="text-2xl font-bold text-white mb-2">Pago Confirmado</h2>
            <p className="text-white/50 text-sm mb-8">Tu acceso está siendo procesado</p>

            <button
              onClick={handleComplete}
              className="px-12 py-4 rounded-xl text-black font-medium transition-all hover:scale-105"
              style={{
                background: "linear-gradient(135deg, #ffffff, #e0e0e0)",
                boxShadow: "0 10px 40px rgba(255,255,255,0.1)",
              }}
            >
              BIENVENIDO A IU
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
