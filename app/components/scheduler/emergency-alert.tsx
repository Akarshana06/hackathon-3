"use client"

import { AlertTriangle, X } from "lucide-react"
import { Button } from "@/components/ui/button"

interface EmergencyAlertProps {
  onDismiss: () => void
}

export default function EmergencyAlert({ onDismiss }: EmergencyAlertProps) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-card rounded-xl shadow-2xl max-w-md w-full border-2 border-destructive animate-pulse-subtle">
        <div className="p-8 text-center">
          <AlertTriangle className="w-16 h-16 text-destructive mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-destructive mb-3">EMERGENCY DETECTED</h2>
          <p className="text-card-foreground mb-6 text-lg font-semibold">
            Your symptoms require immediate medical attention
          </p>

          <div className="p-4 bg-destructive/10 rounded-lg mb-6 border border-destructive/30">
            <p className="text-sm text-card-foreground mb-3">
              <strong>Please take immediate action:</strong>
            </p>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>
                📞 Call Emergency Services: <strong>911</strong>
              </p>
              <p>🏥 Go to nearest hospital emergency room</p>
              <p>🚑 Request ambulance if unable to drive</p>
            </div>
          </div>

          <div className="space-y-3">
            <a
              href="tel:911"
              className="block px-6 py-3 bg-destructive text-destructive-foreground font-bold rounded-lg hover:bg-destructive/90 transition-colors"
            >
              Call 911 Now
            </a>
            <Button variant="outline" onClick={onDismiss} className="w-full border-border bg-transparent">
              <X className="w-4 h-4 mr-2" />
              Back to Scheduler
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
