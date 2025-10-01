"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Users, Leaf, Shield, X } from "lucide-react"
import { Button } from "@/components/ui/button"

interface Hotspot {
  id: string
  x: number
  y: number
  icon: React.ReactNode
  title: string
  content: string
}

export function ConservationSection() {
  const [activeHotspot, setActiveHotspot] = useState<string | null>(null)

  const hotspots: Hotspot[] = [
    {
      id: "guide",
      x: 25,
      y: 40,
      icon: <Users className="h-5 w-5" />,
      title: "Visit Only with a Guide",
      content:
        "All visitors must be accompanied by a trained community guide who understands the sacred protocols and can share the deep cultural significance of each area. This ensures respectful interaction with the forest and supports local livelihoods.",
    },
    {
      id: "ritual",
      x: 60,
      y: 30,
      icon: <Leaf className="h-5 w-5" />,
      title: "The Entry Ritual",
      content:
        "Before entering the sacred forest, visitors participate in the traditional branch-throwing ceremony. This ancient ritual asks permission from the forest spirits and demonstrates respect for the sacred space you are about to enter.",
    },
    {
      id: "rules",
      x: 75,
      y: 65,
      icon: <Shield className="h-5 w-5" />,
      title: "Sacred Protocols",
      content:
        "Visitors must remove shoes in certain areas, maintain silence in sacred groves, avoid photographing ritual sites, and follow all guidance from elders. These protocols have protected the forest for generations.",
    },
  ]

  return (
    <section id="conservation" className="py-20 bg-secondary/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-primary mb-6">Guardians of the Forest</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            For centuries, the Mijikenda elders have served as the forest's guardians, using traditional governance and
            sacred protocols as powerful conservation tools. Their wisdom faces modern pressures, making community
            support more vital than ever.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="relative overflow-hidden">
            <div className="relative aspect-[16/10]">
              <img
                src="/images/KayaKaumaForest.jpg"
                alt="Sacred Kaya Kauma forest with ancient trees and protected ecosystem"
                className="w-full h-full object-cover"
              />

              {/* Interactive Hotspots */}
              {hotspots.map((hotspot) => (
                <button
                  key={hotspot.id}
                  className="absolute w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-200 animate-pulse"
                  style={{ left: `${hotspot.x}%`, top: `${hotspot.y}%` }}
                  onClick={() => setActiveHotspot(hotspot.id)}
                >
                  {hotspot.icon}
                </button>
              ))}

              {/* Popup Modal */}
              {activeHotspot && (
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center p-4">
                  <Card className="max-w-md w-full">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <h3 className="font-playfair text-xl font-bold text-primary">
                          {hotspots.find((h) => h.id === activeHotspot)?.title}
                        </h3>
                        <Button variant="ghost" size="icon" onClick={() => setActiveHotspot(null)}>
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                      <p className="text-muted-foreground leading-relaxed">
                        {hotspots.find((h) => h.id === activeHotspot)?.content}
                      </p>
                    </CardContent>
                  </Card>
                </div>
              )}
            </div>
          </Card>

          <p className="text-center text-sm text-muted-foreground mt-4">
            Click the icons to learn about sacred protocols and conservation practices
          </p>
        </div>
      </div>
    </section>
  )
}
