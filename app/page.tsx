"use client"

import { useState, useEffect } from "react"
import { IntroSequence } from "@/components/intro-sequence"
import { OfficialGateModal } from "@/components/official-gate-modal"
import { LandingPage } from "@/components/landing-page"
import { StudentDashboard } from "@/components/student-dashboard"
import { AICodeRain } from "@/components/christmas-effects"
import { FunnelCheckout } from "@/components/funnel-checkout"

const INTRO_TAP_LOCK_KEY = "intro_tap_lock"

export default function Home() {
  const [phase, setPhase] = useState<"intro" | "modal" | "landing" | "dashboard">("intro")
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)
  const [isHydrated, setIsHydrated] = useState(false)

  useEffect(() => {
    sessionStorage.removeItem(INTRO_TAP_LOCK_KEY)
    setIsHydrated(true)
  }, [])

  const handleIntroComplete = () => {
    setPhase("modal")
  }

  const handleModalClose = () => {
    setPhase("landing")
  }

  const handleEnterDashboard = () => {
    setPhase("dashboard")
  }

  const handleOpenCheckout = () => {
    setIsCheckoutOpen(true)
  }

  const handleCheckoutComplete = () => {
    setIsCheckoutOpen(false)
    setPhase("dashboard")
  }

  const handleBack = () => {
    setPhase("modal")
  }

  if (!isHydrated) {
    return (
      <main className="min-h-screen bg-[#0a1628] overflow-hidden">
        <div className="fixed inset-0 bg-[#0a1628] z-50" />
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-[#0a1628] overflow-hidden">
      <AICodeRain />

      {phase === "intro" && <IntroSequence onComplete={handleIntroComplete} />}
      {phase === "modal" && <OfficialGateModal onClose={handleModalClose} />}
      {phase === "landing" && (
        <LandingPage onEnterDashboard={handleEnterDashboard} onOpenCheckout={handleOpenCheckout} onBack={handleBack} />
      )}
      {phase === "dashboard" && <StudentDashboard />}

      {isCheckoutOpen && <FunnelCheckout onClose={() => setIsCheckoutOpen(false)} onSuccess={handleCheckoutComplete} />}
    </main>
  )
}
