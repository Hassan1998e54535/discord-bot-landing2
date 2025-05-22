"use client"

import { motion } from "framer-motion"
import type { LucideIcon } from "lucide-react"

interface FeatureCardProps {
  title: string
  description: string
  icon: LucideIcon
  index: number
}

export default function FeatureCard({ title, description, icon: Icon, index }: FeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group rounded-lg border border-zinc-800 bg-[#13131a] p-6 transition-all duration-300 hover:border-yellow-500/50 hover:bg-[#17171f]"
    >
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-yellow-500/20 to-yellow-600/20 text-yellow-500 transition-all duration-300 group-hover:from-yellow-500/30 group-hover:to-yellow-600/30">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="mb-2 text-xl font-semibold">{title}</h3>
      <p className="text-sm text-zinc-400">{description}</p>
    </motion.div>
  )
}
