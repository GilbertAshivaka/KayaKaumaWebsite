"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { MapPin, Phone, Mail, Users, Shield, Heart, Leaf } from "lucide-react"

export function VisitSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    groupSize: "",
    preferredDate: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const protocols = [
    {
      icon: <Shield className="h-6 w-6" />,
      title: "Remove Shoes",
      description: "In sacred areas, visitors must remove shoes to show respect for the holy ground.",
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Follow Your Guide",
      description: "Stay with your community guide at all times and follow their instructions carefully.",
    },
    {
      icon: <Leaf className="h-6 w-6" />,
      title: "Respect Sacred Sites",
      description: "No photography of ritual sites, maintain silence in sacred groves.",
    },
    {
      icon: <Heart className="h-6 w-6" />,
      title: "Honor Traditions",
      description: "Participate respectfully in entry rituals and cultural ceremonies.",
    },
  ]

  return (
    <section id="visit" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-primary mb-6">
            Your Responsible Journey Begins Here
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Plan your visit to Kaya Kauma with respect for its sacred nature and support for the community that has
            protected it for generations.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Visitor Information */}
          <div className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle className="font-playfair text-2xl text-primary">Essential Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h4 className="font-semibold text-lg">How to Book</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    All visits must be arranged through the Kaya Kauma Conservation Committee. Contact us for guide
                    availability and to ensure your visit aligns with community schedules and sacred calendar.
                  </p>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-lg">Location & Access</h4>
                  <div className="flex items-start space-x-3">
                    <MapPin className="h-5 w-5 text-primary mt-1" />
                    <div>
                      <p className="text-muted-foreground leading-relaxed">
                        Near Jaribuni village, Kilifi County, Kenya. A sturdy vehicle is recommended for the final
                        approach. GPS coordinates and detailed directions provided upon booking confirmation.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-lg">Your Visit Supports</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    All visitor fees directly fund forest conservation efforts, community development projects,
                    educational programs, and support for the elders who serve as guardians of this sacred space.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <Card>
              <CardHeader>
                <CardTitle className="font-playfair text-2xl text-primary">Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-primary" />
                  <span>+254 700 123 456</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-primary" />
                  <span>visit@kayakauma.org</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="h-5 w-5 text-primary" />
                  <span>Jaribuni Village, Kilifi County, Kenya</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Booking Form */}
          <Card>
            <CardHeader>
              <CardTitle className="font-playfair text-2xl text-primary">Inquire About a Visit</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2">
                      Full Name *
                    </label>
                    <Input id="name" name="name" value={formData.name} onChange={handleInputChange} required />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2">
                      Email Address *
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium mb-2">
                      Phone Number
                    </label>
                    <Input id="phone" name="phone" value={formData.phone} onChange={handleInputChange} />
                  </div>
                  <div>
                    <label htmlFor="groupSize" className="block text-sm font-medium mb-2">
                      Group Size
                    </label>
                    <Input
                      id="groupSize"
                      name="groupSize"
                      value={formData.groupSize}
                      onChange={handleInputChange}
                      placeholder="e.g., 4 adults"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="preferredDate" className="block text-sm font-medium mb-2">
                    Preferred Visit Date
                  </label>
                  <Input
                    id="preferredDate"
                    name="preferredDate"
                    type="date"
                    value={formData.preferredDate}
                    onChange={handleInputChange}
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell us about your interests, any special requirements, or questions you have..."
                    rows={4}
                  />
                </div>

                <Button type="submit" size="lg" className="w-full">
                  Send Inquiry
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Visitor Protocols */}
        <div>
          <h3 className="font-playfair text-3xl font-bold text-primary text-center mb-8">Sacred Protocols</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {protocols.map((protocol, index) => (
              <Card key={index} className="text-center">
                <CardContent className="p-6">
                  <div className="flex justify-center mb-4 text-primary">{protocol.icon}</div>
                  <h4 className="font-semibold mb-2">{protocol.title}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">{protocol.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
