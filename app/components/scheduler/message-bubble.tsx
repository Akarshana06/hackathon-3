interface MessageBubbleProps {
  role: "user" | "assistant"
  content: string
}

export default function MessageBubble({ role, content }: MessageBubbleProps) {
  return (
    <div className={`flex ${role === "user" ? "justify-end" : "justify-start"} animate-slide-in`}>
      <div
        className={`max-w-xs md:max-w-md px-4 py-3 rounded-lg ${
          role === "user"
            ? "bg-primary text-primary-foreground rounded-br-none"
            : "bg-muted text-card-foreground rounded-bl-none"
        }`}
      >
        <p className="text-sm leading-relaxed">{content}</p>
      </div>
    </div>
  )
}
