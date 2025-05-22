"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

type LanguageContextType = {
  language: string
  setLanguage: (lang: string) => void
  isArabic: boolean
  toggleLanguage: () => void
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  // استخدام localStorage لتخزين اللغة المفضلة (مع التحقق من وجود window)
  const [language, setLanguage] = useState<string>("ar")
  const isArabic = language === "ar"

  useEffect(() => {
    // تحقق من اللغة المخزنة في localStorage عند تحميل الصفحة
    const savedLanguage = localStorage.getItem("preferredLanguage")
    if (savedLanguage) {
      setLanguage(savedLanguage)
    }
  }, [])

  useEffect(() => {
    // تحديث اتجاه الصفحة واللغة عند تغيير اللغة
    document.documentElement.dir = isArabic ? "rtl" : "ltr"
    document.documentElement.lang = language

    // حفظ اللغة المفضلة في localStorage
    localStorage.setItem("preferredLanguage", language)
  }, [language, isArabic])

  const toggleLanguage = () => {
    setLanguage(isArabic ? "en" : "ar")
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, isArabic, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
