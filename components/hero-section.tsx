"use client"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Volume2, VolumeX, Play, Pause } from "lucide-react"

export function HeroSection() {
  const [soundEnabled, setSoundEnabled] = useState(false)
  const [greetingPlaying, setGreetingPlaying] = useState(false)
  const greetingAudioRef = useRef<HTMLAudioElement>(null)

  const handleGreetingToggle = () => {
    if (greetingAudioRef.current) {
      if (greetingPlaying) {
        greetingAudioRef.current.pause()
        greetingAudioRef.current.currentTime = 0
      } else {
        greetingAudioRef.current.play()
      }
      setGreetingPlaying(!greetingPlaying)
    }
  }

  const handleGreetingEnded = () => {
    setGreetingPlaying(false)
  }

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Hero Image Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/baobab-elder-hero.jpg"
          alt="Elder at the ancient baobab tree in Kaya Kauma sacred forest"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        <h1 className="font-playfair text-5xl md:text-7xl font-bold mb-6 text-shadow">
          Kaya Kauma: A Sacred Sanctuary
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-shadow leading-relaxed">
          Journey into the heart of a living UNESCO World Heritage Site with the Mijikenda people.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
          <Button size="lg" asChild className="bg-primary hover:bg-primary/90">
            <a href="#visit">Plan Your Visit</a>
          </Button>

          <Button
            variant="outline"
            size="lg"
            onClick={handleGreetingToggle}
            className="bg-white/10 border-white/30 text-white hover:bg-white/20"
          >
            {greetingPlaying ? <Pause className="mr-2 h-4 w-4" /> : <Play className="mr-2 h-4 w-4" />}
            Kaya Greeting
          </Button>

          <Button
            variant="outline"
            size="lg"
            onClick={() => setSoundEnabled(!soundEnabled)}
            className="bg-white/10 border-white/30 text-white hover:bg-white/20"
          >
            {soundEnabled ? <VolumeX className="mr-2 h-4 w-4" /> : <Volume2 className="mr-2 h-4 w-4" />}
            {soundEnabled ? "Mute Sounds" : "Forest Sounds"}
          </Button>
        </div>

        <audio ref={greetingAudioRef} onEnded={handleGreetingEnded} preload="metadata">
          <source src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Kaya%20Greeting-tQKMlpDvJ46ICMv51aC9lTTnEzkW9Z.mp3" type="audio/mpeg" />
        </audio>

        {soundEnabled && (
          <audio autoPlay loop>
            <source src="/forest-ambient-sounds-birds-chirping-wind.jpg" type="audio/mpeg" />
          </audio>
        )}
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  )
}
