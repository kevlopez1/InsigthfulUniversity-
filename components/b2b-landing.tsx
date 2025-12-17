"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import {
  ArrowLeft,
  Building2,
  Users,
  CheckCircle2,
  XCircle,
  Newspaper,
  Trophy,
  TrendingUp,
  Shield,
  Target,
  BarChart3,
  Phone,
  Mail,
  Play,
  ChevronRight,
  Sparkles,
  Globe,
  Clock,
  DollarSign,
  Brain,
  Cpu,
  MessageCircle,
} from "lucide-react"
import { motion } from "framer-motion"

interface B2BLandingProps {
  onBack: () => void
}

const floatingNews = [
  "Amazon reemplaza 100,000 empleados con robots y AI",
  "McKinsey: 70% de trabajos serán automatizados para 2030",
  "Klarna reduce 700 empleados con AI de atención",
  "Goldman Sachs automatiza 300 puestos con AI",
  "IBM planea reemplazar 7,800 empleados con AI",
]

const beforeAfterScenarios = [
  {
    title: "Atención al Cliente",
    icon: Users,
    image: "/b2b-customer-service-ai-automation.jpg",
    before: {
      employees: "8 agentes",
      cost: "$24,000/mes",
      hours: "8 horas/día",
      response: "12 min promedio",
      satisfaction: "78% satisfacción",
    },
    after: {
      employees: "3 supervisores",
      cost: "$12,000/mes",
      hours: "24/7 sin pausas",
      response: "< 30 segundos",
      satisfaction: "89% satisfacción",
    },
    savings: "50%",
    chartData: { before: 24000, after: 12000 },
  },
  {
    title: "Ventas y Prospección",
    icon: Target,
    image: "/b2b-sales-ai-dashboard.jpg",
    before: {
      employees: "6 vendedores",
      cost: "$36,000/mes",
      hours: "30 leads/día",
      response: "24-48 horas",
      conversion: "2.5% conversión",
    },
    after: {
      employees: "4 closers",
      cost: "$22,000/mes",
      hours: "150+ leads/día",
      response: "< 2 horas",
      conversion: "4.5% conversión",
    },
    savings: "39%",
    chartData: { before: 36000, after: 22000 },
  },
  {
    title: "Contabilidad y Finanzas",
    icon: BarChart3,
    image: "/b2b-finance-automation-charts.jpg",
    before: {
      employees: "5 contadores",
      cost: "$20,000/mes",
      hours: "Cierre en 10 días",
      response: "Reportes semanales",
      accuracy: "96% precisión",
    },
    after: {
      employees: "3 analistas",
      cost: "$12,000/mes",
      hours: "Cierre en 4 días",
      response: "Reportes diarios",
      accuracy: "99% precisión",
    },
    savings: "40%",
    chartData: { before: 20000, after: 12000 },
  },
  {
    title: "Marketing y Contenido",
    icon: TrendingUp,
    image: "/b2b-marketing-ai-content.jpg",
    before: {
      employees: "4 creativos",
      cost: "$20,000/mes",
      hours: "15 piezas/semana",
      response: "3-5 días",
      reach: "15K alcance",
    },
    after: {
      employees: "2 directores",
      cost: "$10,000/mes",
      hours: "50+ piezas/semana",
      response: "< 24 horas",
      reach: "45K+ alcance",
    },
    savings: "50%",
    chartData: { before: 20000, after: 10000 },
  },
]

const successCases = [
  {
    company: "Klarna",
    industry: "Fintech",
    size: "Enterprise",
    result: "AI reemplaza trabajo de 700 empleados en soporte",
    impact: "$40M ahorrados/año",
    logo: "/klarna-fintech-office-modern.jpg",
    source: "Bloomberg 2024",
  },
  {
    company: "Duolingo",
    industry: "EdTech",
    size: "Enterprise",
    result: "Reduce 10% de contratistas con GPT-4",
    impact: "10x producción de contenido",
    logo: "/duolingo-office-technology.jpg",
    source: "The Verge 2024",
  },
  {
    company: "IBM",
    industry: "Tecnología",
    size: "Enterprise",
    result: "Planea reemplazar 7,800 empleados con AI",
    impact: "30% reducción de costos",
    logo: "/logistics-warehouse-automation.jpg",
    source: "Reuters 2024",
  },
  {
    company: "Amazon",
    industry: "E-commerce",
    size: "Enterprise",
    result: "Automatiza 75% de centros de distribución",
    impact: "100,000 roles automatizados",
    logo: "/ecommerce-startup-office.jpg",
    source: "CNBC 2024",
  },
  {
    company: "Salesforce",
    industry: "Software",
    size: "Enterprise",
    result: "Einstein AI procesa millones de consultas",
    impact: "50% menos tiempo en CRM",
    logo: "/financial-consulting-office.jpg",
    source: "Forbes 2024",
  },
  {
    company: "Goldman Sachs",
    industry: "Finanzas",
    size: "Enterprise",
    result: "AI automatiza análisis de trading",
    impact: "300 puestos automatizados",
    logo: "/marketing-agency-creative-office.jpg",
    source: "Financial Times 2024",
  },
]

