"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Facebook, MessageCircle, Phone, Youtube } from "lucide-react"
import Image from "next/image"

const socialLinks = [
  {
    name: "Facebook",
    icon: Facebook,
    url: "https://www.facebook.com/profile.php?id=61578488607420",
    color: "from-blue-600 to-blue-800",
    image: "/facebook-social-media-platform-interface.jpg",
    description: "Connect on Facebook",
  },
  {
    name: "WhatsApp",
    icon: MessageCircle,
    url: "https://wa.me/8801913299655",
    color: "from-green-600 to-green-800",
    image: "/whatsapp-messaging-app-interface.jpg",
    description: "Chat on WhatsApp",
  },
  {
    name: "Call",
    icon: Phone,
    url: "tel:+8801736-693033",
    color: "from-purple-600 to-purple-800",
    image: "/phone-call-communication-interface.jpg",
    description: "Make a Call",
  },
  {
    name: "YouTube",
    icon: Youtube,
    url: "https://www.youtube.com/@PataPushpo",
    color: "from-red-600 to-red-800",
    image: "/youtube-video-platform-interface.jpg",
    description: "Watch on YouTube",
  },
]

export function SocialGallery() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 600)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section className="py-16">
      <div className={`transition-all duration-1000 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
        <h2 className="text-3xl font-bold text-center mb-12 text-balance">Connect With Us</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {socialLinks.map((link, index) => {
            const IconComponent = link.icon
            return (
              <Card
                key={link.name}
                className={`group relative overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm hover:bg-card transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-primary/20 cursor-pointer animate-fade-in-up`}
                style={{ animationDelay: `${index * 150}ms` }}
                onClick={() => window.open(link.url, "_blank", "noopener,noreferrer")}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault()
                    window.open(link.url, "_blank", "noopener,noreferrer")
                  }
                }}
                aria-label={`${link.description} - Opens in new tab`}
              >
                <div className="aspect-square relative">
                  <Image
                    src={link.image || "/placeholder.svg"}
                    alt={`${link.name} platform preview`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${link.color} opacity-0 group-hover:opacity-80 transition-opacity duration-500`}
                  />

                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                    <div className="text-center text-white">
                      <IconComponent className="w-12 h-12 mx-auto mb-2" />
                      <p className="font-semibold text-lg">{link.name}</p>
                      <p className="text-sm opacity-90">{link.description}</p>
                    </div>
                  </div>
                </div>

                <div className="p-4">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg bg-gradient-to-br ${link.color} text-white`}>
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">{link.name}</h3>
                      <p className="text-sm text-muted-foreground">{link.description}</p>
                    </div>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
