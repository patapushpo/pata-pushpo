"use client"

import { useEffect, useState } from "react"

export function Footer() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 1200)
    return () => clearTimeout(timer)
  }, [])

  return (
    <footer
      className={`text-center py-12 border-t border-border/50 transition-all duration-1000 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
    >
      <p className="text-muted-foreground">
        Made with ❤️ by{" "}
        <a href="http://beacons.ai/mhjim" className="text-primary font-semibold hover:text-accent transition-colors duration-300">MH Jim</a>
      </p>
      <p className="text-sm text-muted-foreground/70 mt-2">
        © {new Date().getFullYear()} Pata Pushpo. All rights reserved.
      </p>
    </footer>
  )
}