const aiNews = [
  {
    title: "Amazon automatiza 75% de sus centros de distribución",
    source: "Bloomberg",
    date: "Nov 2024",
    image: "/amazon-warehouse-robots-automation.jpg",
  },
  {
    title: "China despliega robots humanoides en fábricas masivamente",
    source: "Reuters",
    date: "Nov 2024",
    image: "/china-humanoid-robots-factory-mass-production-futu.jpg",
  },
  {
    title: "Microsoft integra Copilot en todas sus apps empresariales",
    source: "The Verge",
    date: "Oct 2024",
    image: "/microsoft-copilot-enterprise-office.jpg",
  },
  {
    title: "Tesla Optimus comienza producción para tareas industriales",
    source: "Electrek",
    date: "Oct 2024",
    image: "/tesla-optimus-robot-humanoid-futuristic.jpg",
  },
  {
    title: "Salesforce reemplaza miles de puestos con Einstein AI",
    source: "Forbes",
    date: "Sep 2024",
    image: "/salesforce-einstein-ai-crm.jpg",
  },
]

const services = [
  {
    icon: Brain,
    title: "Enjambre de Agentes Autónomos",
    description:
      "Sistema multi-agente que coordina tareas complejas sin intervención humana, operando 24/7 con auto-mejora continua",
    image: "/b2b-ai-agent-chatbot-interface.jpg",
  },
  {
    icon: BarChart3,
    title: "Análisis Predictivo Cuántico",
    description:
      "Modelos de predicción que anticipan tendencias de mercado y comportamiento de clientes con 95% de precisión",
    image: "/b2b-predictive-analytics-dashboard.jpg",
  },
  {
    icon: Cpu,
    title: "Automatización Cognitiva",
    description: "AI que aprende y replica procesos de tus mejores empleados, eliminando dependencia de talento escaso",
    image: "/b2b-process-automation-workflow.jpg",
  },
  {
    icon: Shield,
    title: "Infraestructura Soberana",
    description: "Implementación on-premise con tus propios modelos, sin dependencia de terceros y máxima privacidad",
    image: "/b2b-enterprise-security-integration.jpg",
  },
]

