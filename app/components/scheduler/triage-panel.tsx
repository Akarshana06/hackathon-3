"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { AlertCircle, CheckCircle2, Zap } from "lucide-react"

interface TriagePanelProps {
  data: {
    specialty: string
    severity: "low" | "medium" | "high" | "emergency"
    symptoms: string[]
    isEmergency: boolean
  }
  onBookClick: () => void
}

const specialtyDetails: Record<string, { description: string; icon: React.ReactNode }> = {
  Orthopedics: {
    description: "Specialist in bone and joint disorders",
    icon: "🦴",
  },
  Cardiology: {
    description: "Heart and cardiovascular specialist",
    icon: "❤️",
  },
  Neurology: {
    description: "Nervous system specialist",
    icon: "🧠",
  },
  Gastroenterology: {
    description: "Digestive system specialist",
    icon: "🫁",
  },
}

export default function TriagePanel({ data, onBookClick }: TriagePanelProps) {
  const specialty = specialtyDetails[data.specialty] || {
    description: "Healthcare specialist",
    icon: "👨‍⚕️",
  }

  const severityConfig = {
    low: { color: "bg-green-500/10 text-green-700 dark:text-green-400", label: "Low" },
    medium: { color: "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400", label: "Medium" },
    high: { color: "bg-orange-500/10 text-orange-700 dark:text-orange-400", label: "High" },
    emergency: { color: "bg-red-500/10 text-red-700 dark:text-red-400", label: "Emergency" },
  }

  const config = severityConfig[data.severity]

  return (
    <div className="space-y-6 animate-slide-in">
      {/* Specialty Match */}
      <div className="p-8 bg-card rounded-xl border border-border shadow-sm">
        <h2 className="text-2xl font-bold text-card-foreground mb-2">Recommended Specialist</h2>
        <p className="text-muted-foreground mb-6">
          Based on your symptoms, we've identified the best care path for you
        </p>

        <div className="p-6 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-lg border border-primary/20 mb-6">
          <div className="flex items-start gap-4">
            <div className="text-5xl">{specialty.icon}</div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-primary mb-1">{data.specialty}</h3>
              <p className="text-muted-foreground mb-4">{specialty.description}</p>

              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">Urgency Level:</span>
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${config.color}`}>{config.label}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Detected Symptoms */}
        <div className="mb-6">
          <h4 className="font-semibold text-card-foreground mb-3">Detected Symptoms</h4>
          <div className="flex flex-wrap gap-2">
            {data.symptoms.map((symptom, i) => (
              <span key={i} className="px-3 py-2 bg-secondary/10 text-secondary rounded-lg text-sm font-medium">
                {symptom}
              </span>
            ))}
          </div>
        </div>

        {/* Next Steps */}
        <div className="p-4 bg-muted/50 rounded-lg mb-6">
          <h4 className="font-semibold text-card-foreground mb-2 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-secondary" />
            Next Steps
          </h4>
          <ol className="space-y-2 text-sm text-muted-foreground">
            <li className="flex gap-2">
              <span className="font-bold text-primary">1</span>
              <span>Review available appointment slots</span>
            </li>
            <li className="flex gap-2">
              <span className="font-bold text-primary">2</span>
              <span>Select your preferred date and time</span>
            </li>
            <li className="flex gap-2">
              <span className="font-bold text-primary">3</span>
              <span>Receive instant confirmation</span>
            </li>
            <li className="flex gap-2">
              <span className="font-bold text-primary">4</span>
              <span>Get pre-visit preparation guide</span>
            </li>
          </ol>
        </div>

        <Button
          onClick={onBookClick}
          className="w-full px-6 py-6 bg-accent hover:bg-accent/90 text-accent-foreground font-semibold rounded-lg text-lg"
        >
          <Zap className="w-5 h-5 mr-2" />
          Book Appointment
        </Button>
      </div>

      {/* Safety Note */}
      <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg flex gap-3">
        <AlertCircle className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
        <div className="text-sm text-blue-900 dark:text-blue-200">
          <p className="font-semibold mb-1">Always Emergency First</p>
          <p>If you experience severe symptoms at any time, please call emergency services (911) immediately.</p>
        </div>
      </div>
    </div>
  )
}
