"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Bot, Menu, X } from "lucide-react"
import LanguageSwitcher from "@/components/language-switcher"
import { useLanguage } from "@/lib/language-context"

export default function MainNav() {
  const { isArabic } = useLanguage()
  const pathname = usePathname()
  const [scrollY, setScrollY] = useState(0)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    window.addEventListener("scroll", handleScroll)
    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  // إغلاق القائمة عند تغيير المسار
  useEffect(() => {
    setIsMenuOpen(false)
  }, [pathname])

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        scrollY > 50 ? "bg-[#0a0a0f]/90 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 text-black">
              <Bot className="h-5 w-5" />
            </div>
            <span className="text-xl font-bold">{isArabic ? "بوت ديسكورد" : "Discord Bot"}</span>
          </Link>
        </div>

        {/* القائمة للشاشات الكبيرة */}
        <div className="hidden items-center gap-6 md:flex">
          <Link
            href="/#features"
            className={`text-sm ${pathname === "/#features" ? "text-white" : "text-zinc-400 hover:text-white"}`}
          >
            {isArabic ? "المميزات" : "Features"}
          </Link>
          <Link
            href="/#commands"
            className={`text-sm ${pathname === "/#commands" ? "text-white" : "text-zinc-400 hover:text-white"}`}
          >
            {isArabic ? "الأوامر" : "Commands"}
          </Link>
          <Link
            href="/#stats"
            className={`text-sm ${pathname === "/#stats" ? "text-white" : "text-zinc-400 hover:text-white"}`}
          >
            {isArabic ? "الإحصائيات" : "Stats"}
          </Link>
          <Link
            href="/pricing"
            className={`text-sm ${pathname === "/pricing" ? "text-white" : "text-zinc-400 hover:text-white"}`}
          >
            {isArabic ? "الأسعار" : "Pricing"}
          </Link>
          <Link href="/support" className="text-sm text-yellow-500 hover:text-yellow-400">
            {isArabic ? "الدعم الفني" : "Support"}
          </Link>
        </div>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <Link href="/dashboard">
            <Button className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-black hover:from-yellow-600 hover:to-yellow-700">
              {isArabic ? "لوحة التحكم" : "Dashboard"}
            </Button>
          </Link>

          {/* زر القائمة للجوال */}
          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* قائمة الجوال */}
      {isMenuOpen && (
        <div className="absolute left-0 right-0 top-16 z-50 bg-[#0a0a0f]/95 backdrop-blur-md md:hidden">
          <div className="container mx-auto px-4 py-4">
            <div className="flex flex-col space-y-4">
              <Link href="/#features" className="rounded-md p-2 text-zinc-400 hover:bg-zinc-800 hover:text-white">
                {isArabic ? "المميزات" : "Features"}
              </Link>
              <Link href="/#commands" className="rounded-md p-2 text-zinc-400 hover:bg-zinc-800 hover:text-white">
                {isArabic ? "الأوامر" : "Commands"}
              </Link>
              <Link href="/#stats" className="rounded-md p-2 text-zinc-400 hover:bg-zinc-800 hover:text-white">
                {isArabic ? "الإحصائيات" : "Stats"}
              </Link>
              <Link href="/pricing" className="rounded-md p-2 text-zinc-400 hover:bg-zinc-800 hover:text-white">
                {isArabic ? "الأسعار" : "Pricing"}
              </Link>
              <Link href="/support" className="rounded-md p-2 text-yellow-500 hover:text-yellow-400">
                {isArabic ? "الدعم الفني" : "Support"}
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
