"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Bot, Search, Bell, Menu, X } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import UserAccountMenu from "@/components/user-account-menu"

interface DashboardHeaderProps {
  isCollapsed: boolean
  setIsCollapsed: (value: boolean) => void
}

export default function DashboardHeader({ isCollapsed, setIsCollapsed }: DashboardHeaderProps) {
  const { isArabic } = useLanguage()
  const [isScrolled, setIsScrolled] = useState(false)
  const [searchFocused, setSearchFocused] = useState(false)
  const [notificationCount, setNotificationCount] = useState(3)

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`sticky top-0 z-30 border-b transition-all duration-300 ${
        isScrolled ? "border-[#1e1e26] bg-[#0f0f13]/90 backdrop-blur-md" : "border-transparent bg-[#0f0f13]"
      }`}
    >
      <div className="flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            className="text-zinc-400 hover:bg-[#1e1e26] hover:text-white"
            onClick={() => setIsCollapsed(!isCollapsed)}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={isCollapsed ? "menu" : "close"}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {isCollapsed ? <Menu className="h-5 w-5" /> : <X className="h-5 w-5" />}
              </motion.div>
            </AnimatePresence>
          </Button>
          <Link href="/" className="flex items-center gap-2">
            <motion.div
              whileHover={{ rotate: 10 }}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 text-black"
            >
              <Bot className="h-4 w-4" />
            </motion.div>
            <motion.span
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg font-bold"
            >
              {isArabic ? "بوت ديسكورد" : "Discord Bot"}
            </motion.span>
          </Link>
        </div>
        <div className="flex items-center gap-4">
          <motion.div
            className="relative hidden md:block"
            animate={{ width: searchFocused ? "300px" : "256px" }}
            transition={{ duration: 0.3 }}
          >
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
            <Input
              type="text"
              placeholder={isArabic ? "بحث..." : "Search..."}
              className="w-full rounded-full border-[#1e1e26] bg-[#1e1e26] py-2 pl-10 pr-4 text-sm placeholder:text-zinc-500 focus:border-yellow-500 focus:ring-yellow-500"
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
            />
          </motion.div>
          <div className="relative">
            <Button
              variant="ghost"
              size="icon"
              className="relative text-zinc-400 hover:bg-[#1e1e26] hover:text-white"
              onClick={() => setNotificationCount(0)}
            >
              <Bell className="h-5 w-5" />
              <AnimatePresence>
                {notificationCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-yellow-500 text-xs font-bold text-black"
                  >
                    {notificationCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </Button>
          </div>
          <UserAccountMenu />
        </div>
      </div>
    </motion.header>
  )
}
