"use client"

import type React from "react"

import { useEffect, useRef } from "react"
import { motion, useAnimation, useInView } from "framer-motion"

interface ScaleInProps {
  children: React.ReactNode
  delay?: number
  duration?: number
  className?: string
  once?: boolean
  initialScale?: number
}

export default function ScaleIn({
  children,
  delay = 0,
  duration = 0.5,
  className = "",
  once = true,
  initialScale = 0.9,
}: ScaleInProps) {
  const controls = useAnimation()
  const ref = useRef(null)
  const isInView = useInView(ref, { once })

  useEffect(() => {
    if (isInView) {
      controls.start({ opacity: 1, scale: 1 })
    }
  }, [isInView, controls])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: initialScale }}
      animate={controls}
      transition={{
        duration,
        delay,
        ease: [0.25, 0.1, 0.25, 1.0], // Smooth easing function
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
