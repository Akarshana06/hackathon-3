"use client"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Globe } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"
import { Language } from "@/lib/translations"

export default function LanguageSelector() {
  const { language, setLanguage } = useLanguage()
  
  const LANGUAGES = [
    { code: "en" as const, name: "English" },
    { code: "es" as const, name: "Español" },
    { code: "fr" as const, name: "Français" },
    { code: "de" as const, name: "Deutsch" },
    { code: "zh" as const, name: "中文" },
    { code: "hi" as const, name: "हिन्दी" },
  ]

  const handleLanguageChange = (newLanguage: string) => {
    setLanguage(newLanguage as Language);
  };

  return (
    <div className="flex items-center gap-2">
      <Globe className="w-4 h-4 text-muted-foreground" />
      <Select value={language} onValueChange={handleLanguageChange}>
        <SelectTrigger className="w-[140px] bg-background border-border">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {LANGUAGES.map((lang) => (
            <SelectItem key={lang.code} value={lang.code}>
              {lang.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
