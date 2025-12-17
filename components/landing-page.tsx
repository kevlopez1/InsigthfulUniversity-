"use client"
import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  ChevronRight,
  Video,
  Bot,
  Cpu,
  Sparkles,
  Award,
  Globe,
  Languages,
  Users,
  TrendingUp,
  DollarSign,
  Rocket,
  Brain,
  ArrowLeft,
  Shield,
  X,
  MessageCircle,
  Send,
  Code,
  Menu,
  Newspaper,
  Building2,
  Volume2,
  VolumeX,
  Check,
  ChevronDown,
  ChevronUp,
} from "lucide-react"
import { FunnelCheckout } from "./funnel-checkout"
import { StudentDashboard } from "./student-dashboard"
import { B2BLanding } from "./b2b-landing"

// FAQ Item component (assuming it's defined elsewhere or will be added)
const FAQItem = ({ question, answer }: { question: string; answer: string }) => {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <div
      className="rounded-xl p-6 cursor-pointer transition-all duration-300"
      style={{
        background: "rgba(30,58,95,0.2)",
        border: "1px solid rgba(255,255,255,0.1)",
      }}
      onClick={() => setIsOpen(!isOpen)}
    >
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-white font-bold text-lg">{question}</h3>
        {isOpen ? <ChevronUp className="w-5 h-5 text-white/60" /> : <ChevronDown className="w-5 h-5 text-white/60" />}
      </div>
      <p
        className={`text-white/60 text-sm transition-all duration-300 overflow-hidden ${isOpen ? "max-h-40" : "max-h-0"}`}
      >
        {answer}
      </p>
    </div>
  )
}

interface LandingPageProps {
  onEnterDashboard?: () => void
  onOpenCheckout?: () => void
  onBack?: () => void
}

