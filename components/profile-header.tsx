"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

export function ProfileHeader() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <header className="text-center py-16 space-y-8">
      <div className={`transition-all duration-1000 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
        <div className="relative inline-block">
          <div className="w-32 h-32 mx-auto mb-8 relative">
            <Image
              src="https://i.pinimg.com/1200x/08/90/09/0890098daf66941827c45f2a7f3b1525.jpg"
              alt="Pata Pushpo Profile Picture"
              width={128}
              height={128}
              className="rounded-full border-4 border-primary/30 animate-float animate-pulse-glow object-cover"
              priority
            />
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary/20 to-accent/20 animate-pulse"></div>
          </div>
        </div>
      </div>

      <div className={`transition-all duration-1000 delay-300 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
        <h1 className="text-5xl md:text-6xl font-bold text-balance mb-4 bg-gradient-to-r from-foreground via-primary to-accent bg-clip-text text-transparent">
          Pata Pushpo
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
          Explore Pata Pushpo’s digital space—a vibrant showcase of creativity and connections. Discover beautiful plants, connect with our community, and experience the essence of nature and innovation all in one place.
        </p>
      </div>
    </header>
  )
}
