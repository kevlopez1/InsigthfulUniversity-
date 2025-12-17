"use client"

import { useState, useEffect } from "react"
import {
  Award,
  Globe,
  Shield,
  MapPin,
  Shirt,
  Leaf,
  ShoppingCart,
  ArrowLeft,
  Truck,
  CreditCard,
  QrCode,
  Star,
  Zap,
  Gift,
  TrendingUp,
  Eye,
  Package,
  BadgePercent,
  CheckCircle,
  Wallet,
  Hourglass,
  Clock,
} from "lucide-react"
import { B2BLanding } from "./b2b-landing"
import { FaWhatsapp, FaTelegram, FaDiscord } from "react-icons/fa"

interface OfficialGateModalProps {
  isOpen: boolean
  onClose: () => void
}

interface CartItem {
  id: number
  quantity: number
}

const slides = [
  {
    title: "Slide 1",
    desc: "Description for slide 1",
  },
  {
    title: "Slide 2",
    desc: "Description for slide 2",
  },
]

export function OfficialGateModal({ isOpen, onClose }: OfficialGateModalProps) {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [storeOpen, setStoreOpen] = useState(false)
  const [showB2B, setShowB2B] = useState(false)
  const [cart, setCart] = useState<CartItem[]>([])
  const [quantities, setQuantities] = useState<{ [key: number]: number }>({ 1: 1, 2: 1, 3: 1 })
  const [shippingMode, setShippingMode] = useState<"international" | "bolivia">("international")
  const [paymentMethod, setPaymentMethod] = useState<"crypto" | "qr" | "card">("crypto")
  const [isVisible, setIsVisible] = useState(false)
  const [priceMode, setPriceMode] = useState<"retail" | "wholesale">("retail")
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [showFullPresentation, setShowFullPresentation] = useState(true)

  useEffect(() => {
    requestAnimationFrame(() => setIsVisible(true))
  }, [])

  useEffect(() => {
    const slideTimer = setInterval(() => {
      setCurrentSlide((s) => (s + 1) % slides.length)
    }, 4000)
    return () => clearInterval(slideTimer)
  }, [])

  const benefits = [
    {
      icon: Shirt,
      title: "Insightful Code (El Tecnólogo Interno)",
      desc: "Genera, testea y lanza MVPs de software con comandos de texto en minutos. Tu propio equipo de desarrollo de IA, incluido.",
    },
    {
      icon: Globe,
      title: "Domina las habilidades del 2026 - 2030",
      desc: "De ninguna manera esperes una década a titularte, tu título en 2027 será obsoleto.",
    },
    {
      icon: Shield,
      title: "Habilidad trilingüe de monopolio",
      desc: "Español, Inglés y Portugués corporativo para dominar el eje económico de LATAM/US. Una ventaja que te diferencia.",
    },
    {
      icon: MapPin,
      title: "Acceso VIP a la cúpula tecnológica",
      desc: "Presencia en los eventos donde se moldea el futuro: DevCon, Token2049.",
    },
    {
      icon: Award,
      title: "Titulación irrefutable en Blockchain",
      desc: "Verificable. Inmune a la burocracia, global y transferible a Web3.",
    },
  ]

  const products = [
    {
      id: 1,
      name: "Cognitive Logbook",
      subtitle: "TACTICAL EDITION",
      description: "Cuaderno reciclado premium con sistema de productividad integrado y papel libre de ácido.",
      price: 29.99,
      originalPrice: 49.99,
      image: "/cognitive-logbook-tactical-notebook-dark.jpg",
      rating: 4.9,
      reviews: 847,
      sold: "1.2K",
      badge: "ECO",
      discount: 38,
    },
    {
      id: 2,
      name: "MACA-POWER ULTRA",
      subtitle: "KEV PHARMA",
      description: "Maca Negra 300mg + Ginseng 100mg + Alga Verde 100mg. 60 cápsulas de rendimiento cognitivo.",
      price: 34.99,
      originalPrice: 54.99,
      image: "/maca-power-supplement-jar-dark.jpg",
      rating: 4.8,
      reviews: 1203,
      sold: "2.5K",
      badge: "HOT",
      discount: 36,
    },
    {
      id: 3,
      name: "Full Agro-Tech Bundle",
      subtitle: "STARTER KIT",
      description: "Kit completo de agricultura sostenible: semillas orgánicas, herramientas eco y guía digital.",
      price: 89.99,
      originalPrice: 149.99,
      image: "/agro-tech-bundle-kit-dark.jpg",
      rating: 4.7,
      reviews: 532,
      sold: "890",
      badge: "BUNDLE",
      discount: 40,
    },
  ]

  const getPrice = (price: number) => {
    return priceMode === "wholesale" ? price * 0.7 : price
  }

  const addToCart = (product: any) => {
    const existingItem = cart.find((item) => item.id === product.id)
    if (existingItem) {
      setCart(cart.map((item) => (item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)))
    } else {
      setCart([...cart, { id: product.id, quantity: 1 }])
    }
  }

  const updateQuantity = (productId: number, delta: number) => {
    setQuantities((prev) => ({
      ...prev,
      [productId]: Math.max(1, (prev[productId] || 1) + delta),
    }))
  }

  const getCartTotal = () => {
    return cart.reduce((total, item) => {
      const product = products.find((p) => p.id === item.id)
      return total + (product ? getPrice(product.price) * item.quantity : 0)
    }, 0)
  }

  if (showB2B) {
    return <B2BLanding onBack={() => setShowB2B(false)} />
  }

  if (storeOpen) {
    return (
      <div
        className="fixed inset-0 z-[100] overflow-y-auto"
        style={{
          background: "linear-gradient(180deg, #0a0a0a 0%, #000000 100%)",
          animation: "fade-in 300ms ease-out forwards",
        }}
      >
        {/* Fixed Top Bar - Estilo Temu */}
        <div
          className="sticky top-0 z-20 w-full"
          style={{
            background: "linear-gradient(180deg, rgba(0,0,0,0.98) 0%, rgba(0,0,0,0.95) 100%)",
            borderBottom: "1px solid rgba(255,215,0,0.15)",
            backdropFilter: "blur(20px)",
          }}
        >
          <div className="max-w-7xl mx-auto px-4 py-3">
            {/* Top row with navigation */}
            <div className="flex items-center justify-between mb-2">
              <button
                onClick={() => setStoreOpen(false)}
                className="flex items-center gap-2 group"
                style={{ transition: "transform 150ms ease" }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "translateX(-5px)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "translateX(0)")}
              >
                <ArrowLeft className="w-5 h-5 text-white/60 group-hover:text-white" />
                <span className="text-white/60 group-hover:text-white text-xs uppercase tracking-widest">VOLVER</span>
              </button>

              {/* Search bar - Temu style */}
              <div
                className="flex-1 mx-4 max-w-md hidden md:flex items-center gap-2 px-4 py-2 rounded-full"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
              >
                <Eye className="w-4 h-4 text-white/40" />
                <span className="text-white/40 text-sm">Buscar productos eco...</span>
              </div>

              {/* Cart */}
              {cart.length > 0 && (
                <button
                  onClick={() => setCheckoutOpen(true)}
                  className="relative flex items-center gap-2 px-4 py-2 rounded-full"
                  style={{
                    background: "linear-gradient(135deg, #FFD700 0%, #FFA500 100%)",
                    boxShadow: "0 4px 15px rgba(255, 215, 0, 0.3)",
                  }}
                >
                  <ShoppingCart className="w-5 h-5 text-black" />
                  <span className="text-black font-bold">{cart.reduce((t, i) => t + i.quantity, 0)}</span>
                </button>
              )}
            </div>

            {/* Promo banner - Temu style */}
            <div
              className="flex items-center justify-center gap-4 py-2 px-4 rounded-lg overflow-hidden"
              style={{
                background:
                  "linear-gradient(90deg, rgba(255,215,0,0.1) 0%, rgba(255,165,0,0.1) 50%, rgba(255,215,0,0.1) 100%)",
                border: "1px solid rgba(255,215,0,0.2)",
              }}
            >
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-yellow-400" />
                <span className="text-yellow-400 text-xs font-bold uppercase tracking-wider">Flash Sale</span>
              </div>
              <div className="h-4 w-px bg-white/20" />
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-green-400" />
                <span className="text-green-400 text-[10px]">Delivery Nacional e Internacional</span>
              </div>
              <div className="h-4 w-px bg-white/20 hidden sm:block" />
              <div className="hidden sm:flex items-center gap-2">
                <Gift className="w-4 h-4 text-pink-400" />
                <span className="text-pink-400 text-xs">Ofertas Exclusivas</span>
              </div>
            </div>
          </div>
        </div>

        {/* Hero Section - Temu style */}
        <div className="relative py-8 px-4 text-center overflow-hidden">
          {/* Background effects */}
          <div
            className="absolute inset-0"
            style={{
              background: "radial-gradient(ellipse at center top, rgba(255,215,0,0.1) 0%, transparent 60%)",
            }}
          />

          {/* Floating badges */}
          <div className="absolute top-4 left-4 flex flex-col gap-2">
            <span
              className="px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1"
              style={{
                background: "linear-gradient(135deg, #FF6B6B 0%, #FF8E53 100%)",
                color: "white",
              }}
            >
              <TrendingUp className="w-3 h-3" />
              HOT
            </span>
          </div>

          <div className="relative z-10">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Leaf className="w-6 h-6 text-green-400" />
              <span className="text-xs uppercase tracking-[0.3em] text-white/60 font-light">INSIGHTFUL POWERED</span>
              <Leaf className="w-6 h-6 text-green-400" />
            </div>

            <h1
              className="text-4xl md:text-6xl font-black uppercase tracking-tight mb-4"
              style={{
                background: "linear-gradient(135deg, #FFD700 0%, #FFFFFF 50%, #FFD700 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                textShadow: "0 0 60px rgba(255,215,0,0.3)",
              }}
            >
              ECO-ARMORY
            </h1>

            <p className="text-white/50 text-xs max-w-md mx-auto mb-6">
              Equipamiento táctico sostenible para operadores conscientes. Próximos lanzamientos disponibles pronto.
            </p>

            {/* Stats row - Temu style */}
            <div className="flex items-center justify-center gap-6 md:gap-10 mb-6">
              <div className="text-center">
                <div className="flex items-center justify-center gap-1">
                  <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  <span className="text-white font-bold">4.9</span>
                </div>
                <span className="text-white/40 text-xs">Rating</span>
              </div>
              <div className="h-8 w-px bg-white/10" />
              <div className="text-center">
                <span className="text-white font-bold">2.5K+</span>
                <p className="text-white/40 text-xs">Vendidos</p>
              </div>
              <div className="h-8 w-px bg-white/10" />
              <div className="text-center">
                <span className="text-white font-bold">100%</span>
                <p className="text-white/40 text-xs">Eco-Friendly</p>
              </div>
            </div>

            {/* Mode Toggle - Temu style tabs */}
            <div
              className="inline-flex items-center p-1 rounded-full mx-auto"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <button
                onClick={() => setPriceMode("retail")}
                className="px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2"
                style={{
                  background:
                    priceMode === "retail" ? "linear-gradient(135deg, #FFD700 0%, #FFA500 100%)" : "transparent",
                  color: priceMode === "retail" ? "#000000" : "rgba(255,255,255,0.5)",
                  boxShadow: priceMode === "retail" ? "0 0 20px rgba(255,255,255,0.4)" : "none",
                  transition: "all 200ms ease",
                }}
              >
                <Package className="w-4 h-4" />
                INDIVIDUAL
              </button>
              <button
                onClick={() => setPriceMode("wholesale")}
                className="px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2 relative"
                style={{
                  background:
                    priceMode === "wholesale" ? "linear-gradient(135deg, #FFD700 0%, #FFA500 100%)" : "transparent",
                  color: priceMode === "wholesale" ? "#000000" : "rgba(255,255,255,0.5)",
                  boxShadow: priceMode === "wholesale" ? "0 0 20px rgba(255,255,255,0.4)" : "none",
                  transition: "all 200ms ease",
                }}
              >
                <BadgePercent className="w-4 h-4" />
                MAYORISTA -30%
                {priceMode !== "wholesale" && (
                  <span
                    className="absolute -top-2 -right-2 px-1.5 py-0.5 rounded text-[10px] font-bold"
                    style={{
                      background: "#FF4444",
                      color: "white",
                    }}
                  >
                    SAVE
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Products Grid - Coming Soon Style */}
        <div className="px-4 pb-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl mx-auto">
            {products.map((product) => (
              <div
                key={product.id}
                className="group relative rounded-2xl overflow-hidden"
                style={{
                  background: "linear-gradient(180deg, rgba(20,20,20,1) 0%, rgba(10,10,10,1) 100%)",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                {/* Image Container - Now showing hourglass */}
                <div className="relative aspect-square overflow-hidden bg-gradient-to-b from-white/5 to-transparent flex items-center justify-center">
                  <div className="text-center">
                    <Hourglass className="w-16 h-16 text-white/30 mx-auto mb-4 animate-pulse" />
                    <p className="text-white/50 text-lg font-bold tracking-wider">EN PROCESO</p>
                    <p className="text-white/30 text-xs mt-2">Próximamente disponible</p>
                  </div>

                  <div className="absolute top-3 left-3">
                    <span
                      className="px-3 py-1.5 rounded-full text-[10px] font-bold uppercase"
                      style={{
                        background: "rgba(255,255,255,0.1)",
                        border: "1px solid rgba(255,255,255,0.2)",
                        color: "#ffffff",
                      }}
                    >
                      PRÓXIMAMENTE
                    </span>
                  </div>
                </div>

                <div className="p-4">
                  <p className="text-[10px] uppercase tracking-widest text-white/40 mb-1">{product.subtitle}</p>
                  <h3 className="text-white font-bold text-sm mb-2 line-clamp-1">{product.name}</h3>
                  <p className="text-white/40 text-xs mb-3 line-clamp-2">{product.description}</p>

                  {/* Coming Soon indicator instead of price */}
                  <div
                    className="flex items-center justify-center py-3 rounded-lg"
                    style={{ background: "rgba(255,255,255,0.05)" }}
                  >
                    <Clock className="w-4 h-4 text-white/40 mr-2" />
                    <span className="text-white/60 text-sm font-medium">En proceso</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div
          className="py-8 text-center"
          style={{
            borderTop: "1px solid rgba(255,215,0,0.1)",
            background: "linear-gradient(180deg, transparent 0%, rgba(255,215,0,0.02) 100%)",
          }}
        >
          <p className="text-xs uppercase tracking-[0.2em]" style={{ color: "rgba(255,215,0,0.4)" }}>
            Sostenibilidad Táctica. Powered by Insightful University.
          </p>
        </div>

        {/* Checkout Modal */}
        {checkoutOpen && (
          <div
            className="fixed inset-0 z-[110] flex items-center justify-center p-4"
            style={{
              background: "rgba(0,0,0,0.95)",
              backdropFilter: "blur(20px)",
              animation: "fade-in 200ms ease-out forwards",
            }}
          >
            <div
              className="relative w-full max-w-lg rounded-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
              style={{
                background: "linear-gradient(180deg, #0a0a0a 0%, #000000 100%)",
                border: "1px solid rgba(255,215,0,0.1)",
                animation: "scale-in 300ms cubic-bezier(0.16, 1, 0.3, 1) forwards",
              }}
            >
              {/* Header */}
              <div
                className="sticky top-0 z-10 p-6"
                style={{ background: "#0a0a0a", borderBottom: "1px solid rgba(255,215,0,0.1)" }}
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-white uppercase tracking-wider">Checkout</h2>
                  <button
                    onClick={() => setCheckoutOpen(false)}
                    className="text-white/50 hover:text-white"
                    style={{ transition: "color 150ms ease" }}
                  >
                    ✕
                  </button>
                </div>
              </div>

              <div className="p-6 space-y-6">
                {/* Cart Items */}
                <div className="space-y-3">
                  {cart.map((item) => {
                    const product = products.find((p) => p.id === item.id)
                    if (!product || item.quantity === 0) return null
                    return (
                      <div
                        key={item.id}
                        className="flex items-center justify-between p-4 rounded-xl"
                        style={{ background: "rgba(255,255,255,0.03)" }}
                      >
                        <div>
                          <p className="text-white font-medium">{product.name}</p>
                          <p className="text-white/40 text-sm">x{item.quantity}</p>
                        </div>
                        <p className="text-white font-bold">${(getPrice(product.price) * item.quantity).toFixed(2)}</p>
                      </div>
                    )
                  })}
                </div>

                {/* Shipping */}
                <div>
                  <p className="text-white/50 text-sm uppercase tracking-wider mb-3">Envío</p>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => setShippingMode("international")}
                      className="p-4 rounded-xl text-left"
                      style={{
                        background:
                          shippingMode === "international" ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.03)",
                        border:
                          shippingMode === "international"
                            ? "1px solid rgba(255,255,255,0.3)"
                            : "1px solid rgba(255,255,255,0.1)",
                        transition: "all 150ms ease",
                      }}
                    >
                      <p className="text-white text-sm font-medium">Internacional</p>
                      <p className="text-white/40 text-xs">Envío mundial</p>
                    </button>
                    <button
                      onClick={() => setShippingMode("bolivia")}
                      className="p-4 rounded-xl text-left"
                      style={{
                        background: shippingMode === "bolivia" ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.03)",
                        border:
                          shippingMode === "bolivia"
                            ? "1px solid rgba(255,255,255,0.3)"
                            : "1px solid rgba(255,255,255,0.1)",
                        transition: "all 200ms ease",
                      }}
                    >
                      <p className="text-white text-sm font-medium">Bolivia</p>
                      <p className="text-white/40 text-xs">Envío local</p>
                    </button>
                  </div>
                </div>

                {/* Payment Method */}
                <div>
                  <p className="text-white/50 text-sm uppercase tracking-wider mb-3">Método de Pago</p>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { key: "crypto", icon: Wallet, label: "Crypto" },
                      { key: "qr", icon: QrCode, label: "QR" },
                      { key: "card", icon: CreditCard, label: "Card" },
                    ].map(({ key, icon: Icon, label }) => (
                      <button
                        key={key}
                        onClick={() => setPaymentMethod(key as any)}
                        className="p-4 rounded-xl flex flex-col items-center gap-2"
                        style={{
                          background: paymentMethod === key ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.03)",
                          border:
                            paymentMethod === key
                              ? "1px solid rgba(255,255,255,0.3)"
                              : "1px solid rgba(255,255,255,0.1)",
                          transition: "all 200ms ease",
                        }}
                      >
                        <Icon className="w-5 h-5 text-white/70" />
                        <span className="text-white text-xs">{label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Total */}
                <div className="pt-4" style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-white/50 uppercase tracking-wider">Total</span>
                    <span
                      className="text-2xl font-bold"
                      style={{ color: "#00ff9d", textShadow: "0 0 20px rgba(0,255,157,0.4)" }}
                    >
                      ${getCartTotal().toFixed(2)} USD
                    </span>
                  </div>

                  <button
                    className="w-full py-4 rounded-xl text-black font-bold uppercase tracking-wider"
                    style={{
                      background: "#00ff9d",
                      boxShadow: "0 0 30px rgba(0,255,157,0.4)",
                      transition: "transform 150ms ease, box-shadow 150ms ease",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "scale(1.02)"
                      e.currentTarget.style.boxShadow = "0 0 50px rgba(0,255,157,0.6)"
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "scale(1)"
                      e.currentTarget.style.boxShadow = "0 0 30px rgba(0,255,157,0.4)"
                    }}
                  >
                    CONFIRMAR PEDIDO
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    )
  }

  return (
    <div
      className="fixed inset-0 flex items-start justify-center z-50 p-4 md:p-6 pt-10 md:pt-20 overflow-y-auto"
      style={{
        background: "radial-gradient(ellipse at top, #0c1445 0%, #050d24 40%, #020817 70%, #000000 100%)",
        opacity: isVisible ? 1 : 0,
        transition: "opacity 300ms ease-out",
      }}
    >
      {/* Stars background */}
      <div
        className="fixed inset-0 opacity-40 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(1px 1px at 20px 30px, white, transparent),
                           radial-gradient(1px 1px at 40px 70px, rgba(255,255,255,0.8), transparent),
                           radial-gradient(1px 1px at 50px 160px, white, transparent),
                           radial-gradient(1px 1px at 90px 40px, rgba(255,255,255,0.6), transparent),
                           radial-gradient(1px 1px at 130px 80px, white, transparent),
                           radial-gradient(1px 1px at 160px 120px, rgba(0,255,157,0.7), transparent),
                           radial-gradient(1px 1px at 200px 50px, white, transparent),
                           radial-gradient(1px 1px at 250px 100px, rgba(0,255,157,0.5), transparent),
                           radial-gradient(1px 1px at 300px 70px, white, transparent),
                           radial-gradient(1px 1px at 350px 140px, rgba(255,255,255,0.8), transparent)`,
          backgroundSize: "400px 200px",
        }}
      />

      <div
        className="relative max-w-lg w-full pb-10"
        style={{
          transform: isVisible ? "translateY(0) scale(1)" : "translateY(20px) scale(0.98)",
          opacity: isVisible ? 1 : 0,
          transition: "transform 400ms cubic-bezier(0.16, 1, 0.3, 1), opacity 300ms ease-out",
        }}
      >
        {/* Main Card */}
        <div
          className="relative p-6 md:p-8"
          style={{
            background: "linear-gradient(180deg, rgba(5,34,76,0.3) 0%, rgba(0,0,0,0.95) 20%, rgba(0,0,0,0.98) 100%)",
            borderRadius: "16px",
            border: "2px solid rgba(255,255,255,0.4)",
            boxShadow: "0 0 40px rgba(255,255,255,0.15), inset 0 0 60px rgba(5,34,76,0.15)",
            filter: "drop-shadow(0 0 15px rgba(255,255,255,0.1))",
          }}
        >
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <div
              className="relative"
              style={{
                animation: "float-gentle 4s ease-in-out infinite",
              }}
            >
              <div
                className="absolute inset-0 blur-xl opacity-50"
                style={{
                  background: "radial-gradient(circle, rgba(255,255,255,0.4) 0%, transparent 70%)",
                  transform: "scale(2.5)",
                }}
              />
              <img
                src="/images/recurso-204-402x-202.png"
                alt="Insightful University"
                className="relative w-24 h-32 object-contain"
                style={{ filter: "drop-shadow(0 0 15px rgba(255,255,255,0.3))" }}
              />
            </div>
          </div>

          {/* Title */}
          <div className="text-center mb-8">
            <h1
              className="text-xl md:text-3xl font-extralight text-white uppercase mb-6"
              style={{
                letterSpacing: "0.3em",
                textShadow:
                  "0 0 40px rgba(255,255,255,0.3), 0 0 80px rgba(5,34,76,0.5), 0 0 10px rgba(255,255,255,0.4)",
              }}
            >
              Insightful University
            </h1>

            <div className="space-y-2">
              <p
                className="text-white text-2xl md:text-3xl font-extralight uppercase"
                style={{
                  letterSpacing: "0.4em",
                  textShadow: "0 0 30px rgba(255,255,255,0.3), 0 0 60px rgba(5,34,76,0.6)",
                }}
              >
                EDUTECH
              </p>
              <p
                className="text-white/60 text-lg font-extralight"
                style={{
                  letterSpacing: "0.5em",
                  textShadow: "0 0 20px rgba(255,255,255,0.2)",
                }}
              >
                2026 — 2030
              </p>
            </div>
          </div>

          {/* Divider */}
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-white/20" />
            <div className="w-1.5 h-1.5 rounded-full bg-white/30" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-white/20" />
          </div>

          {/* Benefits - optimizados con CSS */}
          <div className="space-y-3 mb-8">
            {benefits.map((benefit, i) => (
              <div
                key={i}
                className="flex items-center gap-3 p-3 rounded-xl cursor-pointer hover:bg-white/5"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  border: "1px solid rgba(255,255,255,0.05)",
                  transition: "background 200ms ease, transform 200ms ease",
                }}
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{
                    background: "rgba(5,34,76,0.4)",
                    border: "1px solid rgba(255,255,255,0.15)",
                  }}
                >
                  <benefit.icon className="w-5 h-5 text-white/70" />
                </div>
                <div className="flex-1">
                  <p className="text-white font-light text-sm">{benefit.title}</p>
                  <p className="text-white/40 text-xs">{benefit.desc}</p>
                </div>
                <CheckCircle className="w-5 h-5 text-white/30" />
              </div>
            ))}
          </div>

          {/* Social Media Links */}
          <div className="flex items-center justify-center gap-6 mb-8">
            <a
              href="https://chat.whatsapp.com/C07UTgiKwseARrmB3yHMmo"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-white/30 hover:text-white/60 transition-colors"
            >
              <FaWhatsapp className="w-4 h-4" />
            </a>
            <a
              href="https://t.me/+amtyHolt2TJjMWZh"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-white/30 hover:text-white/60 transition-colors"
            >
              <FaTelegram className="w-4 h-4" />
            </a>
            <a
              href="https://discord.gg/aW9rry2GD"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-white/30 hover:text-white/60 transition-colors"
            >
              <FaDiscord className="w-4 h-4" />
            </a>
          </div>

          {/* Reserve Button */}
          <button
            onClick={onClose}
            className="w-full py-4 rounded-xl font-light text-sm uppercase"
            style={{
              background: "linear-gradient(135deg, #ffffff 0%, #f0f0f0 100%)",
              color: "#05224c",
              letterSpacing: "0.15em",
              boxShadow: "0 0 30px rgba(255,255,255,0.2)",
              transition: "transform 150ms ease, box-shadow 150ms ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.02)"
              e.currentTarget.style.boxShadow = "0 0 50px rgba(255,255,255,0.4)"
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)"
              e.currentTarget.style.boxShadow = "0 0 30px rgba(255,255,255,0.2)"
            }}
          >
            ASEGURAR MI CUPO FUNDADOR 2026
          </button>
        </div>
      </div>
    </div>
  )
}
