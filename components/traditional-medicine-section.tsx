"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Leaf, FlaskConical, Heart, Shield, Droplets, Scissors } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"

export function TraditionalMedicineSection() {
  const [selectedMedicine, setSelectedMedicine] = useState<any>(null)

  const medicines = [
    {
      name: "Muzigande",
      scientificName: "Desert Rose",
      partUsed: "Leaves",
      icon: <Leaf className="h-6 w-6" />,
      preparation: "Roots are crushed",
      administration: "Administered orally and applied to the wounded place.",
      ailments: ["Snake bites"],
      image: "/medicineSectionImages/Mzigande.jpg",
      category: "Emergency Medicine"
    },
    {
      name: "Mushinda Alume",
      scientificName: "N/A",
      partUsed: "Roots and leaves",
      icon: <Droplets className="h-6 w-6" />,
      preparation: "Boiled",
      administration: "Small amounts of juice taken orally",
      ailments: ["Stomachache", "Cramps", "Digestive issues"],
      image: "/medicineSectionImages/Mshindalume.jpg",
      category: "Digestive Health"
    },
    {
      name: "Munyala",
      scientificName: "N/A",
      partUsed: "Leaves & Barks",
      icon: <Heart className="h-6 w-6" />,
      preparation: "Boiled",
      administration: "Small amounts of juice are taken orally. Crushed leaves applied externally for wounds and skin infections",
      ailments: ["UTIs", "General reproductive health", "Intestinal worms", "Indigestion"],
      image: "/medicineSectionImages/Munyala.jpg",
      category: "Reproductive Health"
    },
    {
      name: "Mwidzutsaka",
      scientificName: "N/A",
      partUsed: "Roots",
      icon: <Scissors className="h-6 w-6" />,
      preparation: "Dried roots are boiled with water",
      administration: "Small amounts of juice is taken orally",
      ailments: ["Stomach problems", "Intestinal worms"],
      image: "/medicineSectionImages/Mudzitsaka.jpg",
      category: "Digestive Health"
    },
    {
      name: "Mjafari",
      scientificName: "N/A",
      partUsed: "Roots",
      icon: <Heart className="h-6 w-6" />,
      preparation: "Roots are boiled to make decoction",
      administration: "Decoction taken in small doses",
      ailments: ["Sore throat"],
      image: "/medicineSectionImages/Mjafari.jpg",
      category: "Respiratory Health"
    },
    {
      name: "Mfule",
      scientificName: "N/A",
      partUsed: "Barks",
      icon: <Droplets className="h-6 w-6" />,
      preparation: "Bark is boiled",
      administration: "Small amounts are taken orally",
      ailments: ["Breathing problems"],
      image: "/medicineSectionImages/Mfule.jpg",
      category: "Respiratory Health"
    },
    {
      name: "Mfidza",
      scientificName: "N/A",
      partUsed: "Leaves & Roots",
      icon: <Shield className="h-6 w-6" />,
      preparation: "Prepared through traditional methods",
      administration: "Applied externally and taken orally as needed",
      ailments: ["General healing", "Traditional medicine preparations"],
      image: "/medicineSectionImages/Mfidza.jpg",
      category: "General Medicine"
    },
    {
      name: "Mtsaje",
      scientificName: "N/A",
      partUsed: "Various plant parts",
      icon: <FlaskConical className="h-6 w-6" />,
      preparation: "Traditional preparation methods",
      administration: "Prepared according to traditional protocols",
      ailments: ["Traditional healing applications"],
      image: "/medicineSectionImages/Mtsaje.jpg",
      category: "General Medicine"
    },
  ]

  const categories = ["All", "Emergency Medicine", "Digestive Health", "Reproductive Health", "Respiratory Health", "General Medicine"]
  const [activeCategory, setActiveCategory] = useState("All")

  const filteredMedicines = activeCategory === "All" 
    ? medicines 
    : medicines.filter(med => med.category === activeCategory)

  return (
    <section id="medicine" className="py-16 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Indigenous Medicine - A Living Pharmacy
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
            Deep within Kaya Kauma lies nature's pharmacy, where every leaf, bark, and root holds the wisdom of centuries. 
            The traditional healers of the Mijikenda community have preserved this ancient knowledge, 
            creating remedies that continue to heal and protect their people today.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {categories.map((category) => (
            <Button
              key={category}
              variant={activeCategory === category ? "default" : "outline"}
              onClick={() => setActiveCategory(category)}
              className="text-sm"
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Medicine Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredMedicines.map((medicine, index) => (
            <Card 
              key={index} 
              className="border-border/50 hover:border-primary/20 transition-all duration-300 hover:shadow-lg cursor-pointer"
              onClick={() => setSelectedMedicine(medicine)}
            >
              <div className="aspect-[4/3] relative overflow-hidden rounded-t-lg">
                <img
                  src={medicine.image || "/placeholder.svg"}
                  alt={`${medicine.name} - Traditional medicinal plant`}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
                <div className="absolute top-3 left-3 bg-primary/90 text-primary-foreground p-2 rounded-full">
                  {medicine.icon}
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <h3 className="text-white font-semibold text-lg">{medicine.name}</h3>
                  <p className="text-white/80 text-sm">{medicine.scientificName}</p>
                </div>
              </div>
              <CardContent className="p-4">
                <div className="mb-3">
                  <span className="inline-block bg-primary/10 text-primary px-2 py-1 rounded-full text-xs font-medium">
                    {medicine.category}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mb-2">
                  <strong>Part Used:</strong> {medicine.partUsed}
                </p>
                <p className="text-sm text-muted-foreground mb-2">
                  <strong>Treats:</strong> {medicine.ailments.join(", ")}
                </p>
                <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80 p-0">
                  Learn more →
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Traditional Healers Section */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <Card className="overflow-hidden">
            <div className="aspect-[16/10] relative">
              <img
                src="/medicineSectionImages/KaumaLady.jpg"
                alt="Traditional Mijikenda healer preparing medicines"
                className="w-full h-full object-cover"
              />
            </div>
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold mb-3">The Wisdom Keepers</h3>
              <p className="text-muted-foreground">
                Traditional healers, known as waganga, are the living repositories of medicinal knowledge. 
                They understand not just which plants heal, but when to harvest them, how to prepare them, 
                and the spiritual protocols that make their medicine effective.
              </p>
            </CardContent>
          </Card>

          <Card className="overflow-hidden">
            <div className="aspect-[16/10] relative">
              <img
                src="/medicineSectionImages/KayaWomen.jpg"
                alt="Kaya women sharing traditional medicine knowledge"
                className="w-full h-full object-cover"
              />
            </div>
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold mb-3">Women's Medicine</h3>
              <p className="text-muted-foreground">
                Women play a crucial role in traditional medicine, especially in maternal health, 
                child care, and household remedies. Their knowledge is passed down through generations 
                of mothers, daughters, and midwives.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Sacred Knowledge Section */}
        <div className="bg-muted/30 rounded-lg p-8 text-center">
          <div className="flex justify-center mb-4">
            <div className="bg-primary/10 p-3 rounded-full">
              <Leaf className="h-8 w-8 text-primary" />
            </div>
          </div>
          <h3 className="text-xl font-semibold text-foreground mb-3">Sacred Medicine, Sacred Responsibility</h3>
          <p className="text-muted-foreground max-w-2xl mx-auto text-pretty mb-4">
            Traditional medicine in Kaya Kauma is more than healthcare—it's a sacred practice connecting 
            the physical, spiritual, and ecological worlds. Each remedy carries the wisdom of ancestors 
            and the responsibility to preserve this knowledge for future generations.
          </p>
          <Button variant="outline" className="mt-4">
            Learn About Traditional Healing Practices
          </Button>
        </div>

        {/* Medicine Detail Modal */}
        {selectedMedicine && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
            <Card className="max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="aspect-[16/10] relative">
                <img
                  src={selectedMedicine.image || "/placeholder.svg"}
                  alt={selectedMedicine.name}
                  className="w-full h-full object-cover"
                />
                <Button
                  variant="outline"
                  size="icon"
                  className="absolute top-3 right-3 bg-white/90 hover:bg-white"
                  onClick={() => setSelectedMedicine(null)}
                >
                  ✕
                </Button>
              </div>
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-primary mb-1">{selectedMedicine.name}</h3>
                    <p className="text-muted-foreground italic">{selectedMedicine.scientificName}</p>
                    <span className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium mt-2">
                      {selectedMedicine.category}
                    </span>
                  </div>
                  <div className="text-primary">{selectedMedicine.icon}</div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-2">Plant Parts Used</h4>
                    <p className="text-muted-foreground mb-4">{selectedMedicine.partUsed}</p>
                    
                    <h4 className="font-semibold mb-2">Preparation Method</h4>
                    <p className="text-muted-foreground mb-4">{selectedMedicine.preparation}</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold mb-2">Traditional Uses</h4>
                    <ul className="text-muted-foreground mb-4 list-disc list-inside">
                      {selectedMedicine.ailments.map((ailment: string, idx: number) => (
                        <li key={idx}>{ailment}</li>
                      ))}
                    </ul>
                    
                    <h4 className="font-semibold mb-2">Administration</h4>
                    <p className="text-muted-foreground">{selectedMedicine.administration}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </section>
  )
}
