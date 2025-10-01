"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function IntroductionSection() {
  const [currentImage, setCurrentImage] = useState(0)

  const images = [
    {
      src: "/images/KaumaElder.jpg",
      alt: "Kauma community elder sharing traditional knowledge and wisdom",
    },
    {
      src: "/images/KayaKaumaForest.jpg",
      alt: "The sacred forest canopy of Kaya Kauma",
    },
    {
      src: "/images/ancient-craftsmanship.jpg",
      alt: "Traditional Mijikenda craftsmanship and cultural heritage",
    },
    {
      src: "/images/forest-paths.jpg",
      alt: "Sacred forest pathway through Kaya Kauma",
    },
  ]

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % images.length)
  }

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + images.length) % images.length)
  }

  return (
    <section id="introduction" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-primary">A Living Heritage</h2>

            <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">
              <p>
                Kaya Kauma stands as more than a forest—it is a sacred sanctuary where the Mijikenda people have
                preserved their ancestral traditions for centuries. This UNESCO World Heritage Site represents a living
                museum of tradition, where ancient wisdom meets modern conservation efforts.
              </p>

              <p>
                Here, the forest itself serves as a guardian of cultural memory, protecting not only rare biodiversity
                but also the spiritual practices, traditional governance, and ecological knowledge that have sustained
                the Mijikenda community through generations. Every tree, every path, every ritual space tells a story of
                resilience and reverence.
              </p>

              <p>
                As a model for community-led ecotourism, Kaya Kauma demonstrates how traditional stewardship can create
                sustainable pathways for cultural preservation while welcoming respectful visitors to witness this
                extraordinary heritage firsthand.
              </p>
            </div>
          </div>

          <div className="relative">
            <Card className="overflow-hidden">
              <div className="relative aspect-[4/3]">
                <img
                  src={images[currentImage].src || "/placeholder.svg"}
                  alt={images[currentImage].alt}
                  className="w-full h-full object-cover transition-opacity duration-500"
                />

                <Button
                  variant="outline"
                  size="icon"
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white"
                  onClick={prevImage}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>

                <Button
                  variant="outline"
                  size="icon"
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white"
                  onClick={nextImage}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </Card>

            <div className="flex justify-center mt-4 space-x-2">
              {images.map((_, index) => (
                <button
                  key={index}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentImage ? "bg-primary" : "bg-muted"
                  }`}
                  onClick={() => setCurrentImage(index)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
