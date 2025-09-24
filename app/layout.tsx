import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "Pata Pushpo - Personal Profile",
  description:
    "Explore Pata Pushpo’s digital space—a vibrant showcase of creativity and connections. Discover beautiful plants, connect with our community, and experience the essence of nature and innovation all in one place.",
  generator: "v0.app",
  keywords: ["Pata Pushpo", "profile", "social media", "contact"],
  authors: [{ name: "MH Jim" }],
  openGraph: {
    title: "Pata Pushpo - Personal Profile",
    description: "Explore Pata Pushpo’s digital space—a vibrant showcase of creativity and connections. Discover beautiful plants, connect with our community, and experience the essence of nature and innovation all in one place.",
    type: "profile",
  },
  verification: {
    google: "Dgbhejn6gvhMQJ4IFK97ztRXlDG8eG0MEXxrA_TCK4s"
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased`}>
        <Suspense fallback={<div>Loading...</div>}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
