"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Clock, User, CheckCircle } from "lucide-react"

interface AppointmentBookerProps {
  specialty: string
}

const MOCK_DOCTORS = [
  { id: 1, name: "Dr. Sharma", rating: 4.9, experience: "15 years" },
  { id: 2, name: "Dr. Gupta", rating: 4.8, experience: "12 years" },
  { id: 3, name: "Dr. Patel", rating: 4.7, experience: "10 years" },
]

const MOCK_SLOTS = [
  { time: "10:00 AM", available: true },
  { time: "11:30 AM", available: true },
  { time: "2:00 PM", available: false },
  { time: "3:30 PM", available: true },
  { time: "4:45 PM", available: true },
]

export default function AppointmentBooker({ specialty }: AppointmentBookerProps) {
  const [selectedDoctor, setSelectedDoctor] = useState<number | null>(null)
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null)
  const [isConfirmed, setIsConfirmed] = useState(false)

  const handleConfirm = () => {
    if (selectedDoctor && selectedSlot) {
      setIsConfirmed(true)
    }
  }

  if (isConfirmed) {
    return (
      <div className="p-8 bg-card rounded-xl border border-border shadow-sm text-center animate-slide-in">
        <div className="mb-6">
          <CheckCircle className="w-16 h-16 text-secondary mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-card-foreground mb-2">Appointment Confirmed!</h2>
          <p className="text-muted-foreground">Your booking has been confirmed. Check your email for details.</p>
        </div>

        <div className="p-6 bg-muted/50 rounded-lg mb-6 text-left">
          <div className="space-y-3">
            <div className="flex justify-between items-center pb-3 border-b border-border">
              <span className="text-muted-foreground">Doctor</span>
              <span className="font-semibold text-card-foreground">
                {MOCK_DOCTORS.find((d) => d.id === selectedDoctor)?.name}
              </span>
            </div>
            <div className="flex justify-between items-center pb-3 border-b border-border">
              <span className="text-muted-foreground">Specialty</span>
              <span className="font-semibold text-card-foreground">{specialty}</span>
            </div>
            <div className="flex justify-between items-center pb-3 border-b border-border">
              <span className="text-muted-foreground">Date</span>
              <span className="font-semibold text-card-foreground">Tomorrow</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Time</span>
              <span className="font-semibold text-card-foreground">{selectedSlot}</span>
            </div>
          </div>
        </div>

        <div className="p-4 bg-secondary/10 border border-secondary/30 rounded-lg mb-6">
          <h4 className="font-semibold text-card-foreground mb-3">Pre-Visit Checklist</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex gap-2">
              <input type="checkbox" className="mt-0.5" defaultChecked />
              <span>Bring valid insurance card</span>
            </li>
            <li className="flex gap-2">
              <input type="checkbox" className="mt-0.5" />
              <span>Arrive 10-15 minutes early</span>
            </li>
            <li className="flex gap-2">
              <input type="checkbox" className="mt-0.5" />
              <span>Bring list of current medications</span>
            </li>
            <li className="flex gap-2">
              <input type="checkbox" className="mt-0.5" />
              <span>Wear comfortable clothing</span>
            </li>
          </ul>
        </div>

        <Button className="w-full px-6 py-3 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-lg">
          Add to Calendar
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-6 animate-slide-in">
      {/* Doctor Selection */}
      <div className="p-6 bg-card rounded-xl border border-border shadow-sm">
        <h3 className="text-xl font-bold text-card-foreground mb-4 flex items-center gap-2">
          <User className="w-5 h-5 text-primary" />
          Select Your Doctor
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {MOCK_DOCTORS.map((doctor) => (
            <button
              key={doctor.id}
              onClick={() => setSelectedDoctor(doctor.id)}
              className={`p-4 rounded-lg border-2 transition-all text-left ${
                selectedDoctor === doctor.id ? "border-primary bg-primary/5" : "border-border hover:border-primary/30"
              }`}
            >
              <div className="font-semibold text-card-foreground">{doctor.name}</div>
              <div className="text-sm text-muted-foreground">{doctor.experience} experience</div>
              <div className="text-sm text-secondary font-medium">⭐ {doctor.rating}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Time Slot Selection */}
      <div className="p-6 bg-card rounded-xl border border-border shadow-sm">
        <h3 className="text-xl font-bold text-card-foreground mb-4 flex items-center gap-2">
          <Clock className="w-5 h-5 text-secondary" />
          Select Time Slot (Tomorrow)
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {MOCK_SLOTS.map((slot) => (
            <button
              key={slot.time}
              onClick={() => slot.available && setSelectedSlot(slot.time)}
              disabled={!slot.available}
              className={`p-3 rounded-lg border-2 font-medium transition-all ${
                !slot.available
                  ? "border-border bg-muted text-muted-foreground cursor-not-allowed opacity-50"
                  : selectedSlot === slot.time
                    ? "border-accent bg-accent/10 text-accent"
                    : "border-border hover:border-accent"
              }`}
            >
              {slot.time}
            </button>
          ))}
        </div>
      </div>

      {/* Confirmation Button */}
      <Button
        onClick={handleConfirm}
        disabled={!selectedDoctor || !selectedSlot}
        className="w-full px-6 py-6 bg-primary hover:bg-primary/90 disabled:opacity-50 text-primary-foreground font-semibold rounded-lg text-lg"
      >
        <CheckCircle className="w-5 h-5 mr-2" />
        Confirm Appointment
      </Button>
    </div>
  )
}
