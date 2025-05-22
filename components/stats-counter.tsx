"use client"

import { useState, useEffect, useRef } from "react"
import { motion } from "framer-motion"

interface StatsCounterProps {
  end: number
  suffix?: string
  label: string
}

export default function StatsCounter({ end, suffix = "", label }: StatsCounterProps) {
  const [count, setCount] = useState(0)
  const countRef = useRef(0)
  const frameRef = useRef(0)
  const startTimeRef = useRef(0)
  const durationRef = useRef(2000) // 2 seconds animation

  useEffect(() => {
    const animate = (timestamp: number) => {
      if (!startTimeRef.current) {
        startTimeRef.current = timestamp
      }

      const progress = Math.min((timestamp - startTimeRef.current) / durationRef.current, 1)

      // Easing function for smoother animation
      const easedProgress = progress === 1 ? 1 : 1 - Math.pow(1 - progress, 3)

      countRef.current = Math.floor(easedProgress * end)
      setCount(countRef.current)

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(animate)
      } else {
        setCount(end)
      }
    }

    frameRef.current = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(frameRef.current)
    }
  }, [end])

  // Format large numbers with commas
  const formattedCount = count.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="text-center"
    >
      <div className="text-2xl font-bold text-white">
        {formattedCount}
        {suffix}
      </div>
      <div className="text-sm text-zinc-400">{label}</div>
    </motion.div>
  )
}
