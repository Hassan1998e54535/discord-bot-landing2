"use client"

import type React from "react"

import { motion } from "framer-motion"

interface StaggerItemProps {
  children: React.ReactNode
  direction?: "up" | "down" | "left" | "right" | "none"
  className?: string
  distance?: number
}

export default function StaggerItem({ children, direction = "up", className = "", distance = 20 }: StaggerItemProps) {
  // Set animation states based on direction
  const getVariants = () => {
    switch (direction) {
      case "up":
        return {
          hidden: { opacity: 0, y: distance },
          visible: { opacity: 1, y: 0 },
        }
      case "down":
        return {
          hidden: { opacity: 0, y: -distance },
          visible: { opacity: 1, y: 0 },
        }
      case "left":
        return {
          hidden: { opacity: 0, x: distance },
          visible: { opacity: 1, x: 0 },
        }
      case "right":
        return {
          hidden: { opacity: 0, x: -distance },
          visible: { opacity: 1, x: 0 },
        }
      case "none":
        return {
          hidden: { opacity: 0 },
          visible: { opacity: 1 },
        }
      default:
        return {
          hidden: { opacity: 0, y: distance },
          visible: { opacity: 1, y: 0 },
        }
    }
  }

  return (
    <motion.div
      variants={getVariants()}
      transition={{
        duration: 0.5,
        ease: [0.25, 0.1, 0.25, 1.0], // Smooth easing function
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
