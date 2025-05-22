"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { LucideIcon } from "lucide-react"

interface StatCardProps {
  title: string
  value: number
  subtitle: string
  icon: LucideIcon
  trend: number
  trendLabel: string
  iconColor: string
  iconBgColor: string
}

export default function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  trendLabel,
  iconColor,
  iconBgColor,
}: StatCardProps) {
  const [displayValue, setDisplayValue] = useState(0)
  const isTrendPositive = trend > 0

  // Animate the counter
  useEffect(() => {
    const duration = 1500
    const frameDuration = 1000 / 60
    const totalFrames = Math.round(duration / frameDuration)
    let frame = 0

    const counter = setInterval(() => {
      frame++
      const progress = frame / totalFrames
      const currentCount = Math.floor(value * progress)

      setDisplayValue(currentCount)

      if (frame === totalFrames) {
        clearInterval(counter)
        setDisplayValue(value)
      }
    }, frameDuration)

    return () => clearInterval(counter)
  }, [value])

  // Format the number with commas
  const formattedValue = displayValue.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
    >
      <Card className="overflow-hidden border-[#1e1e26] bg-[#17171f]">
        <CardContent className="p-0">
          <div className="flex items-center justify-between border-b border-[#1e1e26] p-4">
            <h3 className="font-medium">{title}</h3>
            <Badge
              className={
                isTrendPositive
                  ? "bg-gradient-to-r from-green-500 to-green-600 text-black hover:from-green-600 hover:to-green-700"
                  : "bg-gradient-to-r from-red-500 to-red-600 text-black hover:from-red-600 hover:to-red-700"
              }
            >
              {isTrendPositive ? "+" : ""}
              {trend}% {trendLabel}
            </Badge>
          </div>
          <div className="flex items-center justify-between p-4">
            <motion.div
              className={`flex h-12 w-12 items-center justify-center rounded-lg ${iconBgColor} ${iconColor}`}
              whileHover={{ rotate: 15 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Icon className="h-6 w-6" />
            </motion.div>
            <div className="text-right">
              <motion.div
                className="text-3xl font-bold"
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.3, type: "spring" }}
              >
                {formattedValue}
              </motion.div>
              <div className="text-xs text-zinc-400">{subtitle}</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
