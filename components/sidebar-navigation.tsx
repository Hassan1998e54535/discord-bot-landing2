"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  Home,
  Shield,
  Ticket,
  Music,
  Megaphone,
  Gamepad2,
  Layers,
  Users,
  Crown,
  Settings,
  Cog,
  HelpCircle,
  LogOut,
} from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { cn } from "@/lib/utils"
import { motion } from "framer-motion"
import { useState } from "react"

interface SidebarNavigationProps {
  isCollapsed: boolean
  setIsCollapsed: (value: boolean) => void
}

export default function SidebarNavigation({ isCollapsed, setIsCollapsed }: SidebarNavigationProps) {
  const { isArabic } = useLanguage()
  const pathname = usePathname()
  const [hoveredItem, setHoveredItem] = useState<string | null>(null)

  const navItems = [
    {
      name: isArabic ? "الرئيسية" : "Home",
      href: "/dashboard",
      icon: Home,
    },
    {
      name: isArabic ? "الحماية" : "Protection",
      href: "/dashboard/protection",
      icon: Shield,
    },
    {
      name: isArabic ? "التذاكر" : "Tickets",
      href: "/dashboard/tickets",
      icon: Ticket,
    },
    {
      name: isArabic ? "الموسيقى" : "Music",
      href: "/dashboard/music",
      icon: Music,
    },
    {
      name: isArabic ? "الإعلانات" : "Announcements",
      href: "/dashboard/announcements",
      icon: Megaphone,
    },
    {
      name: isArabic ? "الألعاب" : "Games",
      href: "/dashboard/games",
      icon: Gamepad2,
    },
    {
      name: isArabic ? "الأدوار" : "Roles",
      href: "/dashboard/roles",
      icon: Layers,
    },
    {
      name: isArabic ? "الأعضاء" : "Members",
      href: "/dashboard/members",
      icon: Users,
    },
    {
      name: isArabic ? "البريميوم" : "Premium",
      href: "/dashboard/premium",
      icon: Crown,
    },
  ]

  const settingsItems = [
    {
      name: isArabic ? "إعدادات البوت" : "Bot Settings",
      href: "/dashboard/bot-settings",
      icon: Cog,
    },
    {
      name: isArabic ? "إعدادات السيرفر" : "Server Settings",
      href: "/dashboard/server-settings",
      icon: Settings,
    },
  ]

  const footerItems = [
    {
      name: isArabic ? "المساعدة" : "Help",
      href: "/support",
      icon: HelpCircle,
    },
    {
      name: isArabic ? "تسجيل الخروج" : "Logout",
      href: "/",
      icon: LogOut,
    },
  ]

  const isActive = (href: string) => {
    if (href === "/dashboard" && pathname === "/dashboard") {
      return true
    }
    return pathname.startsWith(href) && href !== "/dashboard"
  }

  // Animation variants
  const sidebarVariants = {
    expanded: { width: "16rem" },
    collapsed: { width: "4.5rem" },
  }

  const itemVariants = {
    expanded: { opacity: 1, x: 0 },
    collapsed: { opacity: 0, x: -10 },
  }

  const iconVariants = {
    expanded: { marginRight: "0.75rem" },
    collapsed: { marginRight: "0" },
  }

  return (
    <motion.aside
      initial={false}
      animate={isCollapsed ? "collapsed" : "expanded"}
      variants={sidebarVariants}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="fixed inset-y-0 z-20 flex flex-col border-r border-[#1e1e26] bg-[#0f0f13] pt-16"
    >
      <div className="flex flex-1 flex-col gap-1 overflow-y-auto p-3">
        {navItems.map((item) => {
          const active = isActive(item.href)
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group relative flex items-center gap-3 rounded-lg p-3 text-sm font-medium transition-colors",
                active
                  ? "bg-gradient-to-r from-yellow-500/20 to-yellow-500/10 text-yellow-500"
                  : "text-zinc-400 hover:bg-[#1e1e26] hover:text-white",
              )}
              onMouseEnter={() => setHoveredItem(item.href)}
              onMouseLeave={() => setHoveredItem(null)}
            >
              <motion.div
                variants={iconVariants}
                transition={{ duration: 0.3 }}
                className="flex items-center justify-center"
              >
                <item.icon className="h-5 w-5" />
              </motion.div>
              <motion.span
                variants={itemVariants}
                transition={{ duration: 0.3 }}
                className={
                  isCollapsed
                    ? "absolute left-full ml-2 whitespace-nowrap rounded-md bg-[#17171f] px-2 py-1 text-xs opacity-0 shadow-md group-hover:opacity-100"
                    : ""
                }
              >
                {item.name}
              </motion.span>
              {active && (
                <motion.div
                  layoutId="activeIndicator"
                  className="absolute inset-y-0 left-0 w-1 rounded-r-md bg-yellow-500"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                />
              )}
              {hoveredItem === item.href && !active && (
                <motion.div
                  layoutId="hoverIndicator"
                  className="absolute inset-y-0 left-0 w-1 rounded-r-md bg-zinc-400"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                />
              )}
            </Link>
          )
        })}

        {!isCollapsed && (
          <div className="mt-6 space-y-2 px-3">
            <h3 className="text-xs font-semibold uppercase text-zinc-500">{isArabic ? "الإعدادات" : "Settings"}</h3>
            <div className="space-y-1">
              {settingsItems.map((item) => {
                const active = isActive(item.href)
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "group relative flex items-center gap-3 rounded-lg p-3 text-sm font-medium transition-colors",
                      active
                        ? "bg-gradient-to-r from-yellow-500/20 to-yellow-500/10 text-yellow-500"
                        : "text-zinc-400 hover:bg-[#1e1e26] hover:text-white",
                    )}
                    onMouseEnter={() => setHoveredItem(item.href)}
                    onMouseLeave={() => setHoveredItem(null)}
                  >
                    <item.icon className="h-5 w-5" />
                    <span>{item.name}</span>
                    {active && (
                      <motion.div
                        layoutId="activeIndicator"
                        className="absolute inset-y-0 left-0 w-1 rounded-r-md bg-yellow-500"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      />
                    )}
                    {hoveredItem === item.href && !active && (
                      <motion.div
                        layoutId="hoverIndicator"
                        className="absolute inset-y-0 left-0 w-1 rounded-r-md bg-zinc-400"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      />
                    )}
                  </Link>
                )
              })}
            </div>
          </div>
        )}

        {isCollapsed && (
          <div className="space-y-1 mt-6">
            {settingsItems.map((item) => {
              const active = isActive(item.href)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "group relative flex items-center gap-3 rounded-lg p-3 text-sm font-medium transition-colors",
                    active
                      ? "bg-gradient-to-r from-yellow-500/20 to-yellow-500/10 text-yellow-500"
                      : "text-zinc-400 hover:bg-[#1e1e26] hover:text-white",
                  )}
                  onMouseEnter={() => setHoveredItem(item.href)}
                  onMouseLeave={() => setHoveredItem(null)}
                >
                  <item.icon className="h-5 w-5" />
                  <motion.span
                    variants={itemVariants}
                    transition={{ duration: 0.3 }}
                    className="absolute left-full ml-2 whitespace-nowrap rounded-md bg-[#17171f] px-2 py-1 text-xs opacity-0 shadow-md group-hover:opacity-100"
                  >
                    {item.name}
                  </motion.span>
                  {active && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute inset-y-0 left-0 w-1 rounded-r-md bg-yellow-500"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    />
                  )}
                  {hoveredItem === item.href && !active && (
                    <motion.div
                      layoutId="hoverIndicator"
                      className="absolute inset-y-0 left-0 w-1 rounded-r-md bg-zinc-400"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    />
                  )}
                </Link>
              )
            })}
          </div>
        )}
      </div>
      <div className="border-t border-[#1e1e26] p-3">
        {footerItems.map((item) => {
          const active = isActive(item.href)
          return (
            <Link
              key={item.href}
              href={item.href}
              className="group relative flex items-center gap-3 rounded-lg p-3 text-sm font-medium text-zinc-400 transition-colors hover:bg-[#1e1e26] hover:text-white"
              onMouseEnter={() => setHoveredItem(item.href)}
              onMouseLeave={() => setHoveredItem(null)}
            >
              <motion.div
                variants={iconVariants}
                transition={{ duration: 0.3 }}
                className="flex items-center justify-center"
              >
                <item.icon className="h-5 w-5" />
              </motion.div>
              <motion.span
                variants={itemVariants}
                transition={{ duration: 0.3 }}
                className={
                  isCollapsed
                    ? "absolute left-full ml-2 whitespace-nowrap rounded-md bg-[#17171f] px-2 py-1 text-xs opacity-0 shadow-md group-hover:opacity-100"
                    : ""
                }
              >
                {item.name}
              </motion.span>
              {hoveredItem === item.href && (
                <motion.div
                  layoutId="hoverIndicator"
                  className="absolute inset-y-0 left-0 w-1 rounded-r-md bg-zinc-400"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                />
              )}
            </Link>
          )
        })}
      </div>
    </motion.aside>
  )
}
