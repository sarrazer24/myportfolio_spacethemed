"use client"

import type { ReactNode } from "react"
import { motion } from "framer-motion"
import { usePathname } from "next/navigation"
import Navbar from "@/components/layout/Navbar"
import FooterSection from "@/components/layout/FooterSection"
import StarsGame from "@/components/layout/StarsGame"

export default function SiteShell({ children }: { children: ReactNode }) {
  const pathname = usePathname()

  return (
    <div className="site-shell relative z-10 flex min-h-screen flex-col overflow-x-hidden bg-[#f7f3ee] text-slate-900 transition-colors duration-500">
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="stars opacity-30"></div>
        <div className="stars2 opacity-20"></div>
        <div className="stars3 opacity-20"></div>
      </div>
      <div className="site-backdrop pointer-events-none fixed inset-0 z-0 bg-gradient-to-br from-cocoa-100/60 via-transparent to-cocoa-50/80 transition-colors duration-500" />
      <Navbar />
      <motion.div
        key={pathname}
        className="relative z-10 flex flex-1 flex-col"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        {children}
      </motion.div>
      <FooterSection />
      <StarsGame />
    </div>
  )
}