export function B2BLanding({ onBack }: B2BLandingProps) {
  const [currentNewsIndex, setCurrentNewsIndex] = useState(0)
  const [showContactForm, setShowContactForm] = useState(false)
  const [activeScenario, setActiveScenario] = useState(0)
  const [hoveredService, setHoveredService] = useState<number | null>(null)
  const [formData, setFormData] = useState({
    company: "",
    name: "",
    email: "",
    phone: "",
    employees: "",
    country: "",
    industry: "",
    message: "",
  })
  const [formSubmitted, setFormSubmitted] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentNewsIndex((prev) => (prev + 1) % floatingNews.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  const handleSubmitForm = () => {
    const whatsappNumber = "59174234380"
    const message = `*NUEVO LEAD B2B - INSIGHTFUL UNIVERSITY*%0A%0A*Empresa:* ${formData.company}%0A*Nombre:* ${formData.name}%0A*Email:* ${formData.email}%0A*Teléfono:* ${formData.phone}%0A*País:* ${formData.country}%0A*Industria:* ${formData.industry}%0A*Empleados:* ${formData.employees}%0A*Mensaje:* ${formData.message}`
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, "_blank")
    setFormSubmitted(true)
  }

  return (
    <div className="min-h-screen bg-white relative overflow-hidden">
      {/* Neural Network Background Pattern */}
      <div className="fixed inset-0 pointer-events-none opacity-10">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="neural-pattern" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
              <circle cx="50" cy="50" r="2" fill="#0a1628" opacity="0.3" />
              <line x1="50" y1="50" x2="100" y2="0" stroke="#0a1628" strokeWidth="0.5" opacity="0.2" />
              <line x1="50" y1="50" x2="0" y2="100" stroke="#0a1628" strokeWidth="0.5" opacity="0.2" />
              <line x1="50" y1="50" x2="100" y2="100" stroke="#0a1628" strokeWidth="0.5" opacity="0.2" />
              <line x1="50" y1="50" x2="0" y2="0" stroke="#0a1628" strokeWidth="0.5" opacity="0.2" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#neural-pattern)" />
        </svg>
      </div>

      <motion.div
        className="fixed right-4 top-1/2 -translate-y-1/2 z-50 max-w-[200px] p-3 rounded-lg shadow-lg hidden lg:block"
        style={{
          background: "linear-gradient(135deg, #1e3a5f 0%, #0f2744 100%)",
          border: "1px solid rgba(255,255,255,0.1)",
        }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
      >
        <div className="flex items-start gap-2">
          <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse mt-1 flex-shrink-0" />
          <p className="text-xs text-white/90 font-light leading-relaxed">{floatingNews[currentNewsIndex]}</p>
        </div>
      </motion.div>

      {/* Header */}
      <header
        className="fixed top-0 left-0 right-0 z-40 px-4 py-4"
        style={{
          background: "linear-gradient(180deg, rgba(255,255,255,0.98) 0%, rgba(255,255,255,0.9) 100%)",
          borderBottom: "1px solid rgba(30,58,95,0.1)",
        }}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <button
            onClick={onBack}
            className="flex items-center gap-2 px-4 py-2 rounded-lg transition-colors"
            style={{ color: "#1e3a5f" }}
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm font-light tracking-wider">VOLVER</span>
          </button>

          <div className="flex items-center gap-3">
            <img src="/images/recurso-204-402x-202.png" alt="IU" className="w-8 h-10 object-contain hidden sm:block" />
            <span className="font-light tracking-widest text-sm hidden sm:block" style={{ color: "#1e3a5f" }}>
              INSIGHTFUL UNIVERSITY
            </span>
          </div>

          <button
            onClick={() => setShowContactForm(true)}
            className="px-5 py-2.5 rounded-lg font-medium text-sm tracking-wider transition-all hover:scale-105"
            style={{
              background: "#1e3a5f",
              color: "white",
            }}
          >
            CONTACTAR
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-28 pb-20 px-4 relative overflow-hidden min-h-screen flex items-center">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/dark-futuristic-technology-abstract.jpg"
            alt="Background"
            fill
            className="object-cover opacity-10"
          />
        </div>

        <div className="max-w-6xl mx-auto text-center relative z-10">
          <motion.div
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full mb-8"
            style={{
              background: "rgba(30,58,95,0.1)",
              border: "1px solid rgba(30,58,95,0.2)",
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            <Building2 className="w-4 h-4" style={{ color: "#1e3a5f" }} />
            <span className="text-sm font-light tracking-wider" style={{ color: "#1e3a5f" }}>
              SOLUCIONES EMPRESARIALES B2B
            </span>
          </motion.div>

          <motion.h1
            className="text-4xl md:text-6xl lg:text-7xl font-extralight mb-4 tracking-tight"
            style={{
              color: "white",
              textShadow: "0 0 60px rgba(30,58,95,0.8), 0 0 120px rgba(30,58,95,0.4)",
              filter: "blur(0.3px)",
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            LA INTELIGENCIA ARTIFICIAL
            <br />
            <span className="font-bold" style={{ color: "#1e3a5f" }}>
              YA ESTÁ AQUÍ
            </span>
          </motion.h1>

          <motion.h2
            className="text-xl md:text-2xl font-light mb-8 tracking-wide"
            style={{ color: "#1e3a5f" }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            TU COMPETENCIA YA ESTÁ... <span className="font-bold">AUTOMATIZANDO</span>
          </motion.h2>

          <motion.p
            className="text-lg md:text-xl max-w-3xl mx-auto mb-10 font-light leading-relaxed"
            style={{ color: "#1e3a5f" }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            Mientras tú pagas nóminas y sueldos mensuales, tus competidores reducen hasta un 50% de sus costos con AI.
            <br />
            <span className="font-medium">"Las empresas que no se adapten, quedarán atrás."</span>
          </motion.p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              onClick={() => setShowContactForm(true)}
              className="group px-8 py-4 rounded-xl font-medium text-lg tracking-wider transition-all hover:scale-105 flex items-center justify-center gap-2"
              style={{
                background: "#1e3a5f",
                color: "white",
                boxShadow: "0 10px 40px rgba(30,58,95,0.3)",
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              <Sparkles className="w-5 h-5" />
              AGENDA TU CONSULTORÍA
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>
            <motion.button
              onClick={() => document.getElementById("scenarios")?.scrollIntoView({ behavior: "smooth" })}
              className="group px-8 py-4 rounded-xl font-light text-lg tracking-wider transition-all flex items-center justify-center gap-2"
              style={{ border: "2px solid #1e3a5f", color: "#1e3a5f" }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              <Play className="w-5 h-5" />
              VER ESCENARIOS
            </motion.button>
          </div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            {[
              {
                value: "50%",
                label: "Reducción de Costos",
                icon: DollarSign,
                image: "/b2b-cost-reduction-chart.jpg",
                description: "Promedio de ahorro en empresas medianas",
              },
              {
                value: "24/7",
                label: "Operación Continua",
                icon: Clock,
                image: "/b2b-247-operations-dashboard.jpg",
                description: "Atención automatizada sin pausas",
              },
              {
                value: "85%",
                label: "Menos Errores",
                icon: Shield,
                image: "/b2b-error-reduction-analytics.jpg",
                description: "Reducción en procesos automatizados",
              },
            ].map((stat, i) => (
              <motion.div
                key={i}
                className="rounded-xl overflow-hidden transition-all duration-300 hover:scale-105 cursor-pointer"
                style={{
                  background: "white",
                  border: "1px solid rgba(30,58,95,0.1)",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.1 + i * 0.1 }}
              >
                <div className="relative h-32 overflow-hidden">
                  <Image src={stat.image || "/placeholder.svg"} alt={stat.label} fill className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-white/50 to-transparent" />
                  <div
                    className="absolute bottom-3 left-3 w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ background: "#1e3a5f" }}
                  >
                    <stat.icon className="w-5 h-5 text-white" />
                  </div>
                </div>
                <div className="p-4 text-center">
                  <p className="text-3xl font-bold mb-1" style={{ color: "#1e3a5f" }}>
                    {stat.value}
                  </p>
                  <p className="text-sm font-medium mb-1" style={{ color: "#1e3a5f" }}>
                    {stat.label}
                  </p>
                  <p className="text-xs" style={{ color: "#1e3a5f", opacity: 0.6 }}>
                    {stat.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services - fondo claro */}
      <section className="py-20 px-4" style={{ background: "rgba(30,58,95,0.03)" }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <motion.h2
              className="text-2xl md:text-4xl font-light mb-3"
              style={{ color: "#1e3a5f" }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              NUESTROS <span className="font-bold">SERVICIOS</span>
            </motion.h2>
            <motion.p
              className="font-light"
              style={{ color: "#1e3a5f", opacity: 0.6 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              Soluciones de automatización empresarial de clase mundial
            </motion.p>
          </div>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            {services.map((service, i) => (
              <motion.div
                key={i}
                className="rounded-xl overflow-hidden transition-all duration-500 cursor-pointer group bg-white"
                style={{
                  border: hoveredService === i ? "2px solid #1e3a5f" : "1px solid rgba(30,58,95,0.1)",
                  transform: hoveredService === i ? "scale(1.05)" : "scale(1)",
                  boxShadow: hoveredService === i ? "0 20px 40px rgba(30,58,95,0.15)" : "0 4px 20px rgba(0,0,0,0.05)",
                }}
                onMouseEnter={() => setHoveredService(i)}
                onMouseLeave={() => setHoveredService(null)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.1 }}
              >
                <motion.div
                  className="relative h-40 overflow-hidden"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                >
                  <Image
                    src={service.image || "/placeholder.svg"}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
                  <div
                    className="absolute bottom-3 left-3 w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ background: "#1e3a5f" }}
                  >
                    <motion.div
                      className="w-5 h-5 text-white"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.1 }}
                    >
                      <service.icon className="w-7 h-7" style={{ color: "#1e3a5f" }} />
                    </motion.div>
                  </div>
                </motion.div>

                <motion.div
                  className="p-5"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                >
                  <motion.h3
                    className="font-medium mb-2"
                    style={{ color: "#1e3a5f" }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 }}
                  >
                    {service.title}
                  </motion.h3>
                  <motion.p
                    className="text-sm font-light"
                    style={{ color: "#1e3a5f", opacity: 0.6 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 }}
                  >
                    {service.description}
                  </motion.p>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Before/After Scenarios con gráficos */}
      <section id="scenarios" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <motion.h2
              className="text-2xl md:text-4xl font-light mb-3"
              style={{ color: "#1e3a5f" }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              ANTES vs DESPUÉS de <span className="font-bold">IMPLEMENTAR AI</span>
            </motion.h2>
            <motion.p
              className="font-light"
              style={{ color: "#1e3a5f", opacity: 0.6 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              Proyecciones basadas en implementaciones reales en empresas LATAM
            </motion.p>
          </div>

          {/* Scenario Tabs */}
          <motion.div
            className="flex flex-wrap justify-center gap-3 mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            {beforeAfterScenarios.map((scenario, index) => (
              <motion.button
                key={index}
                onClick={() => setActiveScenario(index)}
                className="px-5 py-3 rounded-xl font-medium text-sm transition-all flex items-center gap-2"
                style={{
                  background: activeScenario === index ? "#1e3a5f" : "white",
                  color: activeScenario === index ? "white" : "#1e3a5f",
                  border: `2px solid ${activeScenario === index ? "#1e3a5f" : "rgba(30,58,95,0.2)"}`,
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.1 }}
              >
                <motion.div
                  className="w-4 h-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                >
                  <scenario.icon className="w-4 h-4" />
                </motion.div>
                <motion.div
                  className=""
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                >
                  {scenario.title}
                </motion.div>
              </motion.button>
            ))}
          </motion.div>

          {/* Active Scenario Display */}
          <motion.div
            className="rounded-2xl overflow-hidden bg-white"
            style={{
              border: "1px solid rgba(30,58,95,0.1)",
              boxShadow: "0 10px 40px rgba(0,0,0,0.08)",
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            {/* Scenario Image Header */}
            <motion.div
              className="relative h-64 md:h-80 overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              <Image
                src={beforeAfterScenarios[activeScenario].image || "/placeholder.svg"}
                alt={beforeAfterScenarios[activeScenario].title}
                fill
                className="object-cover"
              />
              <div
                className="absolute inset-0"
                style={{ background: "linear-gradient(to top, rgba(30,58,95,0.95), rgba(30,58,95,0.3))" }}
              />

              <motion.div
                className="absolute bottom-0 left-0 right-0 p-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.1 }}
              >
                <motion.div
                  className="flex items-center justify-between"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                >
                  <motion.div
                    className="flex items-center gap-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 }}
                  >
                    <motion.div
                      className="w-14 h-14 rounded-xl flex items-center justify-center bg-white"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.1 }}
                    >
                      {(() => {
                        const IconComponent = beforeAfterScenarios[activeScenario].icon
                        return <IconComponent className="w-7 h-7" style={{ color: "#1e3a5f" }} />
                      })()}
                    </motion.div>
                    <motion.div
                      className=""
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.1 }}
                    >
                      <motion.h3
                        className="text-2xl md:text-3xl font-bold text-white"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: 0.1 }}
                      >
                        {beforeAfterScenarios[activeScenario].title}
                      </motion.h3>
                      <motion.p className="text-white/60">Transformación con AI</motion.p>
                    </motion.div>
                  </motion.div>
                  <motion.div
                    className="px-6 py-3 rounded-full text-2xl font-bold"
                    style={{ background: "rgba(34,197,94,0.2)", color: "#4ade80" }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 }}
                  >
                    -{beforeAfterScenarios[activeScenario].savings} AHORRO
                  </motion.div>
                </motion.div>
              </motion.div>
            </motion.div>

            <motion.div
              className="p-6 border-b"
              style={{ borderColor: "rgba(30,58,95,0.1)" }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              <motion.h4
                className="text-center font-medium mb-4"
                style={{ color: "#1e3a5f" }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.1 }}
              >
                Comparativa de Costos Mensuales
              </motion.h4>
              <motion.div
                className="flex items-end justify-center gap-8 h-32"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.1 }}
              >
                <motion.div
                  className="text-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                >
                  <motion.div
                    className="w-20 rounded-t-lg transition-all duration-500"
                    style={{
                      height: "100%",
                      background: "linear-gradient(to top, #ef4444, #f87171)",
                    }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 }}
                  />
                  <motion.p
                    className="text-xs mt-2 font-medium"
                    style={{ color: "#ef4444" }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 }}
                  >
                    ANTES
                  </motion.p>
                  <motion.p
                    className="text-sm font-bold"
                    style={{ color: "#1e3a5f" }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 }}
                  >
                    ${beforeAfterScenarios[activeScenario].chartData.before.toLocaleString()}
                  </motion.p>
                </motion.div>
                <motion.div
                  className="text-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                >
                  <motion.div
                    className="w-20 rounded-t-lg transition-all duration-500"
                    style={{
                      height: `${(beforeAfterScenarios[activeScenario].chartData.after / beforeAfterScenarios[activeScenario].chartData.before) * 100}%`,
                      background: "linear-gradient(to top, #22c55e, #4ade80)",
                    }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 }}
                  />
                  <motion.p
                    className="text-xs mt-2 font-medium"
                    style={{ color: "#22c55e" }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 }}
                  >
                    DESPUÉS
                  </motion.p>
                  <motion.p
                    className="text-sm font-bold"
                    style={{ color: "#1e3a5f" }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 }}
                  >
                    ${beforeAfterScenarios[activeScenario].chartData.after.toLocaleString()}
                  </motion.p>
                </motion.div>
              </motion.div>
            </motion.div>

            {/* Before/After Comparison */}
            <motion.div
              className="grid md:grid-cols-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              {/* Before */}
              <motion.div
                className="p-8"
                style={{ background: "rgba(239,68,68,0.03)", borderRight: "1px solid rgba(30,58,95,0.1)" }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.1 }}
              >
                <motion.div
                  className="flex items-center gap-3 mb-6"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                >
                  <XCircle className="w-6 h-6 text-red-500" />
                  <motion.span className="text-lg font-bold text-red-500 tracking-wider">ANTES (Sin AI)</motion.span>
                </motion.div>
                <motion.ul
                  className="space-y-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                >
                  {Object.entries(beforeAfterScenarios[activeScenario].before).map(([key, val], i) => (
                    <motion.li
                      key={i}
                      className="flex items-center gap-3 p-3 rounded-lg"
                      style={{ background: "rgba(239,68,68,0.05)" }}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.1 }}
                    >
                      <XCircle className="w-4 h-4 text-red-400 flex-shrink-0" />
                      <motion.span
                        className="font-light"
                        style={{ color: "#1e3a5f" }}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: 0.1 }}
                      >
                        {val}
                      </motion.span>
                    </motion.li>
                  ))}
                </motion.ul>
              </motion.div>

              {/* After */}
              <motion.div
                className="p-8"
                style={{ background: "rgba(34,197,94,0.03)" }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.1 }}
              >
                <motion.div
                  className="flex items-center gap-3 mb-6"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                >
                  <CheckCircle2 className="w-6 h-6 text-green-500" />
                  <motion.span className="text-lg font-bold text-green-500 tracking-wider">
                    DESPUÉS (Con AI)
                  </motion.span>
                </motion.div>
                <motion.ul
                  className="space-y-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                >
                  {Object.entries(beforeAfterScenarios[activeScenario].after).map(([key, val], i) => (
                    <motion.li
                      key={i}
                      className="flex items-center gap-3 p-3 rounded-lg"
                      style={{ background: "rgba(34,197,94,0.05)" }}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.1 }}
                    >
                      <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />
                      <motion.span
                        className="font-light"
                        style={{ color: "#1e3a5f" }}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: 0.1 }}
                      >
                        {val}
                      </motion.span>
                    </motion.li>
                  ))}
                </motion.ul>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* AI News Section */}
      <section className="py-20 px-4" style={{ background: "rgba(30,58,95,0.03)" }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <motion.div
              className="flex items-center justify-center gap-2 mb-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              <Newspaper className="w-5 h-5" style={{ color: "#1e3a5f" }} />
              <motion.h2
                className="text-2xl md:text-4xl font-light"
                style={{ color: "#1e3a5f" }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.1 }}
              >
                ÚLTIMAS NOTICIAS <span className="font-bold">AI</span>
              </motion.h2>
            </motion.div>
            <motion.p
              className="font-light"
              style={{ color: "#1e3a5f", opacity: 0.6 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              Lo que está pasando en el mundo de la automatización
            </motion.p>
          </div>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            {aiNews.map((news, index) => (
              <motion.div
                key={index}
                className="rounded-xl overflow-hidden group cursor-pointer transition-all duration-300 hover:scale-105 bg-white"
                style={{
                  border: "1px solid rgba(30,58,95,0.1)",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.1 }}
              >
                <motion.div
                  className="relative h-40 overflow-hidden"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                >
                  <Image
                    src={news.image || "/placeholder.svg"}
                    alt={news.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
                  <motion.div
                    className="absolute top-3 left-3 px-2 py-1 rounded text-xs font-medium"
                    style={{ background: "#1e3a5f", color: "white" }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 }}
                  >
                    {news.source}
                  </motion.div>
                </motion.div>

                <motion.div
                  className="p-5"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                >
                  <motion.div
                    className="flex items-center gap-2 text-xs mb-2"
                    style={{ color: "#1e3a5f", opacity: 0.5 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 }}
                  >
                    <Globe className="w-3 h-3" />
                    <motion.span>{news.date}</motion.span>
                  </motion.div>
                  <motion.h3
                    className="font-light text-sm leading-relaxed"
                    style={{ color: "#1e3a5f" }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 }}
                  >
                    {news.title}
                  </motion.h3>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <motion.div
              className="flex items-center justify-center gap-2 mb-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              <Trophy className="w-5 h-5" style={{ color: "#1e3a5f" }} />
              <motion.h2
                className="text-2xl md:text-4xl font-light"
                style={{ color: "#1e3a5f" }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.1 }}
              >
                CASOS DE ÉXITO <span className="font-bold">EN EL MUNDO</span>
              </motion.h2>
            </motion.div>
            <motion.p
              className="font-light"
              style={{ color: "#1e3a5f", opacity: 0.6 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              Empresas que ya están transformando sus operaciones con AI
            </motion.p>
          </div>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            {successCases.map((case_, index) => (
              <motion.div
                key={index}
                className="rounded-xl overflow-hidden group cursor-pointer transition-all duration-300 hover:scale-105 bg-white"
                style={{
                  border: "1px solid rgba(30,58,95,0.1)",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.1 }}
              >
                <motion.div
                  className="relative h-36 overflow-hidden"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                >
                  <Image
                    src={case_.logo || "/placeholder.svg"}
                    alt={case_.company}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div
                    className="absolute inset-0"
                    style={{ background: "linear-gradient(to top, rgba(30,58,95,0.9), rgba(30,58,95,0.3))" }}
                  />
                  <motion.div
                    className="absolute bottom-3 left-3 right-3 flex items-center justify-between"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 }}
                  >
                    <motion.span className="text-white font-bold text-lg">{case_.company}</motion.span>
                    <motion.span
                      className="px-2 py-1 rounded text-xs font-medium bg-white"
                      style={{ color: "#1e3a5f" }}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.1 }}
                    >
                      {case_.size}
                    </motion.span>
                  </motion.div>
                </motion.div>

                <motion.div
                  className="p-5"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                >
                  <motion.p
                    className="text-xs mb-2"
                    style={{ color: "#1e3a5f", opacity: 0.5 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 }}
                  >
                    {case_.industry} • {case_.source}
                  </motion.p>
                  <motion.p
                    className="text-sm font-light mb-3"
                    style={{ color: "#1e3a5f" }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 }}
                  >
                    {case_.result}
                  </motion.p>
                  <motion.div
                    className="px-3 py-2 rounded-lg text-center"
                    style={{ background: "rgba(34,197,94,0.1)" }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 }}
                  >
                    <motion.p className="text-green-600 font-bold text-sm">{case_.impact}</motion.p>
                  </motion.div>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 relative overflow-hidden" style={{ background: "#1e3a5f" }}>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.h2
            className="text-3xl md:text-5xl font-light text-white mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            ¿LISTO PARA <span className="font-bold">TRANSFORMAR</span> TU EMPRESA?
          </motion.h2>
          <motion.p className="text-white/60 text-lg mb-10 font-light">
            Contáctanos y descubre cuánto podrías ahorrar con AI
          </motion.p>
          <motion.button
            onClick={() => setShowContactForm(true)}
            className="group px-10 py-5 rounded-xl font-bold text-xl tracking-wider transition-all hover:scale-105 flex items-center justify-center gap-3 mx-auto"
            style={{ background: "white", color: "#1e3a5f" }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            <MessageCircle className="w-6 h-6" />
            CONTACTAR AHORA
            <ChevronRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
          </motion.button>
        </div>
      </section>

      {showContactForm && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: "rgba(0,0,0,0.8)" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <motion.div
            className="w-full max-w-lg rounded-2xl p-8 relative max-h-[90vh] overflow-y-auto bg-white"
            style={{ border: "1px solid rgba(30,58,95,0.1)" }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            <motion.button
              onClick={() => setShowContactForm(false)}
              className="absolute top-4 right-4"
              style={{ color: "#1e3a5f", opacity: 0.5 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              <XCircle className="w-6 h-6" />
            </motion.button>

            {!formSubmitted ? (
              <>
                <motion.div
                  className="text-center mb-8"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                >
                  <motion.div
                    className="w-12 h-12 mx-auto mb-4"
                    style={{ color: "#1e3a5f" }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 }}
                  >
                    <Building2 className="w-12 h-12 mx-auto mb-4" style={{ color: "#1e3a5f" }} />
                  </motion.div>
                  <motion.h3
                    className="text-2xl font-bold mb-2"
                    style={{ color: "#1e3a5f" }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 }}
                  >
                    CONTÁCTANOS
                  </motion.h3>
                  <motion.p
                    className="font-light"
                    style={{ color: "#1e3a5f", opacity: 0.6 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 }}
                  >
                    Completa el formulario y te contactaremos
                  </motion.p>
                </motion.div>

                <motion.div
                  className="space-y-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                >
                  <input
                    type="text"
                    placeholder="Nombre de tu Empresa *"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2"
                    style={{ borderColor: "rgba(30,58,95,0.2)", color: "#1e3a5f" }}
                  />
                  <input
                    type="text"
                    placeholder="Tu Nombre Completo *"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2"
                    style={{ borderColor: "rgba(30,58,95,0.2)", color: "#1e3a5f" }}
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="email"
                      placeholder="Email Corporativo *"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2"
                      style={{ borderColor: "rgba(30,58,95,0.2)", color: "#1e3a5f" }}
                    />
                    <input
                      type="tel"
                      placeholder="Teléfono *"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2"
                      style={{ borderColor: "rgba(30,58,95,0.2)", color: "#1e3a5f" }}
                    />
                  </div>
                  <select
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2"
                    style={{ borderColor: "rgba(30,58,95,0.2)", color: "#1e3a5f" }}
                  >
                    <option value="">País *</option>
                    <option value="Bolivia">Bolivia</option>
                    <option value="México">México</option>
                    <option value="Colombia">Colombia</option>
                    <option value="Argentina">Argentina</option>
                    <option value="Chile">Chile</option>
                    <option value="Perú">Perú</option>
                    <option value="Ecuador">Ecuador</option>
                    <option value="España">España</option>
                    <option value="Estados Unidos">Estados Unidos</option>
                    <option value="Otro">Otro</option>
                  </select>
                  <select
                    value={formData.industry}
                    onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2"
                    style={{ borderColor: "rgba(30,58,95,0.2)", color: "#1e3a5f" }}
                  >
                    <option value="">Industria / Rubro *</option>
                    <option value="Tecnología">Tecnología</option>
                    <option value="Finanzas">Finanzas / Banca</option>
                    <option value="Retail">Retail / E-commerce</option>
                    <option value="Manufactura">Manufactura</option>
                    <option value="Salud">Salud</option>
                    <option value="Educación">Educación</option>
                    <option value="Logística">Logística / Transporte</option>
                    <option value="Servicios">Servicios Profesionales</option>
                    <option value="Inmobiliaria">Inmobiliaria</option>
                    <option value="Otro">Otro</option>
                  </select>
                  <select
                    value={formData.employees}
                    onChange={(e) => setFormData({ ...formData, employees: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2"
                    style={{ borderColor: "rgba(30,58,95,0.2)", color: "#1e3a5f" }}
                  >
                    <option value="">Número de Empleados</option>
                    <option value="1-10">1-10 empleados</option>
                    <option value="11-50">11-50 empleados</option>
                    <option value="51-200">51-200 empleados</option>
                    <option value="201-500">201-500 empleados</option>
                    <option value="500+">500+ empleados</option>
                  </select>
                  <textarea
                    placeholder="¿Qué procesos te gustaría automatizar?"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={3}
                    className="w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 resize-none"
                    style={{ borderColor: "rgba(30,58,95,0.2)", color: "#1e3a5f" }}
                  />
                  <motion.button
                    onClick={handleSubmitForm}
                    className="w-full py-4 rounded-xl font-bold text-lg tracking-wider transition-all hover:scale-105"
                    style={{ background: "#1e3a5f", color: "white" }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 }}
                  >
                    ENVIAR SOLICITUD
                  </motion.button>
                </motion.div>

                <motion.div
                  className="mt-6 pt-6 border-t flex items-center justify-center gap-6 text-sm"
                  style={{ borderColor: "rgba(30,58,95,0.1)", color: "#1e3a5f", opacity: 0.5 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                >
                  <motion.div
                    className="flex items-center gap-2"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 }}
                  >
                    <Phone className="w-4 h-4" />
                    <motion.span>+591 74234380</motion.span>
                  </motion.div>
                  <motion.div
                    className="flex items-center gap-2"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 }}
                  >
                    <Mail className="w-4 h-4" />
                    <motion.span>b2b@insightful.university</motion.span>
                  </motion.div>
                </motion.div>
              </>
            ) : (
              <motion.div
                className="text-center py-10"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.1 }}
              >
                <motion.div
                  className="w-16 h-16 mx-auto mb-4 text-green-500"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                >
                  <CheckCircle2 className="w-16 h-16 mx-auto mb-4 text-green-500" />
                </motion.div>
                <motion.h3
                  className="text-2xl font-bold mb-2"
                  style={{ color: "#1e3a5f" }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                >
                  ¡Mensaje Enviado!
                </motion.h3>
                <motion.p
                  className="font-light mb-6"
                  style={{ color: "#1e3a5f", opacity: 0.6 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                >
                  Te contactaremos pronto por WhatsApp
                </motion.p>
                <motion.button
                  onClick={() => {
                    setShowContactForm(false)
                    setFormSubmitted(false)
                  }}
                  className="px-6 py-3 rounded-lg"
                  style={{ background: "#1e3a5f", color: "white" }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                >
                  CERRAR
                </motion.button>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      )}
    </div>
  )
}

export default B2BLanding
