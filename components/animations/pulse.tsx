"use client"

import type React from "react"

import { motion } from "framer-motion"

interface PulseProps {
  children: React.ReactNode
  className?: string
  duration?: number
  scale?: number
}

export default function Pulse({ children, className = "", duration = 2, scale = 1.05 }: PulseProps) {
  return (
    <motion.div
      animate={{
        scale: [1, scale, 1],
      }}
      transition={{
        duration,
        ease: "easeInOut",
        repeat: Number.POSITIVE_INFINITY,
        repeatType: "loop",
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
