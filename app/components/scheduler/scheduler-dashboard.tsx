"use client"

import type React from "react"

import { useState } from "react"
import ChatInterface from "./chat-interface"
import TriagePanel from "./triage-panel"
import AppointmentBooker from "./appointment-booker"
import EmergencyAlert from "./emergency-alert"
import LanguageSelector from "./language-selector"

type SchedulerStep = "chat" | "triage" | "booking"

interface TriageData {
  specialty: string
  severity: "low" | "medium" | "high" | "emergency"
  symptoms: string[]
  isEmergency: boolean
}

export default function SchedulerDashboard() {
  const [currentStep, setCurrentStep] = useState<SchedulerStep>("chat")
  const [language, setLanguage] = useState("en")
  const [triageData, setTriageData] = useState<TriageData | null>(null)
  const [showEmergencyAlert, setShowEmergencyAlert] = useState(false)

  const handleSymptomSubmit = (symptoms: string, detected: TriageData) => {
    if (detected.isEmergency) {
      setShowEmergencyAlert(true)
      return
    }
    setTriageData(detected)
    setCurrentStep("triage")
  }

  const handleBookingClick = () => {
    setCurrentStep("booking")
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-card/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold">HC</span>
            </div>
            <div>
              <h1 className="font-bold text-foreground">Health-Connect</h1>
              <p className="text-xs text-muted-foreground">AI Healthcare Scheduler</p>
            </div>
          </div>
          <LanguageSelector value={language} onChange={setLanguage} />
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Chat Panel */}
          <div className="lg:col-span-2">
            {currentStep === "chat" && <ChatInterface onSubmit={handleSymptomSubmit} language={language} />}
            {currentStep === "triage" && triageData && (
              <TriagePanel data={triageData} onBookClick={handleBookingClick} />
            )}
            {currentStep === "booking" && triageData && <AppointmentBooker specialty={triageData.specialty} />}
          </div>

          {/* Info Panel */}
          <div className="space-y-6">
            <InfoCard title="How it Works">
              <ol className="space-y-3 text-sm">
                <li className="flex gap-3">
                  <span className="font-bold text-primary">1</span>
                  <span>Describe your symptoms naturally</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-primary">2</span>
                  <span>AI identifies the right specialist</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-primary">3</span>
                  <span>Choose your preferred time slot</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-primary">4</span>
                  <span>Instant confirmation & prep guide</span>
                </li>
              </ol>
            </InfoCard>

            <InfoCard title="Supported Languages">
              <div className="flex flex-wrap gap-2">
                {["English", "Spanish", "Mandarin", "Hindi", "French", "German"].map((lang) => (
                  <span
                    key={lang}
                    className="px-3 py-1 bg-secondary/10 text-secondary rounded-full text-xs font-medium"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </InfoCard>

            <InfoCard title="Emergency?">
              <p className="text-sm text-muted-foreground mb-3">
                If you experience severe symptoms, please call emergency services immediately or visit the nearest
                hospital.
              </p>
              <button className="w-full px-4 py-2 bg-destructive text-destructive-foreground rounded-lg font-semibold hover:bg-destructive/90 transition-colors">
                Call Emergency (911)
              </button>
            </InfoCard>
          </div>
        </div>
      </div>

      {/* Emergency Alert */}
      {showEmergencyAlert && <EmergencyAlert onDismiss={() => setShowEmergencyAlert(false)} />}
    </div>
  )
}

function InfoCard({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="p-6 bg-card rounded-xl border border-border shadow-sm hover:shadow-md transition-shadow">
      <h3 className="font-semibold text-card-foreground mb-4">{title}</h3>
      {children}
    </div>
  )
}
