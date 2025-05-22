"use client"

import { Button } from "@/components/ui/button"
import { Globe } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export default function LanguageSwitcher() {
  const { language, toggleLanguage } = useLanguage()

  return (
    <Button
      variant="ghost"
      size="sm"
      className="flex items-center gap-1 text-zinc-400 hover:bg-zinc-800 hover:text-white"
      onClick={toggleLanguage}
    >
      <Globe className="h-4 w-4" />
      <span>{language === "ar" ? "EN" : "عربي"}</span>
    </Button>
  )
}
