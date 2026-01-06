"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Heart, Globe, Clock, Shield } from "lucide-react"

interface WelcomeScreenProps {
  onStart: () => void
}

export default function WelcomeScreen({ onStart }: WelcomeScreenProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-primary/5 via-background to-secondary/5 px-4">
      {/* Header */}
      <div className="mb-12 text-center animate-slide-in">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Heart className="w-8 h-8 text-accent" />
          <h1 className="text-4xl font-bold text-primary">Health-Connect</h1>
        </div>
        <p className="text-lg text-muted-foreground">Intelligent Healthcare Scheduling</p>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12 max-w-2xl">
        <FeatureCard
          icon={<Globe className="w-6 h-6" />}
          title="Multi-lingual Support"
          description="Describe symptoms in your native language"
        />
        <FeatureCard
          icon={<Clock className="w-6 h-6" />}
          title="Smart Triage"
          description="AI maps symptoms to specialists instantly"
        />
        <FeatureCard
          icon={<Shield className="w-6 h-6" />}
          title="Safety First"
          description="Emergency detection & instant alerts"
        />
        <FeatureCard
          icon={<Heart className="w-6 h-6" />}
          title="Expert Care"
          description="Connected to verified healthcare providers"
        />
      </div>

      {/* CTA Button */}
      <Button
        onClick={onStart}
        className="px-8 py-6 text-lg font-semibold bg-primary hover:bg-primary/90 text-primary-foreground rounded-full shadow-lg hover:shadow-xl transition-all duration-300 animate-slide-in"
      >
        Start Consultation
      </Button>

      {/* Footer Text */}
      <p className="mt-8 text-sm text-muted-foreground text-center max-w-md">
        Your healthcare journey begins here. Tell us how you're feeling, and we'll connect you with the right
        specialist.
      </p>
    </div>
  )
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode
  title: string
  description: string
}) {
  return (
    <div className="p-6 bg-card rounded-xl border border-border hover:border-primary/30 hover:shadow-md transition-all duration-300">
      <div className="flex items-start gap-4">
        <div className="p-2 bg-secondary/10 rounded-lg text-secondary">{icon}</div>
        <div>
          <h3 className="font-semibold text-card-foreground mb-1">{title}</h3>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
      </div>
    </div>
  )
}
