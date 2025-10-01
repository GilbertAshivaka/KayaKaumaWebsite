import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Playfair_Display } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Kaya Kauma - A Sacred Sanctuary | Ecotourism in Kenya",
  description:
    "Journey into the heart of a living UNESCO World Heritage Site with the Mijikenda people. Experience sacred forest conservation and authentic cultural heritage.",
  generator: "v0.app",
  keywords: "Kaya Kauma, ecotourism, Kenya, UNESCO, Mijikenda, sacred forest, cultural heritage, conservation",
  openGraph: {
    title: "Kaya Kauma - A Sacred Sanctuary",
    description: "Journey into the heart of a living UNESCO World Heritage Site with the Mijikenda people.",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} ${playfair.variable}`}>
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
