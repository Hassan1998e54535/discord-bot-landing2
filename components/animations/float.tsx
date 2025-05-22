"use client"

import type React from "react"

import { motion } from "framer-motion"

interface FloatProps {
  children: React.ReactNode
  className?: string
  duration?: number
  distance?: number
}

export default function Float({ children, className = "", duration = 3, distance = 10 }: FloatProps) {
  return (
    <motion.div
      animate={{
        y: [0, -distance, 0],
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
