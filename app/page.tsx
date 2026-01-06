"use client"

import { useState } from "react"
import SchedulerDashboard from "./components/scheduler/scheduler-dashboard"
import WelcomeScreen from "./components/scheduler/welcome-screen"

export default function Home() {
  const [hasStarted, setHasStarted] = useState(false)

  return (
    <main className="min-h-screen bg-background">
      {!hasStarted ? <WelcomeScreen onStart={() => setHasStarted(true)} /> : <SchedulerDashboard />}
    </main>
  )
}
