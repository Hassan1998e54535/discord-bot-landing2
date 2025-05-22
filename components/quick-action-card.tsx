"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import type { LucideIcon } from "lucide-react"

interface QuickActionCardProps {
  icon: LucideIcon
  title: string
  description: string
  onClick: () => void
  iconColor: string
  iconBgColor: string
}

export default function QuickActionCard({
  icon: Icon,
  title,
  description,
  onClick,
  iconColor,
  iconBgColor,
}: QuickActionCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <Button
      className="h-auto flex-col gap-2 bg-gradient-to-br from-[#1e1e26] to-[#27272f] p-4 hover:from-[#27272f] hover:to-[#2e2e38]"
      variant="outline"
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div
        animate={{
          y: isHovered ? -5 : 0,
          scale: isHovered ? 1.1 : 1,
        }}
        transition={{ duration: 0.3 }}
        className={`flex h-12 w-12 items-center justify-center rounded-full ${iconBgColor} ${iconColor}`}
      >
        <Icon className="h-6 w-6" />
      </motion.div>
      <motion.div
        animate={{
          y: isHovered ? 2 : 0,
        }}
        transition={{ duration: 0.3 }}
        className="text-center"
      >
        <h3 className="font-medium">{title}</h3>
        <p className="text-xs text-zinc-400">{description}</p>
      </motion.div>
    </Button>
  )
}