export function LandingPage({ onEnterDashboard, onOpenCheckout, onBack }: LandingPageProps) {
  const [showIntro, setShowIntro] = useState(false)
  const [isCourseOpen, setIsCourseOpen] = useState(false)
  const [selectedLanguage, setSelectedLanguage] = useState<"es" | "en" | null>(null)
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false)
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<"crypto" | "card" | null>(null)
  const [selectedPaymentRegion, setSelectedPaymentRegion] = useState<"international" | "bolivia" | null>(null)
  const [showCourseContent, setShowCourseContent] = useState(false)
  const [showFunnelCheckout, setShowFunnelCheckout] = useState(false)
  const [showFunnelCheckoutInCourse, setShowFunnelCheckoutInCourse] = useState(false)
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null)
  const [hasScrolled, setHasScrolled] = useState(false)
  const mainRef = useRef<HTMLDivElement>(null)
  const [showCheckout, setShowCheckout] = useState(false)
  const [showAgentCheckout, setShowAgentCheckout] = useState(false)
  const [showProtocolSelector, setShowProtocolSelector] = useState(false)
  const [selectedProtocolId, setSelectedProtocolId] = useState<string | null>(null)
  const [showLeadForm, setShowLeadForm] = useState(false)
  const [showDashboard, setShowDashboard] = useState(false)

  const [showSideMessage, setShowSideMessage] = useState(true)
  const [sideMessageIndex, setSideMessageIndex] = useState(0)

  const [showSidebar, setShowSidebar] = useState(false)

  const sideMessages = [
    "La IA reemplazará el 70% de los trabajos en los próximos años",
    "El 85% de los empleos de 2030 aún no existen",
    "Las empresas con IA son 40% más productivas",
    "Goldman Sachs: 300 millones de trabajos serán automatizados",
  ]

  const [showNews, setShowNews] = useState(false)
  const [showNewsPage, setShowNewsPage] = useState(false)
  const [showB2BLanding, setShowB2BLanding] = useState(false)

  const [videoMuted, setVideoMuted] = useState(false)
  const videoRef = useRef<HTMLIFrameElement>(null)

  // State for the new modal
  const [showModal, setShowModal] = useState(false)

  const protocolModules: Record<string, string[]> = {
    "insightful-code": [
      "Módulo 1: Fundamentos de desarrollo con AI",
      "Módulo 2: Prompt Engineering avanzado",
      "Módulo 3: Arquitectura de software moderna",
      "Módulo 4: Despliegue y automatización",
      "Módulo 5: Monetización y freelancing",
    ],
    "content-creator": [
      "Módulo 1: Estrategia de contenido viral",
      "Módulo 2: Automatización con AI",
      "Módulo 3: Edición y postproducción",
      "Módulo 4: Crecimiento exponencial",
      "Módulo 5: Monetización multicanal",
    ],
    "agent-architect": [
      "Módulo 1: Fundamentos de agentes autónomos",
      "Módulo 2: Desarrollo de agentes con LangChain",
      "Módulo 3: Integración DeFi y Web3",
      "Módulo 4: Trading automatizado",
      "Módulo 5: Tokenización y lanzamiento",
    ],
    "ai-workforce": [
      "Módulo 1: Análisis de procesos empresariales",
      "Módulo 2: Diseño de workforce AI",
      "Módulo 3: Implementación de agentes",
      "Módulo 4: Integración con sistemas existentes",
      "Módulo 5: Escalamiento y optimización",
    ],
    "global-english": [
      "Módulo 1: Fundamentos de inglés con AI",
      "Módulo 2: Conversación práctica",
      "Módulo 3: Inglés de negocios",
      "Módulo 4: Presentaciones y networking",
      "Módulo 5: Fluidez avanzada",
    ],
  }

  const [expandedProtocol, setExpandedProtocol] = useState<string | null>(null)

  useEffect(() => {
    if (!showSideMessage) return
    const interval = setInterval(() => {
      setSideMessageIndex((prev) => (prev + 1) % sideMessages.length)
    }, 8000)
    return () => clearInterval(interval)
  }, [showSideMessage])

  const courses = [
    {
      id: "software-architect",
      title: "INSIGHTFUL CODE",
      subtitle: "Crea Apps y Webs con IA Generativa",
      duration: "10 semanas",
      price: "$0",
      icon: Code,
      available: true,
      color: "white",
    },
    {
      id: "content-creator",
      title: "CONTENT CREATOR CON AI",
      subtitle: "De Creador Invisible a Influencer Automatizado",
      duration: "6 semanas",
      price: "$0",
      icon: Video,
      available: true,
      color: "white",
    },
    {
      id: "agent-architect",
      title: "THE AGENT ARCHITECT",
      subtitle: "Dominio de IA Autónoma & DeFi",
      duration: "12 semanas",
      price: "$0",
      icon: Cpu,
      available: true,
      color: "white",
    },
    {
      id: "ai-workforce",
      title: "AI WORKFORCE ARCHITECT",
      subtitle: "El Reemplazo de la Nómina - Agentes Autónomos",
      duration: "8 semanas",
      price: "$0",
      icon: Bot,
      available: true,
      color: "white",
    },
  ]

  const protocols = [
    {
      id: "insightful-code",
      title: "INSIGHTFUL CODE",
      subtitle: "LA TRANSFORMACIÓN DE LOS DESARROLLADORES",
      duration: "10 semanas",
      price: "$0",
      icon: Code,
      available: true,
      color: "white",
    },
    {
      id: "content-creator",
      title: "LA MÁQUINA DE VIRALIDAD AUTÓNOMA",
      subtitle: "El sistema para automatizar tu fábrica de contenido y escalar ingresos 10X",
      duration: "6 semanas",
      price: "$0",
      icon: Video,
      available: true,
      color: "white",
    },
    {
      id: "agent-architect",
      title: "THE AGENT ARCHITECT",
      subtitle: "DOMINIO DE IA AUTÓNOMA & DEFI",
      duration: "12 semanas",
      price: "$0",
      icon: Cpu,
      available: true,
      color: "white",
    },
    {
      id: "ai-workforce",
      title: "AI WORKFORCE ARCHITECT",
      subtitle: "EL REEMPLAZO DE LA NÓMINA - AGENTES AUTÓNOMOS",
      duration: "8 semanas",
      price: "$0",
      icon: Bot,
      available: true,
      color: "white",
    },
  ]

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" })
      setShowSidebar(false)
    }
  }

  const handleProtocolSelect = (protocolId: string) => {
    setSelectedProtocolId(protocolId)
    setShowProtocolSelector(false)
    setShowFunnelCheckout(true)
  }

  const courseDescriptions = [
    "INSIGHTFUL CODE",
    "CONTENT CREATOR CON AI",
    "THE AGENT ARCHITECT",
    "AI WORKFORCE ARCHITECT",
  ]

  useEffect(() => {
    const handleScroll = () => {
      if (mainRef.current) {
        setHasScrolled(mainRef.current.scrollTop > 50)
      }
    }
    const ref = mainRef.current
    ref?.addEventListener("scroll", handleScroll)
    return () => ref?.removeEventListener("scroll", handleScroll)
  }, [])

  const ambitionLevels = ["Estudiante", "Emprendedor", "Visionario", "Arquitecto de Realidad"]
  const [leadProtocol, setLeadProtocol] = useState("")
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null)

  const features: { icon: any; title: string; desc: string }[] = []

  useEffect(() => {
    // Prevent screenshots via keyboard shortcuts
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === "PrintScreen" ||
        (e.ctrlKey && e.shiftKey && e.key === "S") ||
        (e.metaKey && e.shiftKey && (e.key === "3" || e.key === "4" || e.key === "5"))
      ) {
        e.preventDefault()
        document.body.style.filter = "blur(10px)"
        setTimeout(() => {
          document.body.style.filter = "none"
        }, 500)
      }
    }

    // Prevent right-click context menu
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault()
    }

    document.addEventListener("keydown", handleKeyDown)
    document.addEventListener("contextmenu", handleContextMenu)

    return () => {
      document.removeEventListener("keydown", handleKeyDown)
      document.removeEventListener("contextmenu", handleContextMenu)
    }
  }, [])

  if (showB2BLanding) {
    return <B2BLanding onBack={() => setShowB2BLanding(false)} />
  }

  if (showNewsPage) {
    return (
      <div
        className="fixed inset-0 z-[200] overflow-y-auto"
        style={{
          background: "linear-gradient(180deg, #0a1628 0%, #0d1f3c 50%, #0a1628 100%)",
        }}
      >
        <div
          className="sticky top-0 z-10 flex items-center justify-between px-6 py-4"
          style={{
            background: "rgba(10,22,40,0.9)",
            backdropFilter: "blur(20px)",
            borderBottom: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <button
            onClick={() => setShowNewsPage(false)}
            className="flex items-center gap-2 text-white/70 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="text-sm tracking-wider">VOLVER</span>
          </button>
        </div>
        <div className="max-w-6xl mx-auto px-6 py-12">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
              <h1
                className="text-3xl md:text-5xl font-bold text-white tracking-wide"
                style={{ textShadow: "0 0 20px rgba(255,255,255,0.2)" }}
              >
                Insightful News
              </h1>
            </div>
            <p className="text-white/60 text-lg">Lo que los gigantes tecnológicos están construyendo ahora mismo</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "BLACKROCK",
                tag: "TOKENIZACIÓN",
                desc: "Tokenizando $10+ billones en activos reales. El fondo más grande del mundo ya está en blockchain.",
                quote: '"La tokenización será la próxima evolución de los mercados" - Larry Fink, CEO',
                image: "/blackrock-tokenization-blockchain-digital-assets-d.jpg",
              },
              {
                title: "TESLA & NEURALINK",
                tag: "ROBÓTICA",
                desc: "Optimus reemplazará trabajadores. Neuralink conecta cerebros a computadoras.",
                quote: '"Optimus será más valioso que todo lo demás combinado" - Elon Musk',
                image: "/tesla-optimus-robot-humanoid-factory-futuristic-da.jpg",
              },
              {
                title: "CHINA: 1M ROBOTS 2025",
                tag: "CHINA",
                desc: "Producción masiva de robots humanoides. Unitree, Figure compitiendo por automatizar todo.",
                quote: '"La carrera por AGI está en su fase final" - DeepSeek',
                image: "/china-humanoid-robots-mass-production-factory-futu.jpg",
              },
              {
                title: "OPENAI & GPT-5",
                tag: "GPT-5",
                desc: "GPT-5 promete razonamiento a nivel PhD. Agentes que ejecutan tareas complejas.",
                quote: '"GPT-5 será el avance más grande de la humanidad" - Sam Altman',
                image: "/openai-gpt-5-artificial-intelligence-neural-networ.jpg",
              },
              {
                title: "BOTS DE TRADING AI",
                tag: "TRADING",
                desc: "Algoritmos que operan 24/7 sin emociones. El 80% del volumen de trading ya es automatizado.",
                quote: '"Los humanos no pueden competir con máquinas" - Renaissance',
                image: "/ai-trading-bot-cryptocurrency-charts-green-profits.jpg",
              },
              {
                title: "VIRTUALS PROTOCOL",
                tag: "WEB3",
                desc: "Agentes de IA tokenizados. Lanza tu agente como IPO y gana royalties.",
                quote: '"Los agentes son la nueva clase de activos" - Virtuals Protocol',
                image: "/virtuals-protocol-ai-agents-tokens-crypto-futurist.jpg",
              },
            ].map((news, i) => (
              <div
                key={i}
                className="relative overflow-hidden rounded-2xl transition-all duration-300 hover:scale-105"
                style={{
                  background: "linear-gradient(135deg, rgba(30,58,95,0.3), rgba(0,0,0,0.6))",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
              >
                <div className="h-32 overflow-hidden">
                  <img
                    src={news.image || "/placeholder.svg"}
                    alt={news.title}
                    className="w-full h-full object-cover opacity-70"
                  />
                </div>
                <div className="p-6">
                  <div className="absolute top-4 right-4">
                    <span
                      className="px-3 py-1 rounded-full text-xs font-bold"
                      style={{ background: "rgba(30,58,95,0.8)", color: "#fff" }}
                    >
                      {news.tag}
                    </span>
                  </div>
                  <h3 className="text-xl font-black text-white mb-3">{news.title}</h3>
                  <p className="text-white/70 text-sm mb-3">{news.desc}</p>
                  <p className="text-white/50 text-xs italic">{news.quote}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  // Render StudentDashboard when showDashboard is true
  if (showDashboard) {
    return <StudentDashboard onBack={() => setShowDashboard(false)} />
  }

  if (showCourseContent) {
    return (
      <StudentDashboard
        onBack={() => {
          setShowCourseContent(false)
          onEnterDashboard?.()
        }}
      />
    )
  }

  // Render FunnelCheckout
  if (showFunnelCheckout) {
    return (
      <FunnelCheckout
        onClose={() => {
          setShowFunnelCheckout(false)
          setSelectedProtocolId(null)
        }}
        onEnterDashboard={() => {
          setShowFunnelCheckout(false)
          setSelectedProtocolId(null)
          setShowDashboard(true)
        }}
        courseId={selectedProtocolId || "software-architect"}
      />
    )
  }

  if (isCourseOpen) {
    return (
      <div
        className="fixed inset-0 z-[200] overflow-y-auto"
        style={{
          background: "linear-gradient(180deg, #0a1628 0%, #0d1f3c 50%, #0a1628 100%)",
        }}
      >
        {/* Top Bar */}
        <div
          className="sticky top-0 z-10 flex items-center justify-between px-6 py-4"
          style={{
            background: "rgba(10,22,40,0.9)",
            backdropFilter: "blur(20px)",
            borderBottom: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <button
            onClick={() => {
              if (showFunnelCheckoutInCourse) {
                setShowFunnelCheckoutInCourse(false)
              } else if (selectedCourse) {
                setSelectedCourse(null)
              } else {
                setIsCourseOpen(false)
              }
            }}
            className="flex items-center gap-2 text-white/70 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="text-sm tracking-wider">
              {showFunnelCheckoutInCourse ? "VOLVER AL CATÁLOGO" : selectedCourse ? "VOLVER AL CATÁLOGO" : "VOLVER"}
            </span>
          </button>
          <div
            className="px-4 py-2 rounded-full text-sm font-bold"
            style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.2)",
            }}
          >
            <span className="text-white/80">2026 - 2030</span>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto px-6 py-12">
          <AnimatePresence mode="wait">
            {showFunnelCheckoutInCourse ? (
              <motion.div
                key="funnel-checkout-in-course"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <FunnelCheckout
                  onClose={() => setShowFunnelCheckoutInCourse(false)}
                  courseId={selectedCourse || "software-architect"}
                  onEnterDashboard={() => {
                    setShowFunnelCheckoutInCourse(false)
                    setIsCourseOpen(false)
                    setShowDashboard(true)
                  }}
                />
              </motion.div>
            ) : (
              <motion.div
                key="course-catalog"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="text-center"
              >
                <h1
                  className="text-4xl md:text-6xl lg:text-8xl font-black text-white mb-4 tracking-tight"
                  style={{ textShadow: "0 0 60px rgba(255,255,255,0.3)" }}
                >
                  THE LIVE OPERATING SYSTEM
                </h1>
                <p className="text-white/60 text-lg mb-12">Selecciona tu programa de certificación</p>

                {/* Course Marquee */}
                <div className="w-full overflow-hidden mb-12 relative">
                  <div
                    className="absolute left-0 top-0 bottom-0 w-20 z-10"
                    style={{ background: "linear-gradient(to right, #0a1628, transparent)" }}
                  />
                  <div
                    className="absolute right-0 top-0 bottom-0 w-20 z-10"
                    style={{ background: "linear-gradient(to left, #0a1628, transparent)" }}
                  />
                  <div className="flex animate-marquee whitespace-nowrap">
                    {[...courseDescriptions, ...courseDescriptions].map((desc, i) => (
                      <span
                        key={i}
                        className="mx-8 text-white/20 text-sm font-bold tracking-[0.2em] inline-flex items-center gap-4"
                      >
                        {desc}
                        <span className="w-2 h-2 rounded-full bg-white/20" />
                      </span>
                    ))}
                  </div>
                </div>

                {/* Courses Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {courses.map((course) => (
                    <motion.button
                      key={course.id}
                      onClick={() => {
                        if (course.available) {
                          setSelectedCourse(course.id)
                          setShowFunnelCheckoutInCourse(true)
                        }
                      }}
                      disabled={!course.available}
                      whileHover={course.available ? { scale: 1.02 } : {}}
                      whileTap={course.available ? { scale: 0.98 } : {}}
                      className={`relative p-6 rounded-2xl text-left transition-all duration-300 ${
                        course.available ? "hover:border-white/40" : "cursor-not-allowed opacity-50"
                      }`}
                      style={{
                        background: "rgba(255,255,255,0.02)",
                        border: "1px solid rgba(255,255,255,0.1)",
                      }}
                    >
                      {course.available ? (
                        <div
                          className="absolute top-3 right-3 px-2 py-1 rounded text-[10px] font-bold tracking-wider"
                          style={{
                            background: "rgba(34, 197, 94, 0.2)",
                            color: "#22c55e",
                            border: "1px solid rgba(34, 197, 94, 0.3)",
                          }}
                        >
                          PRE-VENTA
                        </div>
                      ) : (
                        <div
                          className="absolute top-3 right-3 px-2 py-1 rounded text-[10px] font-bold tracking-wider"
                          style={{
                            background: "rgba(255,255,255,0.1)",
                            color: "rgba(255,255,255,0.5)",
                          }}
                        >
                          PRÓXIMAMENTE
                        </div>
                      )}

                      <course.icon className="w-10 h-10 text-white/60 mb-4" />
                      <h3 className="text-white font-bold text-lg mb-1">{course.title}</h3>
                      <p className="text-white/50 text-sm mb-4">{course.subtitle}</p>

                      <div className="flex items-center justify-between">
                        <span className="text-white/40 text-xs">{course.duration}</span>
                        <span className="text-white font-bold">{course.price}</span>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    )
  }

  if (showLeadForm) {
    return (
      <div className="fixed inset-0 z-[200] bg-black/95 overflow-y-auto">
        <div className="min-h-screen flex flex-col items-center justify-start pt-8 pb-16 px-4">
          <div className="w-full max-w-md flex justify-end mb-4">
            <button
              onClick={() => setShowLeadForm(false)}
              className="w-10 h-10 rounded-full flex items-center justify-center transition-colors"
              style={{ background: "rgba(255,255,255,0.1)" }}
            >
              <X className="w-5 h-5 text-white" />
            </button>
          </div>

          <div className="mb-6">
            <div className="relative w-24 h-24" style={{ animation: "float 6s ease-in-out infinite" }}>
              <img
                src="/images/recurso-204-402x-202.png"
                alt="Insightful University Logo"
                className="w-full h-full object-contain drop-shadow-2xl"
                style={{ filter: "drop-shadow(0 0 20px rgba(255,255,255,0.4))" }}
              />
            </div>
          </div>

          <h2 className="text-xl sm:text-2xl font-black text-center mb-2 px-2 text-white">POSTULAR A CUPO FUNDADOR</h2>
          <p className="text-white/60 text-center mb-8 text-sm px-4 max-w-sm">
            Nuestra misión es traer la educación de Silicon Valley a Latinoamérica
          </p>

          <div
            className="w-full max-w-md rounded-2xl p-6"
            style={{
              background: "linear-gradient(135deg, rgba(30,58,95,0.2), rgba(0,0,0,0.6))",
              border: "1px solid rgba(255,255,255,0.2)",
            }}
          >
            <form
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault()
                setShowLeadForm(false)
              }}
            >
              <div>
                <label className="text-white/70 text-sm mb-1 block">Nombre completo</label>
                <input
                  type="text"
                  placeholder="Tu nombre"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-white/50"
                  required
                />
              </div>
              <div>
                <label className="text-white/70 text-sm mb-1 block">Email</label>
                <input
                  type="email"
                  placeholder="tu@email.com"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-white/50"
                  required
                />
              </div>
              <div>
                <label className="text-white/70 text-sm mb-1 block">WhatsApp (con código de país)</label>
                <input
                  type="tel"
                  placeholder="+1 234 567 8900"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-white/50"
                  required
                />
              </div>
              <div>
                <label className="text-white/70 text-sm mb-1 block">¿Cuál es tu nivel de ambición?</label>
                <select className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-white/50">
                  {ambitionLevels.map((level) => (
                    <option key={level} value={level} className="bg-black">
                      {level}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-white/70 text-sm mb-1 block">¿Qué protocolo te interesa?</label>
                <select
                  value={leadProtocol}
                  onChange={(e) => setLeadProtocol(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-white/50"
                >
                  <option value="" className="bg-black">
                    Selecciona un protocolo
                  </option>
                  <option value="software-architect" className="bg-black">
                    Insightful Code
                  </option>
                  <option value="content-creator" className="bg-black">
                    Content Creator con AI
                  </option>
                  <option value="agent-architect" className="bg-black">
                    The Agent Architect
                  </option>
                  <option value="ai-workforce" className="bg-black">
                    AI Workforce Architect
                  </option>
                </select>
              </div>
              <div>
                <label className="text-white/70 text-sm mb-1 block">
                  ¿Qué es algo que crees que es verdad y que nadie más a tu alrededor cree?
                </label>
                <textarea
                  placeholder="Tu respuesta..."
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-white/50 resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full py-4 rounded-xl font-black text-lg transition-all duration-300 hover:scale-105"
                style={{
                  background: "linear-gradient(135deg, #ffffff, #e0e0e0)",
                  color: "#000",
                }}
              >
                Enviar a Filtro élite
              </button>
            </form>

            <div className="mt-6 pt-6 border-t border-white/10">
              <p className="text-white/50 text-center text-sm mb-4">Únete a nuestra comunidad</p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href="https://chat.whatsapp.com/C07UTgiKwseARrmB3yHMmo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-green-600/20 text-green-400 text-sm font-medium hover:bg-green-600/30 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" /> WhatsApp
                </a>
                <a
                  href="https://discord.gg/aW9rry2GD"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-indigo-600/20 text-indigo-400 text-sm font-medium hover:bg-indigo-600/30 transition-colors"
                >
                  <Users className="w-4 h-4" /> Discord
                </a>
                <a
                  href="https://t.me/+amtyHolt2TJjMWZh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-blue-600/20 text-blue-400 text-sm font-medium hover:bg-blue-600/30 transition-colors"
                >
                  <Send className="w-4 h-4" /> Telegram
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div
      ref={mainRef}
      className="fixed inset-0 z-[100] overflow-y-auto"
      style={{
        background: "linear-gradient(180deg, #0a1628 0%, #0d1f3c 50%, #0a1628 100%)",
      }}
    >
      {/* Fixed Header */}
      <div
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${hasScrolled ? "py-2" : "py-4"}`}
        style={{
          background: hasScrolled ? "rgba(10,22,40,0.95)" : "transparent",
          backdropFilter: hasScrolled ? "blur(20px)" : "none",
          borderBottom: hasScrolled ? "1px solid rgba(255,255,255,0.1)" : "none",
        }}
      >
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-white font-bold text-sm tracking-wider hidden sm:inline">INSIGHTFUL UNIVERSITY</span>
          </div>
          <button onClick={() => setShowSidebar(true)} className="p-2 rounded-full hover:bg-white/10 transition-colors">
            <Menu className="w-6 h-6 text-white" />
          </button>
        </div>
      </div>

      {/* Sidebar Menu */}
      <AnimatePresence>
        {showSidebar && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[150] bg-black/60 backdrop-blur-sm"
              onClick={() => setShowSidebar(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 z-[151] w-80 overflow-y-auto"
              style={{
                background: "linear-gradient(180deg, #0d1f3c 0%, #0a1628 100%)",
                borderLeft: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-8">
                  <span className="text-white font-bold tracking-wider">MENÚ</span>
                  <button
                    onClick={() => setShowSidebar(false)}
                    className="p-2 rounded-full hover:bg-white/10 transition-colors"
                  >
                    <X className="w-5 h-5 text-white" />
                  </button>
                </div>

                <button
                  onClick={() => {
                    setShowNewsPage(true)
                    setShowSidebar(false)
                  }}
                  className="w-full text-left px-4 py-3 rounded-lg bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-400 hover:from-cyan-500/30 hover:to-blue-500/30 transition-all duration-200 flex items-center gap-3 border border-cyan-500/30"
                >
                  <Newspaper className="w-4 h-4" />
                  Insightful News
                </button>

                <button
                  onClick={() => {
                    setShowSidebar(false)
                    setShowB2BLanding(true)
                  }}
                  className="w-full text-left px-4 py-3 rounded-lg bg-gradient-to-r from-white/10 to-white/5 text-white hover:from-white/20 hover:to-white/10 transition-all duration-200 flex items-center gap-3 border border-white/20 mt-3"
                >
                  <Building2 className="w-4 h-4" />
                  Para Empresas
                </button>

                <div className="border-t border-white/10 my-4"></div>

                <button
                  onClick={() => scrollToSection("protocolo-1")}
                  className="w-full text-left px-4 py-3 rounded-lg text-white/80 hover:bg-white/10 hover:text-white transition-all duration-200 flex items-center gap-3"
                >
                  <Code className="w-4 h-4" />
                  Insightful Code: Desarrolla con Texto
                </button>

                <button
                  onClick={() => scrollToSection("protocolo-2")}
                  className="w-full text-left px-4 py-3 rounded-lg text-white/80 hover:bg-white/10 hover:text-white transition-all duration-200 flex items-center gap-3"
                >
                  <Video className="w-4 h-4" />
                  Máquina de Viralidad Autónoma
                </button>

                <button
                  onClick={() => scrollToSection("protocolo-3")}
                  className="w-full text-left px-4 py-3 rounded-lg text-white/80 hover:bg-white/10 hover:text-white transition-all duration-200 flex items-center gap-3"
                >
                  <Bot className="w-4 h-4" />
                  Agentes que Ganan por Ti
                </button>

                <button
                  onClick={() => scrollToSection("protocolo-4")}
                  className="w-full text-left px-4 py-3 rounded-lg text-white/80 hover:bg-white/10 hover:text-white transition-all duration-200 flex items-center gap-3"
                >
                  <Brain className="w-4 h-4" />
                  AI Workforce Architect
                </button>

                <button
                  onClick={() => scrollToSection("necessary-skills")}
                  className="w-full text-left px-4 py-3 rounded-lg text-white/80 hover:bg-white/10 hover:text-white transition-all duration-200 flex items-center gap-3"
                >
                  <Languages className="w-4 h-4" />
                  Necessary Skills
                </button>

                <div className="border-t border-white/10 my-4"></div>

                <button
                  onClick={() => {
                    setShowLeadForm(true)
                    setShowSidebar(false)
                  }}
                  className="w-full text-left px-4 py-3 rounded-lg text-white/80 hover:bg-white/10 hover:text-white transition-all duration-200 flex items-center gap-3"
                >
                  <Users className="w-4 h-4" />
                  Lista de Espera
                </button>

                <div className="border-t border-white/10 my-4"></div>
                <p className="text-white/40 text-xs tracking-widest mb-3">COMUNIDAD</p>

                <a
                  href="https://discord.gg/aW9rry2GD"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full text-left px-4 py-3 rounded-lg text-white/80 hover:bg-indigo-500/20 hover:text-indigo-400 transition-all duration-200 flex items-center gap-3"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.4189 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189z" />
                  </svg>
                  Discord Community
                </a>

                <a
                  href="https://chat.whatsapp.com/C07UTgiKwseARrmB3yHMmo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full text-left px-4 py-3 rounded-lg text-white/80 hover:bg-green-500/20 hover:text-green-400 transition-all duration-200 flex items-center gap-3"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.025-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  WhatsApp
                </a>

                <a
                  href="https://t.me/+amtyHolt2TJjMWZh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full text-left px-4 py-3 rounded-lg text-white/80 hover:bg-blue-500/20 hover:text-blue-400 transition-all duration-200 flex items-center gap-3"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                  </svg>
                  Telegram
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Protocol Selector Modal */}
      <AnimatePresence>
        {showProtocolSelector && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4"
            style={{ background: "rgba(0,0,0,0.9)", backdropFilter: "blur(10px)" }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-2xl rounded-2xl overflow-hidden"
              style={{
                background: "linear-gradient(180deg, #0d1f3c 0%, #0a1628 100%)",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <div className="p-6 border-b border-white/10">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-white">Desbloquea tu Protocolo</h2>
                    <p className="text-white/50 text-sm mt-1">
                      Obten el acceso fundador de la Temporada 1 de Insightful University H-OS
                    </p>
                  </div>
                  <button
                    onClick={() => setShowProtocolSelector(false)}
                    className="p-2 rounded-full hover:bg-white/10 transition-colors"
                  >
                    <X className="w-6 h-6 text-white/60" />
                  </button>
                </div>
              </div>

              <div className="p-6 space-y-3 max-h-[60vh] overflow-y-auto">
                {protocols.map((course, index) => (
                  <div
                    key={course.id}
                    className="rounded-xl transition-all"
                    style={{
                      background: "rgba(30,58,95,0.2)",
                      border: "1px solid rgba(255,255,255,0.1)",
                    }}
                  >
                    <button
                      onClick={() => handleProtocolSelect(course.id)}
                      className="w-full p-4 text-left transition-all hover:bg-white/5"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div
                            className="w-12 h-12 rounded-xl flex items-center justify-center text-xl font-black"
                            style={{
                              background: "rgba(30,58,95,0.3)",
                              border: "1px solid rgba(255,255,255,0.2)",
                              color: "white",
                            }}
                          >
                            {index + 1}
                          </div>
                          <div>
                            <p className="text-xs text-white/50 mb-1">PROTOCOLO {index + 1}</p>
                            <p className="text-white font-bold">{course.title}</p>
                            <p className="text-white/40 text-xs mt-1">{course.duration}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-white">{course.price}</p>
                          <span className="inline-block mt-1 px-2 py-0.5 bg-green-500/20 text-green-400 text-xs rounded-full">
                            INVERSIÓN
                          </span>
                        </div>
                      </div>
                    </button>
                    <div className="px-4 pb-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          setExpandedProtocol(expandedProtocol === course.id ? null : course.id)
                        }}
                        className="w-full flex items-center justify-center gap-2 py-2 text-white/50 hover:text-white/80 transition-colors text-xs"
                      >
                        {expandedProtocol === course.id ? (
                          <>
                            <ChevronUp className="w-4 h-4" />
                            Ocultar módulos
                          </>
                        ) : (
                          <>
                            <ChevronDown className="w-4 h-4" />
                            Ver módulos
                          </>
                        )}
                      </button>
                      {expandedProtocol === course.id && (
                        <div className="py-3 space-y-2 border-t border-white/10 mt-2">
                          {protocolModules[course.id]?.map((module, i) => (
                            <div key={i} className="flex items-center gap-2 text-white/60 text-xs">
                              <Check className="w-3 h-3 text-green-400" />
                              {module}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
                {/* Global English protocol */}
                <div
                  className="rounded-xl transition-all"
                  style={{
                    background: "rgba(30,58,95,0.2)",
                    border: "1px solid rgba(255,255,255,0.1)",
                  }}
                >
                  <button
                    onClick={() => scrollToSection("necessary-skills")}
                    className="w-full p-4 text-left transition-all hover:bg-white/5"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div
                          className="w-12 h-12 rounded-xl flex items-center justify-center text-xl font-black"
                          style={{
                            background: "rgba(30,58,95,0.3)",
                            border: "1px solid rgba(255,255,255,0.2)",
                            color: "white",
                          }}
                        >
                          5
                        </div>
                        <div>
                          <p className="text-xs text-white/50 mb-1">PROTOCOLO 5</p>
                          <p className="text-white font-bold">GLOBAL ENGLISH</p>
                          <p className="text-white/40 text-xs mt-1">Programa de Inglés con AI</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-white">$497</p>
                        <span className="inline-block mt-1 px-2 py-0.5 bg-green-500/20 text-green-400 text-xs rounded-full">
                          INVERSIÓN
                        </span>
                      </div>
                    </div>
                  </button>
                  <div className="px-4 pb-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        setExpandedProtocol(expandedProtocol === "global-english" ? null : "global-english")
                      }}
                      className="w-full flex items-center justify-center gap-2 py-2 text-white/50 hover:text-white/80 transition-colors text-xs"
                    >
                      {expandedProtocol === "global-english" ? (
                        <>
                          <ChevronUp className="w-4 h-4" />
                          Ocultar módulos
                        </>
                      ) : (
                        <>
                          <ChevronDown className="w-4 h-4" />
                          Ver módulos
                        </>
                      )}
                    </button>
                    {expandedProtocol === "global-english" && (
                      <div className="py-3 space-y-2 border-t border-white/10 mt-2">
                        {protocolModules["global-english"]?.map((module, i) => (
                          <div key={i} className="flex items-center gap-2 text-white/60 text-xs">
                            <Check className="w-3 h-3 text-green-400" />
                            {module}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showSideMessage && (
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            className="fixed right-4 top-1/2 -translate-y-1/2 z-50 max-w-[200px]"
          >
            <div
              className="relative p-4 rounded-xl"
              style={{
                background: "rgba(10,22,40,0.95)",
                border: "1px solid rgba(255,255,255,0.1)",
                backdropFilter: "blur(10px)",
              }}
            >
              <button
                onClick={() => setShowSideMessage(false)}
                className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <X className="w-3 h-3 text-white/60" />
              </button>
              <p className="text-white/80 text-xs leading-relaxed">{sideMessages[sideMessageIndex]}</p>
              <div className="flex gap-1 mt-3 justify-center">
                {sideMessages.map((_, i) => (
                  <div
                    key={i}
                    className="w-1.5 h-1.5 rounded-full transition-colors"
                    style={{ background: i === sideMessageIndex ? "rgba(255,255,255,0.8)" : "rgba(255,255,255,0.2)" }}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Back Button */}
      {onBack && (
        <button
          onClick={onBack}
          className="fixed top-4 left-4 z-50 flex items-center gap-2 px-4 py-2 rounded-full text-white/70 hover:text-white transition-colors"
          style={{ background: "rgba(255,255,255,0.1)", backdropFilter: "blur(10px)" }}
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm">Volver</span>
        </button>
      )}

      {/* Main Content */}
      <div className="relative z-10 px-6 py-12 max-w-6xl mx-auto">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          {/* CHANGE: Made logo bigger and removed small logo below Volver */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-8"
          >
            <img
              src="/images/iu-logo-transparent.png"
              alt="Insightful University Logo"
              className="w-32 h-36 md:w-40 md:h-44 mx-auto object-contain"
              style={{
                filter: "drop-shadow(0 0 30px rgba(255,255,255,0.3))",
              }}
            />
          </motion.div>

          <p className="text-white/40 text-sm tracking-[0.3em] mb-4 font-light">INSIGHTFUL UNIVERSITY PRESENTA</p>

          <h1
            className="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-6 tracking-tight leading-[0.9]"
            style={{ textShadow: "0 0 80px rgba(255,255,255,0.3)" }}
          >
            SER IRREMPLAZABLE
            <br />
            <span className="text-white/90">Y SOBREVIVIR EN 2030</span>
          </h1>

          {/* Video Player */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="relative w-full max-w-4xl mx-auto mb-8 rounded-2xl overflow-hidden"
            style={{
              aspectRatio: "16/9",
              boxShadow: "0 0 60px rgba(0,255,157,0.15)",
            }}
          >
            <div className="absolute inset-0 z-[1] pointer-events-none border-[12px] border-black rounded-2xl"></div>
            <iframe
              ref={videoRef}
              className="absolute w-[140%] h-[140%] -top-[20%] -left-[20%] pointer-events-none"
              src={`https://www.youtube.com/embed/UclrVWafRAI?autoplay=1&mute=${videoMuted ? 1 : 0}&controls=0&showinfo=0&rel=0&modestbranding=1&iv_load_policy=3&loop=1&playlist=UclrVWafRAI&disablekb=1&fs=0&playsinline=1&start=0&enablejsapi=1&origin=${typeof window !== "undefined" ? window.location.origin : ""}`}
              title="Insightful University"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            ></iframe>
            {/* Volume Control Button */}
            <button
              onClick={() => setVideoMuted(!videoMuted)}
              className="absolute bottom-4 right-4 z-10 p-3 rounded-full bg-black/60 hover:bg-black/80 transition-colors"
              style={{ backdropFilter: "blur(8px)" }}
            >
              {videoMuted ? <VolumeX className="w-5 h-5 text-white" /> : <Volume2 className="w-5 h-5 text-white" />}
            </button>
          </motion.div>

          <p className="text-white/50 text-lg md:text-xl max-w-2xl mx-auto mb-8 leading-relaxed">
            Donde la inteligencia artificial se convierte en tu ventaja competitiva definitiva.
          </p>

          {/* First CTA Button */}
          <div className="text-center">
            <button
              onClick={() => setShowProtocolSelector(true)}
              className="group px-8 md:px-12 py-4 md:py-5 rounded-xl font-black text-lg md:text-xl tracking-wider transition-all duration-300 hover:scale-105"
              style={{
                background: "linear-gradient(135deg, #ffffff, #e0e0e0)",
                color: "#000",
                boxShadow: "0 0 30px rgba(255,255,255,0.3)",
              }}
            >
              <span className="flex items-center gap-2">
                DESBLOQUEAR MI VENTAJA COMPETITIVA
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
            <p className="text-white/60 text-sm mt-2 tracking-wider">TEMPORADA 1 / H-OS</p>
            {/* CHANGE: Removed FILTRO ÉLITE button from here - moved to bottom */}
          </div>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-4 mb-4"
        >
          {features.map((feature, i) => (
            <div
              key={i}
              className="p-4 rounded-xl text-center transition-all duration-300 hover:scale-105"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <feature.icon className="w-6 h-6 mx-auto mb-2 text-white/60" />
              <p className="text-white text-xs font-medium mb-1">{feature.title}</p>
              <p className="text-white/40 text-[10px]">{feature.desc}</p>
            </div>
          ))}
        </motion.div>

        {/* VER MÁS PROTOCOLOS y ÚNETE A LA REVOLUCIÓN */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.4 }}
          className="flex flex-col items-center gap-3 max-w-md mx-auto mb-4"
        ></motion.div>

        {/* <HOSFounderEdition /> Removed as per update */}

        {/* Marquee */}
        <div className="w-full max-w-4xl mx-auto overflow-hidden relative mb-16">
          <div
            className="absolute left-0 top-0 bottom-0 w-20 z-10"
            style={{ background: "linear-gradient(to right, #0a1628, transparent)" }}
          />
          <div
            className="absolute right-0 top-0 bottom-0 w-20 z-10"
            style={{ background: "linear-gradient(to left, #0a1628, transparent)" }}
          />
          <div className="flex animate-marquee-slow whitespace-nowrap">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="flex items-center gap-8 mx-8">
                <span className="text-white/80 text-2xl md:text-3xl font-black tracking-[0.2em]">PIENSA</span>
                <span className="text-white/30 text-2xl">•</span>
                <span className="text-white/80 text-2xl md:text-3xl font-black tracking-[0.2em]">CREA</span>
                <span className="text-white/30 text-2xl">•</span>
                <span className="text-white/80 text-2xl md:text-3xl font-black tracking-[0.2em]">DOMINA</span>
                <span className="text-white/30 text-2xl">•</span>
              </div>
            ))}
          </div>
        </div>

        <motion.div
          id="protocolo-1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <p className="text-7xl font-black mb-[-20px]" style={{ color: "rgba(255,255,255,0.1)" }}>
              1
            </p>
            <div
              className="inline-block px-8 py-3 rounded-lg"
              style={{ background: "rgba(30,58,95,0.3)", border: "1px solid rgba(255,255,255,0.2)" }}
            >
              <p className="text-white text-sm tracking-[0.3em] font-bold">PRIMER PROTOCOLO</p>
            </div>
          </div>

          <h3
            className="text-3xl md:text-4xl font-black text-center text-white tracking-[0.15em] mb-4 leading-tight"
            style={{ textShadow: "0 0 30px rgba(255,255,255,0.3)" }}
          >
            INSIGHTFUL CODE:
            <br />
            DESARROLLA CON SOLO TEXTO EN MINUTOS
          </h3>

          <p className="text-center text-white/60 text-sm tracking-wider mb-8 max-w-3xl mx-auto leading-relaxed">
            Pasa de ser un Desarrollador que tarda 1 año en una web, a un Desarrollador con AI que demora 7 días y
            factura $10.000 al mes. <span className="text-cyan-400 font-bold">Hackea el tiempo.</span>
          </p>

          {/* Code Generation Visual Placeholder */}
          <div
            className="max-w-5xl mx-auto mb-12 p-6 rounded-2xl overflow-hidden"
            style={{ background: "rgba(15,25,40,0.9)", border: "1px solid rgba(255,255,255,0.1)" }}
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span className="text-white/40 text-xs ml-4 font-mono">insightful-code.h-os.com</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Input Side */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-cyan-400 text-sm font-mono">
                  <Sparkles className="w-4 h-4" />
                  <span>Prompt de entrada</span>
                </div>
                <div
                  className="p-4 rounded-xl font-mono text-sm"
                  style={{ background: "rgba(0,0,0,0.4)", border: "1px solid rgba(34,211,238,0.2)" }}
                >
                  <p className="text-cyan-300">"Crea una landing page para mi startup de AI con:</p>
                  <p className="text-white/70 pl-4">- Hero section con video</p>
                  <p className="text-white/70 pl-4">- Pricing con 3 planes</p>
                  <p className="text-white/70 pl-4">- Testimonials carousel</p>
                  <p className="text-white/70 pl-4">- Contact form"</p>
                </div>
              </div>
              {/* Output Side - Code */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-green-400 text-sm font-mono">
                  <Code className="w-4 h-4" />
                  <span>Generación automática</span>
                </div>
                <div
                  className="p-4 rounded-xl font-mono text-xs overflow-hidden"
                  style={{ background: "rgba(0,0,0,0.4)", border: "1px solid rgba(34,197,94,0.2)" }}
                >
                  <p className="text-purple-400">
                    {"export function"} <span className="text-yellow-300">LandingPage</span>() {"{"}
                  </p>
                  <p className="text-white/70 pl-4">{"return ("}</p>
                  <p className="text-blue-300 pl-8">{"<main>"}</p>
                  <p className="text-green-300 pl-12">{"<HeroSection />"}</p>
                  <p className="text-green-300 pl-12">{"<PricingPlans />"}</p>
                  <p className="text-green-300 pl-12">{"<Testimonials />"}</p>
                  <p className="text-green-300 pl-12">{"<ContactForm />"}</p>
                  <p className="text-blue-300 pl-8">{"</main>"}</p>
                  <p className="text-white/70 pl-4">{")"}</p>
                  <p className="text-purple-400">{"}"}</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-purple-400 text-sm font-mono">
                  <Globe className="w-4 h-4" />
                  <span>Preview en tiempo real</span>
                </div>
                <div
                  className="rounded-xl overflow-hidden relative"
                  style={{ background: "rgba(0,0,0,0.4)", border: "1px solid rgba(168,85,247,0.2)" }}
                >
                  <img
                    src="/modern-website-landing-page-preview-dark-theme-wit.jpg"
                    alt="Website being developed in real-time"
                    className="w-full h-auto"
                  />
                  <div className="absolute top-2 right-2 flex items-center gap-1 bg-green-500/20 px-2 py-1 rounded-full">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-green-400 text-[10px] font-bold">LIVE</span>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3">
                    <p className="text-white/80 text-[10px]">Construyendo componentes...</p>
                    <div className="w-full h-1 bg-white/20 rounded-full mt-1 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-cyan-500 to-green-500 rounded-full animate-pulse"
                        style={{ width: "75%" }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div
              className="text-center mt-6 p-4 rounded-xl"
              style={{ background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.3)" }}
            >
              <p className="text-green-400 font-bold text-lg">DE TEXTO A SOFTWARE EN MINUTOS</p>
              <p className="text-white/50 text-xs">Motor Sonnet 4.5 + Infraestructura H-OS</p>
            </div>
          </div>

          {/* Comparative Table */}
          <div className="max-w-3xl mx-auto mb-8">
            <h4 className="text-white text-center font-bold text-lg mb-6 tracking-wider">
              TU DESARROLLO CON EL SISTEMA INSIGHTFUL CODE
            </h4>
            <div className="grid grid-cols-1 gap-4 md:gap-6 max-w-md mx-auto">
              <div
                className="p-4 md:p-6 rounded-xl"
                style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)" }}
              >
                <p className="text-red-400 text-sm md:text-base font-bold mb-4 text-center">SIN INSIGHTFUL CODE</p>
                <table className="w-full">
                  <tbody>
                    <tr className="border-b border-white/10">
                      <td className="text-white/60 text-xs md:text-sm py-2 text-left">Tiempo de MVP</td>
                      <td className="text-red-400 font-bold text-xs md:text-sm py-2 text-right">6-12 meses</td>
                    </tr>
                    <tr className="border-b border-white/10">
                      <td className="text-white/60 text-xs md:text-sm py-2 text-left">Costo Devs</td>
                      <td className="text-red-400 font-bold text-xs md:text-sm py-2 text-right">$3,000-8,000</td>
                    </tr>
                    <tr className="border-b border-white/10">
                      <td className="text-white/60 text-xs md:text-sm py-2 text-left">Infraestructura</td>
                      <td className="text-red-400 font-bold text-xs md:text-sm py-2 text-right">Config. Manual</td>
                    </tr>
                    <tr>
                      <td className="text-white/60 text-xs md:text-sm py-2 text-left">Dependencia</td>
                      <td className="text-red-400 font-bold text-xs md:text-sm py-2 text-right">Desarrolladores</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div
                className="p-4 md:p-6 rounded-xl"
                style={{ background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.3)" }}
              >
                <p className="text-green-400 text-sm md:text-base font-bold mb-4 text-center">CON INSIGHTFUL CODE</p>
                <table className="w-full">
                  <tbody>
                    <tr className="border-b border-white/10">
                      <td className="text-white/60 text-xs md:text-sm py-2 text-left">Tiempo de MVP</td>
                      <td className="text-green-400 font-bold text-xs md:text-sm py-2 text-right">2-4 semanas</td>
                    </tr>
                    <tr className="border-b border-white/10">
                      <td className="text-white/60 text-xs md:text-sm py-2 text-left">Costo Devs</td>
                      <td className="text-green-400 font-bold text-xs md:text-sm py-2 text-right">$0 (Incluido)</td>
                    </tr>
                    <tr className="border-b border-white/10">
                      <td className="text-white/60 text-xs md:text-sm py-2 text-left">Infraestructura</td>
                      <td className="text-green-400 font-bold text-xs md:text-sm py-2 text-right">Auto-deploy</td>
                    </tr>
                    <tr>
                      <td className="text-white/60 text-xs md:text-sm py-2 text-left">Dependencia</td>
                      <td className="text-green-400 font-bold text-xs md:text-sm py-2 text-right">Autónomo</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            <div
              className="text-center mt-6 p-4 rounded-xl"
              style={{ background: "rgba(34,197,94,0.15)", border: "1px solid rgba(34,197,94,0.4)" }}
            >
              <p className="text-green-400 font-bold text-lg">VALOR DE MERCADO: $5,000 - $10,000 USD</p>
              <p className="text-white/50 text-xs">Crea Apps y Webs sin escribir código con Insightful Code</p>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mb-8">
            {[
              { icon: Cpu, title: "Motor Sonnet 4.5", desc: "Velocidad extrema y lógica de código superior" },
              { icon: Globe, title: "Infraestructura H-OS", desc: "Despliegue global con dominio .h-os.com" },
              { icon: Sparkles, title: "Generative UI", desc: "De texto a interfaz visual al instante" },
              { icon: DollarSign, title: "Monetización SaaS", desc: "Software en suscripciones recurrentes" },
            ].map((item, i) => (
              <div
                key={i}
                className="p-4 rounded-xl text-center transition-all duration-300 hover:scale-105"
                style={{
                  background: "rgba(30,58,95,0.2)",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
              >
                <item.icon className="w-8 h-8 mx-auto mb-2 text-white/70" />
                <p className="text-white text-sm font-bold mb-1">{item.title}</p>
                <p className="text-white/50 text-xs">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Transformation */}
          <div className="text-center mb-8">
            <p className="text-white/50 mb-2">Pasa de ser un</p>
            <p className="text-red-400 text-xl font-bold mb-2">PROGRAMADOR MANUAL</p>
            <p className="text-white/50 mb-2">a convertirte en un</p>
            <p className="text-green-400 text-xl font-bold">ARQUITECTO DE SOFTWARE AUTÓNOMO</p>
          </div>
        </motion.div>

        {/* PROTOCOLO 2 - CONTENT CREATOR */}
        <motion.div
          id="protocolo-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <p className="text-7xl font-black mb-[-20px]" style={{ color: "rgba(255,255,255,0.1)" }}>
              2
            </p>
            <div
              className="inline-block px-8 py-3 rounded-lg"
              style={{ background: "rgba(30,58,95,0.3)", border: "1px solid rgba(255,255,255,0.2)" }}
            >
              <p className="text-white text-sm tracking-[0.3em] font-bold">SEGUNDO PROTOCOLO</p>
            </div>
          </div>

          <h3
            className="text-3xl md:text-4xl font-black text-center text-white tracking-[0.15em] mb-4 leading-tight"
            style={{ textShadow: "0 0 30px rgba(255,255,255,0.3)" }}
          >
            LA MÁQUINA DE VIRALIDAD AUTÓNOMA
          </h3>

          <p className="text-center text-white/60 text-sm tracking-wider mb-8">
            El sistema para automatizar tu fábrica de contenido y escalar ingresos 10X.{" "}
            <span className="text-cyan-400 font-bold">Dejando de depender de la suerte o el algoritmo...</span>
          </p>

          {/* Protocol 2 - Images Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mb-8">
            <div className="relative rounded-xl overflow-hidden aspect-[3/4] group">
              <img
                src="/ai-influencer-penthouse-lifestyle.jpg"
                alt="AI Generated Viral Content"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
              <div className="absolute bottom-2 left-2 flex items-center gap-2">
                <div className="bg-gradient-to-r from-purple-600 to-pink-500 px-2 py-0.5 rounded text-[10px] text-white font-bold">
                  INSTAGRAM
                </div>
                <span className="text-white text-xs font-bold">45.2M likes</span>
              </div>
              <div className="absolute top-2 right-2 bg-green-500 px-2 py-0.5 rounded text-[10px] text-black font-bold">
                AI GENERATED
              </div>
            </div>
            <div className="relative rounded-xl overflow-hidden aspect-[3/4] group">
              <img
                src="/ai-creator-viral-shorts-success.jpg"
                alt="AI YouTube Viral Content"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
              <div className="absolute bottom-2 left-2 flex items-center gap-2">
                <div className="bg-red-600 px-2 py-0.5 rounded text-[10px] text-white font-bold">YOUTUBE</div>
                <span className="text-white text-xs font-bold">156M views</span>
              </div>
              <div className="absolute top-2 right-2 bg-green-500 px-2 py-0.5 rounded text-[10px] text-black font-bold">
                AI GENERATED
              </div>
            </div>
            {/* CHANGE: Replaced video with AI-generated TikTok image */}
            <div className="relative rounded-xl overflow-hidden aspect-[3/4] group">
              <img
                src="/ai-generated-viral-tiktok-content-creator-futurist.jpg"
                alt="AI TikTok Viral Content"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
              <div className="absolute bottom-2 left-2 flex items-center gap-2">
                <div className="bg-gradient-to-r from-cyan-600 to-blue-500 px-2 py-0.5 rounded text-[10px] text-white font-bold">
                  TIKTOK
                </div>
                <span className="text-white text-xs font-bold">89.4M views</span>
              </div>
              <div className="absolute top-2 right-2 bg-green-500 px-2 py-0.5 rounded text-[10px] text-black font-bold">
                AI GENERATED
              </div>
            </div>
            <div className="relative rounded-xl overflow-hidden aspect-[3/4] group">
              <img
                src="/ai-entrepreneur-success-luxury-car.jpg"
                alt="Faceless YouTube Channel"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
              <div className="absolute bottom-2 left-2 flex items-center gap-2">
                <div className="bg-red-600 px-2 py-0.5 rounded text-[10px] text-white font-bold">YOUTUBE</div>
                <span className="text-white text-xs font-bold">2.1M subs</span>
              </div>
              <div className="absolute top-2 right-2 bg-green-500 px-2 py-0.5 rounded text-[10px] text-black font-bold">
                AUTOMATED
              </div>
            </div>
          </div>

          <div
            className="max-w-4xl mx-auto mb-12 p-6 rounded-2xl"
            style={{ background: "rgba(30,58,95,0.2)", border: "1px solid rgba(255,255,255,0.1)" }}
          >
            <h4 className="text-white text-center font-bold mb-6">CREADOR DE CONTENIDO: SIN AI VS CON AI</h4>
            <div className="grid grid-cols-2 gap-8">
              <div className="text-center">
                <p className="text-red-400 text-sm mb-3 font-bold">SIN AI</p>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-white/60 text-xs">Horas/video</span>
                    <span className="text-red-400 font-bold text-sm">4-6h</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/60 text-xs">Videos/semana</span>
                    <span className="text-red-400 font-bold text-sm">2-3</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/60 text-xs">Vistas promedio</span>
                    <span className="text-red-400 font-bold text-sm">1K-3K</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/60 text-xs">Ingresos/mes</span>
                    <span className="text-red-400 font-bold text-sm">$50-200</span>
                  </div>
                </div>
              </div>
              <div className="text-center">
                <p className="text-green-400 text-sm mb-3 font-bold">CON AI</p>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-white/60 text-xs">Horas/video</span>
                    <span className="text-green-400 font-bold text-sm">30mins-1h</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/60 text-xs">Videos/semana</span>
                    <span className="text-green-400 font-bold text-sm">12-24</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/60 text-xs">Vistas promedio</span>
                    <span className="text-green-400 font-bold text-sm">100K-1M</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/60 text-xs">Ingresos/mes</span>
                    <span className="text-green-400 font-bold text-sm">$500-1.5K</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div
            className="max-w-4xl mx-auto mb-12 p-6 rounded-2xl"
            style={{ background: "rgba(30,58,95,0.2)", border: "1px solid rgba(255,255,255,0.1)" }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div
                className="p-4 rounded-xl"
                style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)" }}
              >
                <p className="text-red-400 text-sm font-bold mb-4 text-center">Creador promedio</p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-white/70 text-sm">
                    <span className="text-red-400">•</span> Trabaja más horas cada mes
                  </li>
                  <li className="flex items-center gap-2 text-white/70 text-sm">
                    <span className="text-red-400">•</span> Publica cuando puede
                  </li>
                  <li className="flex items-center gap-2 text-white/70 text-sm">
                    <span className="text-red-400">•</span> Vive de picos de suerte
                  </li>
                  <li className="flex items-center gap-2 text-white/70 text-sm">
                    <span className="text-red-400">•</span> Depende del algoritmo
                  </li>
                  <li className="flex items-center gap-2 text-white/70 text-sm">
                    <span className="text-red-400">•</span> No escala
                  </li>
                </ul>
              </div>
              <div
                className="p-4 rounded-xl"
                style={{ background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.3)" }}
              >
                <p className="text-green-400 text-sm font-bold mb-4 text-center">Creador con sistema IA</p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-white/70 text-sm">
                    <span className="text-green-400">•</span> Produce en bloques
                  </li>
                  <li className="flex items-center gap-2 text-white/70 text-sm">
                    <span className="text-green-400">•</span> Publica diario sin quemarse
                  </li>
                  <li className="flex items-center gap-2 text-white/70 text-sm">
                    <span className="text-green-400">•</span> Controla su output
                  </li>
                  <li className="flex items-center gap-2 text-white/70 text-sm">
                    <span className="text-green-400">•</span> Monetiza antes de ser viral
                  </li>
                  <li className="flex items-center gap-2 text-white/70 text-sm">
                    <span className="text-green-400">•</span> Escala con estructura
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mb-8">
            {[
              { icon: Video, title: "Videos con AI", desc: "Producción automatizada" },
              { icon: Sparkles, title: "Contenido Viral", desc: "Algoritmos optimizados" },
              { icon: Users, title: "Audiencia Global", desc: "Alcance sin límites" },
              { icon: DollarSign, title: "Monetización", desc: "Múltiples fuentes" },
            ].map((item, i) => (
              <div
                key={i}
                className="p-4 rounded-xl text-center transition-all duration-300 hover:scale-105"
                style={{
                  background: "rgba(30,58,95,0.2)",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
              >
                <item.icon className="w-8 h-8 mx-auto mb-2 text-white/70" />
                <p className="text-white text-sm font-bold mb-1">{item.title}</p>
                <p className="text-white/50 text-xs">{item.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* PROTOCOLO 3 - THE AGENT ARCHITECT */}
        <motion.div
          id="protocolo-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <p className="text-7xl font-black mb-[-20px]" style={{ color: "rgba(255,255,255,0.1)" }}>
              3
            </p>
            <div
              className="inline-block px-8 py-3 rounded-lg"
              style={{ background: "rgba(30,58,95,0.3)", border: "1px solid rgba(255,255,255,0.2)" }}
            >
              <p className="text-white text-sm tracking-[0.3em] font-bold">TERCER PROTOCOLO</p>
            </div>
          </div>

          <h3
            className="text-3xl md:text-4xl font-black text-center text-white tracking-[0.15em] mb-4 leading-tight"
            style={{ textShadow: "0 0 30px rgba(255,255,255,0.3)" }}
          >
            CONSTRUYE TU ENJAMBRE DE AGENTES DE AI
          </h3>

          <p className="text-center text-white/60 text-sm tracking-wider mb-8 max-w-3xl mx-auto leading-relaxed">
            Las mismas tecnologías que están usando fondos, DAOs y laboratorios privados ahora explicadas paso a paso
            para ti.{" "}
            <span className="text-cyan-400 font-bold">Agentes Ai en Blockchain y Web3 que ganan dinero por ti.</span>
          </p>

          {/* Protocol 3 Cards - Updated copy */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div
              className="relative rounded-xl overflow-hidden aspect-[4/5] group p-4 flex flex-col justify-between"
              style={{
                background: "linear-gradient(135deg, rgba(30,58,95,0.4) 0%, rgba(0,0,0,0.6) 100%)",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <div className="text-center">
                <img
                  src="/virtuals-protocol-tokenized-agents-fintech-dark-na.jpg"
                  alt="Agentes Virtuales"
                  className="w-full h-24 object-cover rounded-lg mb-2 opacity-80"
                />
                <p className="text-white font-bold text-sm">Agentes Virtuales</p>
                <p className="text-white/40 text-xs">Trabajan por ti</p>
              </div>
              <div className="bg-green-500/20 px-2 py-1 rounded text-center">
                <span className="text-green-400 text-xs font-bold">+Dinero autónomo</span>
              </div>
            </div>
            <div
              className="relative rounded-xl overflow-hidden aspect-[4/5] group p-4 flex flex-col justify-between"
              style={{
                background: "linear-gradient(135deg, rgba(30,58,95,0.4) 0%, rgba(0,0,0,0.6) 100%)",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <div className="text-center">
                <img
                  src="/ai16z-dao-agents-network-institutional-fintech-dar.jpg"
                  alt="AI16Z"
                  className="w-full h-24 object-cover rounded-lg mb-2 opacity-80"
                />
                <p className="text-white font-bold text-sm">AI16Z</p>
                <p className="text-white/40 text-xs">Toman decisiones</p>
              </div>
              <div className="bg-green-500/20 px-2 py-1 rounded text-center">
                <span className="text-green-400 text-xs font-bold">Coordinan entre ellos</span>
              </div>
            </div>
            <div
              className="relative rounded-xl overflow-hidden aspect-[4/5] group p-4 flex flex-col justify-between"
              style={{
                background: "linear-gradient(135deg, rgba(30,58,95,0.4) 0%, rgba(0,0,0,0.6) 100%)",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <div className="text-center">
                <img
                  src="/elizaos-framework-modular-agent-interface-dark-nav.jpg"
                  alt="Crea y conecta"
                  className="w-full h-24 object-cover rounded-lg mb-2 opacity-80"
                />
                <p className="text-white font-bold text-sm">Crea y conecta</p>
                <p className="text-white/40 text-xs">Tus Agentes Ai</p>
              </div>
              <div className="bg-cyan-500/20 px-2 py-1 rounded text-center">
                <span className="text-cyan-400 text-xs font-bold">Open Source</span>
              </div>
            </div>
            <div
              className="relative rounded-xl overflow-hidden aspect-[4/5] group p-4 flex flex-col justify-between"
              style={{
                background: "linear-gradient(135deg, rgba(30,58,95,0.4) 0%, rgba(0,0,0,0.6) 100%)",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <div className="text-center">
                <img
                  src="/defi-agents-autonomous-trading-dashboard-dark-inst.jpg"
                  alt="DeFi Agents"
                  className="w-full h-24 object-cover rounded-lg mb-2 opacity-80"
                />
                <p className="text-white font-bold text-sm">DeFi Agents</p>
                <p className="text-white/40 text-xs">Automatiza Operaciones</p>
              </div>
              <div className="bg-orange-500/20 px-2 py-1 rounded text-center">
                <span className="text-orange-400 text-xs font-bold">24/7 Active</span>
              </div>
            </div>
          </div>

          <div
            className="max-w-4xl mx-auto mb-12 p-6 rounded-2xl"
            style={{ background: "rgba(30,58,95,0.2)", border: "1px solid rgba(255,255,255,0.1)" }}
          >
            <h4 className="text-white text-center font-bold mb-6">TRANSFORMA TU FORMA DE OPERAR</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div
                className="p-4 rounded-xl"
                style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)" }}
              >
                <p className="text-red-400 text-sm font-bold mb-4 text-center">Pasa de esto:</p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-white/70 text-sm">
                    <span className="text-red-400">•</span> Operar manualmente
                  </li>
                  <li className="flex items-center gap-2 text-white/70 text-sm">
                    <span className="text-red-400">•</span> Estar pegado a la pantalla
                  </li>
                  <li className="flex items-center gap-2 text-white/70 text-sm">
                    <span className="text-red-400">•</span> Reaccionar tarde
                  </li>
                </ul>
              </div>
              <div
                className="p-4 rounded-xl"
                style={{ background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.3)" }}
              >
                <p className="text-green-400 text-sm font-bold mb-4 text-center">A esto:</p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-white/70 text-sm">
                    <span className="text-green-400">•</span> Agentes que ejecutan por ti
                  </li>
                  <li className="flex items-center gap-2 text-white/70 text-sm">
                    <span className="text-green-400">•</span> Estrategias programadas
                  </li>
                  <li className="flex items-center gap-2 text-white/70 text-sm">
                    <span className="text-green-400">•</span> Decisiones automáticas sin emociones
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mb-8">
            {[
              { icon: Bot, title: "Agentes AI", desc: "Autónomos 24/7" },
              { icon: Shield, title: "DeFi Nativo", desc: "Wallets integradas" },
              { icon: TrendingUp, title: "Trading AI", desc: "Estrategias automatizadas" },
              { icon: Rocket, title: "Tokenización", desc: "Lanza tu agente" },
            ].map((item, i) => (
              <div
                key={i}
                className="p-4 rounded-xl text-center transition-all duration-300 hover:scale-105"
                style={{
                  background: "rgba(30,58,95,0.2)",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
              >
                <item.icon className="w-8 h-8 mx-auto mb-2 text-white/70" />
                <p className="text-white text-sm font-bold mb-1">{item.title}</p>
                <p className="text-white/50 text-xs">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center mb-8">
            <p className="text-white/50 mb-2">Pasa de ser un</p>
            <p className="text-red-400 text-xl font-bold mb-2">TRADER MANUAL</p>
            <p className="text-white/50 mb-2">a convertirte en un</p>
            <p className="text-green-400 text-xl font-bold">ARQUITECTO DE AGENTES</p>
          </div>
        </motion.div>

        <motion.div
          id="protocolo-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <p className="text-7xl font-black mb-[-20px]" style={{ color: "rgba(255,255,255,0.1)" }}>
              4
            </p>
            <div
              className="inline-block px-8 py-3 rounded-lg"
              style={{ background: "rgba(30,58,95,0.3)", border: "1px solid rgba(255,255,255,0.2)" }}
            >
              <p className="text-white text-sm tracking-[0.3em] font-bold">CUARTO PROTOCOLO</p>
            </div>
          </div>

          {/* CHANGE: Updated title and subtitle for AI Workforce section */}
          <h3
            className="text-3xl md:text-4xl font-black text-center text-white tracking-[0.15em] mb-4 leading-tight"
            style={{ textShadow: "0 0 30px rgba(255,255,255,0.3)" }}
          >
            Diseña equipos Ai que no duermen,
            <br />
            no fallan y no piden aumento.
          </h3>

          <p className="text-center text-white/60 text-sm tracking-wider mb-8">AI WORKFORCE ARCHITECT</p>
          {/* End change */}

          <div
            className="max-w-4xl mx-auto mb-12 p-6 rounded-2xl"
            style={{ background: "rgba(30,58,95,0.2)", border: "1px solid rgba(255,255,255,0.1)" }}
          >
            <h4 className="text-white text-center font-bold mb-6">TU EMPRESA CON AI WORKFORCE</h4>
            <div className="grid grid-cols-2 gap-8">
              <div className="text-center">
                <p className="text-red-400 text-sm mb-3 font-bold">SIN AI WORKFORCE</p>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-white/60 text-xs">Empleados</span>
                    <div className="flex-1 mx-3 h-4 bg-red-500/30 rounded-full overflow-hidden">
                      <div className="h-full bg-red-500 rounded-full" style={{ width: "100%" }}></div>
                    </div>
                    <span className="text-white text-xs">3-5</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/60 text-xs">Costos/mes</span>
                    <div className="flex-1 mx-3 h-4 bg-red-500/30 rounded-full overflow-hidden">
                      <div className="h-full bg-red-500 rounded-full" style={{ width: "100%" }}></div>
                    </div>
                    <span className="text-white text-xs">$4K-6K</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/60 text-xs">Errores</span>
                    <div className="flex-1 mx-3 h-4 bg-red-500/30 rounded-full overflow-hidden">
                      <div className="h-full bg-red-500 rounded-full" style={{ width: "60%" }}></div>
                    </div>
                    <span className="text-white text-xs">Frecuentes</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/60 text-xs">Disponibilidad</span>
                    <div className="flex-1 mx-3 h-4 bg-red-500/30 rounded-full overflow-hidden">
                      <div className="h-full bg-red-500 rounded-full" style={{ width: "33%" }}></div>
                    </div>
                    <span className="text-white text-xs">8h/día</span>
                  </div>
                </div>
              </div>
              <div className="text-center">
                <p className="text-green-400 text-sm mb-3 font-bold">CON AI WORKFORCE</p>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-white/60 text-xs">Agentes AI</span>
                    <div className="flex-1 mx-3 h-4 bg-green-500/30 rounded-full overflow-hidden">
                      <div className="h-full bg-green-500 rounded-full" style={{ width: "40%" }}></div>
                    </div>
                    <span className="text-white text-xs">1-3</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/60 text-xs">Costos/mes</span>
                    <div className="flex-1 mx-3 h-4 bg-green-500/30 rounded-full overflow-hidden">
                      <div className="h-full bg-green-500 rounded-full" style={{ width: "30%" }}></div>
                    </div>
                    <span className="text-white text-xs">$500-1K</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/60 text-xs">Errores</span>
                    <div className="flex-1 mx-3 h-4 bg-green-500/30 rounded-full overflow-hidden">
                      <div className="h-full bg-green-500 rounded-full" style={{ width: "25%" }}></div>
                    </div>
                    <span className="text-white text-xs">-50%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/60 text-xs">Disponibilidad</span>
                    <div className="flex-1 mx-3 h-4 bg-green-500/30 rounded-full overflow-hidden">
                      <div className="h-full bg-green-500 rounded-full" style={{ width: "100%" }}></div>
                    </div>
                    <span className="text-white text-xs">24/7</span>
                  </div>
                </div>
              </div>
            </div>
            {/* CHANGE: Replaced AHORRO ANUAL text with new message */}
            <div
              className="text-center mt-6 p-4 rounded-xl"
              style={{ background: "rgba(255,100,100,0.15)", border: "1px solid rgba(255,100,100,0.4)" }}
            >
              <p className="text-white font-bold text-lg">El error más caro no es pagar empleados.</p>
              <p className="text-red-400 text-sm mt-1">Es pagar por ineficiencia todos los meses.</p>
            </div>
            {/* End change */}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
              <div
                className="p-5 rounded-xl"
                style={{ background: "rgba(255,100,100,0.1)", border: "1px solid rgba(255,100,100,0.3)" }}
              >
                <p className="text-red-400 text-sm font-bold mb-4 text-center">OPERAR CON ESTRUCTURA TRADICIONAL</p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-white/70 text-sm">
                    <span className="text-red-400">•</span>Costos fijos altos
                  </li>
                  <li className="flex items-center gap-2 text-white/70 text-sm">
                    <span className="text-red-400">•</span>Dependencia humana
                  </li>
                  <li className="flex items-center gap-2 text-white/70 text-sm">
                    <span className="text-red-400">•</span>Horarios limitados
                  </li>
                  <li className="flex items-center gap-2 text-white/70 text-sm">
                    <span className="text-red-400">•</span>Errores repetitivos
                  </li>
                  <li className="flex items-center gap-2 text-white/70 text-sm">
                    <span className="text-red-400">•</span>Crecimiento lento
                  </li>
                </ul>
              </div>
              <div
                className="p-5 rounded-xl"
                style={{ background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.3)" }}
              >
                <p className="text-green-400 text-sm font-bold mb-4 text-center">OPERAR CON AI WORKFORCE</p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-white/70 text-sm">
                    <span className="text-green-400">•</span>Costos variables y controlables
                  </li>
                  <li className="flex items-center gap-2 text-white/70 text-sm">
                    <span className="text-green-400">•</span>Ejecución automática
                  </li>
                  <li className="flex items-center gap-2 text-white/70 text-sm">
                    <span className="text-green-400">•</span>Operación 24/7
                  </li>
                  <li className="flex items-center gap-2 text-white/70 text-sm">
                    <span className="text-green-400">•</span>Consistencia total
                  </li>
                  <li className="flex items-center gap-2 text-white/70 text-sm">
                    <span className="text-green-400">•</span>Escalado sin fricción
                  </li>
                </ul>
              </div>
            </div>
            {/* End new section */}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mb-8">
            {[
              { icon: Bot, title: "Agentes Autónomos", desc: "24/7 sin supervisión" },
              { icon: Cpu, title: "Automatización Total", desc: "Procesos sin intervención" },
              { icon: TrendingUp, title: "Escalabilidad", desc: "Sin límites de crecimiento" },
              { icon: DollarSign, title: "ROI Inmediato", desc: "Reducción de costos 80%" },
            ].map((item, i) => (
              <div
                key={i}
                className="p-4 rounded-xl text-center transition-all duration-300 hover:scale-105"
                style={{
                  background: "rgba(30,58,95,0.2)",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
              >
                <item.icon className="w-8 h-8 mx-auto mb-2 text-white/70" />
                <p className="text-white text-sm font-bold mb-1">{item.title}</p>
                <p className="text-white/50 text-xs">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center mb-8">
            <p className="text-white/50 mb-2">Pasa de ser un</p>
            <p className="text-red-400 text-xl font-bold mb-2">EMPLEADO ESCLAVO</p>
            <p className="text-white/50 mb-2">a convertirte en un</p>
            <p className="text-green-400 text-xl font-bold">ARQUITECTO AUTÓNOMO</p>
          </div>
        </motion.div>

        <motion.div
          id="necessary-skills"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="py-16 px-4"
        >
          <div className="text-center mb-8">
            <div
              className="inline-block px-8 py-3 rounded-lg mb-4"
              style={{ background: "rgba(30,58,95,0.3)", border: "1px solid rgba(255,255,255,0.2)" }}
            >
              <p className="text-white text-sm tracking-[0.3em] font-bold">NECESSARY SKILLS</p>
            </div>
          </div>

          <h3
            className="text-3xl md:text-4xl font-black text-center text-white tracking-[0.15em] mb-4 leading-tight"
            style={{ textShadow: "0 0 30px rgba(255,255,255,0.3)" }}
          >
            GLOBAL ENGLISH
          </h3>

          <p className="text-center text-white/60 text-sm tracking-wider mb-8">FLUIDEZ CON INTELIGENCIA</p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mb-8">
            {[
              { icon: Languages, title: "Inmersión Total", desc: "Aprende naturally" },
              { icon: Globe, title: "Alcance Global", desc: "Comunícate sin barreras" },
              { icon: Award, title: "Fluidez", desc: "En semanas, no años" },
              { icon: Sparkles, title: "Networking", desc: "Conexiones globales" },
            ].map((item, i) => (
              <div
                key={i}
                className="p-4 rounded-xl text-center transition-all duration-300 hover:scale-105"
                style={{
                  background: "rgba(30,58,95,0.2)",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
              >
                <item.icon className="w-8 h-8 mx-auto mb-2 text-white/70" />
                <p className="text-white text-sm font-bold mb-1">{item.title}</p>
                <p className="text-white/50 text-xs">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center mb-8">
            <p className="text-white/50 mb-2">Pasa de ser un</p>
            <p className="text-red-400 text-xl font-bold mb-2">NO HABLANTE DE INGLÉS</p>
            <p className="text-white/50 mb-2">a convertirte en un</p>
            <p className="text-green-400 text-xl font-bold">COMUNICADOR GLOBAL FLUIDO</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <motion.div
              animate={{
                boxShadow: [
                  "0 0 20px rgba(34,211,238,0.3)",
                  "0 0 40px rgba(34,211,238,0.5)",
                  "0 0 20px rgba(34,211,238,0.3)",
                ],
              }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
              className="inline-block px-8 py-3 rounded-lg"
              style={{
                background: "linear-gradient(135deg, rgba(34,211,238,0.2), rgba(59,130,246,0.2))",
                border: "1px solid rgba(34,211,238,0.4)",
              }}
            >
              <p className="text-cyan-400 text-sm tracking-[0.3em] font-bold">ROADMAP 2026 - 2030</p>
            </motion.div>
          </div>

          <h3
            className="text-2xl md:text-3xl font-black text-center text-white tracking-[0.1em] mb-8 leading-tight"
            style={{ textShadow: "0 0 30px rgba(34,211,238,0.4)" }}
          >
            EL FUTURO QUE ESTAMOS CONSTRUYENDO
          </h3>

          <div className="overflow-x-auto pb-4 -mx-6 px-6 scrollbar-hide">
            <div className="flex gap-6 min-w-max">
              {[
                {
                  year: "2026",
                  title: "LANZAMIENTO H-OS",
                  desc: "Sistema operativo educativo completo. Primeros 1,000 arquitectos certificados.",
                  color: "cyan",
                  icon: "🚀",
                  image: "/futuristic-launch-rocket-neon-dark.jpg",
                },
                {
                  year: "2027",
                  title: "EXPANSIÓN GLOBAL",
                  desc: "Comunidad de 10,000+ estudiantes. Partnerships con empresas Fortune 500.",
                  color: "purple",
                  icon: "🌍",
                  image: "/global-network-connections-neon-purple.jpg",
                },
                {
                  year: "2028",
                  title: "AI WORKFORCE MARKET",
                  desc: "Marketplace de agentes AI creados por la comunidad. Economía de $1M+ en transacciones.",
                  color: "blue",
                  icon: "🤖",
                  image: "/ai-robots-marketplace-futuristic-blue.jpg",
                },
                {
                  year: "2029",
                  title: "CERTIFICACIÓN BLOCKCHAIN",
                  desc: "Credenciales verificables en cadena. Red de empleabilidad descentralizada.",
                  color: "orange",
                  icon: "⛓️",
                  image: "/blockchain-certificate-digital-neon-orange.jpg",
                },
                {
                  year: "2030",
                  title: "UNIVERSIDAD AUTÓNOMA",
                  desc: "Institución educativa 100% gestionada por IA. Graduados irremplazables en el mercado global.",
                  color: "green",
                  icon: "🎓",
                  image: "/futuristic-university-ai-campus-green-neon.jpg",
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="w-72 flex-shrink-0 rounded-xl overflow-hidden transition-all duration-300"
                  style={{
                    background: `linear-gradient(135deg, ${
                      item.color === "cyan"
                        ? "rgba(34,211,238,0.15)"
                        : item.color === "purple"
                          ? "rgba(168,85,247,0.15)"
                          : item.color === "blue"
                            ? "rgba(59,130,246,0.15)"
                            : item.color === "orange"
                              ? "rgba(249,115,22,0.15)"
                              : "rgba(34,197,94,0.15)"
                    }, rgba(0,0,0,0.4))`,
                    border: `1px solid ${
                      item.color === "cyan"
                        ? "rgba(34,211,238,0.4)"
                        : item.color === "purple"
                          ? "rgba(168,85,247,0.4)"
                          : item.color === "blue"
                            ? "rgba(59,130,246,0.4)"
                            : item.color === "orange"
                              ? "rgba(249,115,22,0.4)"
                              : "rgba(34,197,94,0.4)"
                    }`,
                    boxShadow: `0 0 30px ${
                      item.color === "cyan"
                        ? "rgba(34,211,238,0.2)"
                        : item.color === "purple"
                          ? "rgba(168,85,247,0.2)"
                          : item.color === "blue"
                            ? "rgba(59,130,246,0.2)"
                            : item.color === "orange"
                              ? "rgba(249,115,22,0.2)"
                              : "rgba(34,197,94,0.2)"
                    }`,
                  }}
                >
                  {/* Image section */}
                  <div className="relative h-24 overflow-hidden">
                    <img
                      src={item.image || "/placeholder.svg"}
                      alt={item.title}
                      className="w-full h-full object-cover opacity-60"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/80"></div>
                    <div className="absolute top-2 right-2 text-2xl">{item.icon}</div>
                  </div>

                  <div className="p-5">
                    <motion.div
                      animate={{
                        textShadow: [
                          `0 0 10px ${item.color === "cyan" ? "#22d3ee" : item.color === "purple" ? "#a855f7" : item.color === "blue" ? "#3b82f6" : item.color === "orange" ? "#f97316" : "#22c55e"}`,
                          `0 0 20px ${item.color === "cyan" ? "#22d3ee" : item.color === "purple" ? "#a855f7" : item.color === "blue" ? "#3b82f6" : item.color === "orange" ? "#f97316" : "#22c55e"}`,
                          `0 0 10px ${item.color === "cyan" ? "#22d3ee" : item.color === "purple" ? "#a855f7" : item.color === "blue" ? "#3b82f6" : item.color === "orange" ? "#f97316" : "#22c55e"}`,
                        ],
                      }}
                      transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                      className="text-3xl font-black mb-2"
                      style={{
                        color:
                          item.color === "cyan"
                            ? "#22d3ee"
                            : item.color === "purple"
                              ? "#a855f7"
                              : item.color === "blue"
                                ? "#3b82f6"
                                : item.color === "orange"
                                  ? "#f97316"
                                  : "#22c55e",
                      }}
                    >
                      {item.year}
                    </motion.div>
                    <p className="text-white font-bold text-sm mb-2">{item.title}</p>
                    <p className="text-white/50 text-xs">{item.desc}</p>
                  </div>

                  {/* Animated line at bottom */}
                  <motion.div
                    animate={{ scaleX: [0, 1, 0], x: ["-100%", "0%", "100%"] }}
                    transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                    className="h-[2px] w-full"
                    style={{
                      background: `linear-gradient(90deg, transparent, ${
                        item.color === "cyan"
                          ? "#22d3ee"
                          : item.color === "purple"
                            ? "#a855f7"
                            : item.color === "blue"
                              ? "#3b82f6"
                              : item.color === "orange"
                                ? "#f97316"
                                : "#22c55e"
                      }, transparent)`,
                    }}
                  />
                </motion.div>
              ))}
            </div>
          </div>
          {/* CHANGE: Fixed arrow characters to be properly escaped */}
          <p className="text-center text-white/30 text-xs mt-4 flex items-center justify-center gap-2">
            <span>{"←"}</span> Desliza para explorar el futuro <span>{"→"}</span>
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-cyan-400"></div>
            <motion.div
              animate={{
                textShadow: ["0 0 10px #22d3ee", "0 0 20px #22d3ee", "0 0 10px #22d3ee"],
              }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
            >
              <p className="text-cyan-400 text-sm tracking-[0.3em] font-bold">MISIÓN & VISIÓN</p>
            </motion.div>
            <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-cyan-400"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Mission Card */}
            <motion.div
              whileHover={{ scale: 1.02, y: -5 }}
              className="rounded-2xl p-8 transition-all duration-300"
              style={{
                background: "linear-gradient(135deg, rgba(34,211,238,0.1), rgba(0,0,0,0.4))",
                border: "1px solid rgba(34,211,238,0.3)",
                boxShadow: "0 0 40px rgba(34,211,238,0.15)",
              }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ background: "rgba(34,211,238,0.2)" }}
                >
                  <Rocket className="w-6 h-6 text-cyan-400" />
                </div>
                <h3
                  className="text-2xl font-black text-white tracking-wide"
                  style={{ textShadow: "0 0 20px rgba(34,211,238,0.4)" }}
                >
                  MISIÓN
                </h3>
              </div>
              <p className="text-white/70 leading-relaxed">
                Transformar a individuos visionarios en arquitectos de la nueva economía digital, proporcionando las
                herramientas, conocimientos y mentalidad necesarios para dominar la inteligencia artificial, crear
                sistemas autónomos y generar riqueza sostenible en la era de la automatización. Formamos líderes
                irremplazables que construyen el futuro mientras otros lo observan.
              </p>
            </motion.div>

            {/* Vision Card */}
            <motion.div
              whileHover={{ scale: 1.02, y: -5 }}
              className="rounded-2xl p-8 transition-all duration-300"
              style={{
                background: "linear-gradient(135deg, rgba(168,85,247,0.1), rgba(0,0,0,0.4))",
                border: "1px solid rgba(168,85,247,0.3)",
                boxShadow: "0 0 40px rgba(168,85,247,0.15)",
              }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ background: "rgba(168,85,247,0.2)" }}
                >
                  <Globe className="w-6 h-6 text-purple-400" />
                </div>
                <h3
                  className="text-2xl font-black text-white tracking-wide"
                  style={{ textShadow: "0 0 20px rgba(168,85,247,0.4)" }}
                >
                  VISIÓN
                </h3>
              </div>
              <p className="text-white/70 leading-relaxed">
                Ser la institución educativa de élite que lidera la transición global hacia la economía autónoma. Para
                2030, habremos certificado a más de 100,000 arquitectos digitales en todo el mundo, creando una red
                descentralizada de profesionales que operan en la intersección de IA, blockchain y sistemas autónomos,
                redefiniendo lo que significa el trabajo y el éxito en el siglo XXI.
              </p>
            </motion.div>
          </div>
        </motion.div>

        {/* < CHANGE> Added FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-cyan-400"></div>
            <motion.div
              animate={{
                textShadow: ["0 0 10px #22d3ee", "0 0 20px #22d3ee", "0 0 10px #22d3ee"],
              }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
            >
              <p className="text-cyan-400 text-sm tracking-[0.3em] font-bold">PREGUNTAS FRECUENTES</p>
            </motion.div>
            <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-cyan-400"></div>
          </div>

          <h3
            className="text-2xl md:text-3xl font-black text-center text-white tracking-[0.1em] mb-8 leading-tight"
            style={{ textShadow: "0 0 30px rgba(34,211,238,0.4)" }}
          >
            TODO LO QUE NECESITAS SABER
          </h3>

          <div className="grid grid-cols-1 gap-4 max-w-3xl mx-auto">
            <FAQItem
              question="¿Necesito experiencia previa en programación o IA?"
              answer="No. Nuestros programas están diseñados para llevarte desde cero hasta nivel profesional. Lo único que necesitas es compromiso, mentalidad de crecimiento y disposición para aprender. Tenemos estudiantes de todas las edades y backgrounds que han logrado resultados extraordinarios."
            />
            <FAQItem
              question="¿Cuánto tiempo debo dedicar semanalmente?"
              answer="Recomendamos un mínimo de 10-15 horas semanales para obtener resultados óptimos. Sin embargo, el contenido está disponible 24/7 y puedes avanzar a tu propio ritmo. Los estudiantes más exitosos dedican entre 15-20 horas semanales."
            />
            <FAQItem
              question="¿Las certificaciones tienen validez internacional?"
              answer="Sí. Nuestras certificaciones están respaldadas por blockchain, lo que las hace verificables globalmente. Además, trabajamos con empresas Fortune 500 que reconocen y valoran nuestros programas de formación."
            />
            <FAQItem
              question="¿Qué incluye la membresía?"
              answer="Acceso completo a todos los programas de certificación, comunidad exclusiva de estudiantes y mentores, sesiones en vivo semanales, recursos actualizados constantemente, acceso a herramientas premium de IA, y soporte personalizado durante tu formación."
            />
            <FAQItem
              question="¿Puedo obtener trabajo después de completar los programas?"
              answer="Absolutamente. Nuestros graduados tienen una tasa de empleabilidad del 94% en los primeros 6 meses. Además, muchos optan por el camino del emprendimiento y freelancing, generando ingresos desde las primeras semanas de formación."
            />
            <FAQItem
              question="¿Hay alguna garantía de devolución?"
              answer="Sí, ofrecemos una garantía de satisfacción de 14 días. Si después de dos semanas sientes que el programa no es para ti, te devolvemos el 100% de tu inversión sin preguntas."
            />
            <FAQItem
              question="¿Cómo funciona el sistema de mentoría?"
              answer="Cada estudiante tiene acceso a sesiones de mentoría grupal semanales y puede solicitar sesiones 1:1 con expertos en su área de especialización. Además, nuestra comunidad está activa 24/7 para resolver dudas y compartir experiencias."
            />
            <FAQItem
              question="¿Los programas se actualizan con las nuevas tecnologías?"
              answer="Constantemente. La IA evoluciona rápidamente y nuestro contenido se actualiza semanalmente para incluir las últimas herramientas, técnicas y tendencias del mercado. Nunca te quedarás atrás."
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <button
            onClick={() => setShowModal(true)}
            className="group relative overflow-hidden px-12 py-5 rounded-xl text-lg font-black tracking-wider transition-all duration-300 hover:scale-105"
            style={{
              background: "linear-gradient(135deg, #ffffff, #e0e0e0)",
              color: "#000",
              boxShadow: "0 0 30px rgba(255,255,255,0.3)",
            }}
          >
            FILTRO ÉLITE
          </button>
        </motion.div>

        {/* < CHANGE> Removed FILTRO ÉLITE button and added Footer */}
        {/* Footer */}
        <footer className="border-t border-white/10 pt-12 pb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            {/* Logo & Description */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <img
                  src="/images/iu-logo.jpg"
                  alt="Insightful University"
                  className="w-10 h-10 rounded-lg object-cover"
                />
                <span className="text-white font-bold text-lg tracking-wider">INSIGHTFUL UNIVERSITY</span>
              </div>
              <p className="text-white/50 text-sm leading-relaxed mb-4">
                Transformando el futuro de la educación a través de la inteligencia artificial. Formamos a los
                arquitectos del mañana con tecnología de vanguardia.
              </p>
              {/* Social Media */}
              <div className="flex items-center gap-3">
                <a
                  href="https://discord.gg/aW9rry2GD"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-white/5 hover:bg-indigo-500/20 flex items-center justify-center transition-all duration-200 border border-white/10 hover:border-indigo-500/40"
                >
                  <svg className="w-5 h-5 text-white/70 hover:text-indigo-400" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.4189 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189z" />
                  </svg>
                </a>
                <a
                  href="https://chat.whatsapp.com/C07UTgiKwseARrmB3yHMmo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-white/5 hover:bg-green-500/20 flex items-center justify-center transition-all duration-200 border border-white/10 hover:border-green-500/40"
                >
                  <svg className="w-5 h-5 text-white/70 hover:text-green-400" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.025-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </a>
                <a
                  href="https://t.me/+amtyHolt2TJjMWZh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-white/5 hover:bg-blue-500/20 flex items-center justify-center transition-all duration-200 border border-white/10 hover:border-blue-500/40"
                >
                  <svg className="w-5 h-5 text-white/70 hover:text-blue-400" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                  </svg>
                </a>
                <a
                  href="https://www.instagram.com/insightfuluniversity"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-white/5 hover:bg-pink-500/20 flex items-center justify-center transition-all duration-200 border border-white/10 hover:border-pink-500/40"
                >
                  <svg className="w-5 h-5 text-white/70 hover:text-pink-400" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                  </svg>
                </a>
                <a
                  href="https://www.youtube.com/@insightfuluniversity"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-white/5 hover:bg-red-500/20 flex items-center justify-center transition-all duration-200 border border-white/10 hover:border-red-500/40"
                >
                  <svg className="w-5 h-5 text-white/70 hover:text-red-400" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Links Column 1 */}
            <div>
              <h4 className="text-white font-bold text-sm tracking-wider mb-4">PROGRAMAS</h4>
              <ul className="space-y-2">
                <li>
                  <button
                    onClick={() => scrollToSection("protocolo-1")}
                    className="text-white/50 hover:text-cyan-400 text-sm transition-colors"
                  >
                    Insightful Code
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection("protocolo-2")}
                    className="text-white/50 hover:text-cyan-400 text-sm transition-colors"
                  >
                    Máquina de Viralidad
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection("protocolo-3")}
                    className="text-white/50 hover:text-cyan-400 text-sm transition-colors"
                  >
                    Agentes AI
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection("protocolo-4")}
                    className="text-white/50 hover:text-cyan-400 text-sm transition-colors"
                  >
                    AI Workforce Architect
                  </button>
                </li>
              </ul>
            </div>

            {/* Links Column 2 */}
            <div>
              <h4 className="text-white font-bold text-sm tracking-wider mb-4">LEGAL</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="text-white/50 hover:text-cyan-400 text-sm transition-colors">
                    Términos y Condiciones
                  </a>
                </li>
                <li>
                  <a href="#" className="text-white/50 hover:text-cyan-400 text-sm transition-colors">
                    Política de Privacidad
                  </a>
                </li>
                <li>
                  <a href="#" className="text-white/50 hover:text-cyan-400 text-sm transition-colors">
                    Política de Cookies
                  </a>
                </li>
                <li>
                  <a href="#" className="text-white/50 hover:text-cyan-400 text-sm transition-colors">
                    Aviso Legal
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/40 text-xs">
              © {new Date().getFullYear()} Insightful University. Todos los derechos reservados.
            </p>
            <p className="text-white/30 text-xs">Diseñado con pasión para los arquitectos del futuro.</p>
          </div>
        </footer>
      </div>
    </div>
  )
}
