"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Send, Loader } from "lucide-react"
import MessageBubble from "./message-bubble"
import { useLanguage } from "@/contexts/language-context"

interface ChatInterfaceProps {
  onSubmit: (symptoms: string, data: any) => void
}

export default function ChatInterface({ onSubmit }: ChatInterfaceProps) {
  const { language } = useLanguage()
  const [messages, setMessages] = useState<Array<{ role: "user" | "assistant"; content: string }>>([
    {
      role: "assistant",
      content:
        language === "en"
          ? "Hello! I'm your healthcare assistant. Please describe your symptoms or how you're feeling today."
          : "¡Hola! Soy tu asistente de salud. Por favor, describe tus síntomas o cómo te sientes hoy.",
    },
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return

    setIsLoading(true)
    const userMessage = input
    setInput("")
    setMessages((prev) => [...prev, { role: "user", content: userMessage }])

    // Simulate AI processing
    setTimeout(() => {
      // Mock AI response and triage
      const mockResponse =
        language === "en"
          ? "Thank you for sharing. Based on your symptoms, I'm identifying the best specialist for you..."
          : "Gracias por compartir. Basándome en tus síntomas, estoy identificando al mejor especialista para ti..."

      setMessages((prev) => [...prev, { role: "assistant", content: mockResponse }])

      // Mock triage data
      const triageData = {
        specialty: "Orthopedics",
        severity: "medium" as const,
        symptoms: ["back pain", "difficulty walking"],
        isEmergency: false,
      }

      setTimeout(() => {
        onSubmit(userMessage, triageData)
      }, 1000)

      setIsLoading(false)
    }, 2000)
  }

  return (
    <div className="flex flex-col h-[600px] bg-card rounded-xl border border-border shadow-sm">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.map((msg, i) => (
          <MessageBubble key={i} role={msg.role} content={msg.content} />
        ))}
        {isLoading && (
          <div className="flex items-center gap-2 text-muted-foreground">
            <Loader className="w-4 h-4 animate-spin" />
            <span className="text-sm">Analyzing your symptoms...</span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} className="p-6 border-t border-border flex gap-3">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={language === "en" ? "Describe your symptoms..." : "Describe tus síntomas..."}
          className="flex-1 px-4 py-3 bg-input border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
          disabled={isLoading}
        />
        <Button
          type="submit"
          disabled={!input.trim() || isLoading}
          className="px-6 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg"
        >
          <Send className="w-4 h-4" />
        </Button>
      </form>
    </div>
  )
}
