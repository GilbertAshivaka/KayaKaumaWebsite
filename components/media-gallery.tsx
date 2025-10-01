"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Play, Volume2, X } from "lucide-react"

interface MediaItem {
  id: string
  type: "image" | "video" | "audio"
  src: string
  alt: string
  title: string
  category: "biodiversity" | "culture" | "landscape" | "conservation"
}

export function MediaGallery() {
  const [selectedItem, setSelectedItem] = useState<MediaItem | null>(null)
  const [filter, setFilter] = useState<string>("all")

  const mediaItems: MediaItem[] = [
    {
      id: "1",
      type: "image",
      src: "/images/VigangoAncestors.jpg",
      alt: "The sacred carved ancestors (Vigango) of the Kauma Clan stand guard inside Kaya Kauma, representing the spiritual guardians of the forest",
      title: "Sacred Guardians - Vigango",
      category: "culture",
    },
    {
      id: "2",
      type: "image",
      src: "/images/ancient-craftsmanship.jpg",
      alt: "Traditional Mijikenda handicrafts including woven baskets, beaded jewelry, and ceremonial items displayed on a woven mat",
      title: "Living Heritage",
      category: "culture",
    },
    {
      id: "3",
      type: "image",
      src: "/images/TraditionalArtefacts.jpg",
      alt: "Collection of traditional Mijikenda artefacts showcasing the rich cultural heritage and craftsmanship of the Kauma community",
      title: "Traditional Artefacts",
      category: "culture",
    },
    {
      id: "4",
      type: "image",
      src: "/images/TraditionalArtefacts1.jpg",
      alt: "Display of traditional Mijikenda tools, ceremonial objects, and cultural items preserving ancestral knowledge",
      title: "Cultural Treasures",
      category: "culture",
    },
    {
      id: "5",
      type: "image",
      src: "/images/TraditionalArtefacts2.jpg",
      alt: "Assortment of traditional Mijikenda cultural items and ceremonial objects demonstrating the community's artistic heritage",
      title: "Ancestral Crafts",
      category: "culture",
    },
    {
      id: "6",
      type: "image",
      src: "/images/elder-praying-baobab.jpg",
      alt: "Elder in traditional dress performing sacred rituals at the base of an ancient baobab tree within Kaya Kauma",
      title: "Sacred Rituals",
      category: "culture",
    },
    {
      id: "7",
      type: "image",
      src: "/images/MzeeInFronOfMbuyu.jpg",
      alt: "Respected elder (Mzee) standing in front of the sacred baobab tree (Mbuyu), representing the connection between ancestral wisdom and nature",
      title: "Elder's Wisdom",
      category: "culture",
    },
    {
      id: "8",
      type: "image",
      src: "/images/KaumaElder.jpg",
      alt: "Kauma community elder in traditional attire, embodying the living repository of cultural knowledge and forest guardianship",
      title: "Community Elder",
      category: "culture",
    },
    {
      id: "9",
      type: "image",
      src: "/images/elder-rare-fruit.jpg",
      alt: "Smiling elder from the Kauma community in traditional dress holding up a rare indigenous fruit from the sacred forest, demonstrating traditional ecological knowledge",
      title: "Forest Wisdom",
      category: "biodiversity",
    },
    {
      id: "10",
      type: "image",
      src: "/images/ForestEntryRitual.jpg",
      alt: "Traditional forest entry ritual being performed, where visitors must participate in ceremonial protocols before entering the sacred space",
      title: "Entry Ceremony",
      category: "culture",
    },
    {
      id: "11",
      type: "image",
      src: "/images/ForestEntryRitual1.jpg",
      alt: "Community members and visitors participating in the traditional branch-throwing ceremony at the forest entrance",
      title: "Sacred Protocols",
      category: "culture",
    },
    {
      id: "12",
      type: "image",
      src: "/images/forest-paths.jpg",
      alt: "Winding red earth path through the dense, lush vegetation of Kaya Kauma sacred forest, dappled with sunlight filtering through the canopy",
      title: "Sacred Pathways",
      category: "landscape",
    },
    {
      id: "13",
      type: "image",
      src: "/images/forest-path-homestead.jpg",
      alt: "Winding red earth path through dense forest vegetation leading to traditional homestead, with community members in colorful traditional clothing visible in the distance",
      title: "Path to Heritage",
      category: "landscape",
    },
    {
      id: "14",
      type: "image",
      src: "/images/KayaForest.jpg",
      alt: "Dense canopy and lush vegetation of the sacred Kaya forest, showcasing the biodiversity and natural beauty of this protected ecosystem",
      title: "Sacred Forest",
      category: "landscape",
    },
    {
      id: "15",
      type: "image",
      src: "/images/KayaKaumaForest.jpg",
      alt: "Panoramic view of the sacred Kaya Kauma forest showing the dense canopy and diverse vegetation that has been protected for centuries",
      title: "Forest Canopy",
      category: "landscape",
    },
    {
      id: "16",
      type: "image",
      src: "/images/KaumaForestEntry.jpg",
      alt: "Entrance to the Kauma forest with traditional markers and community members, representing the threshold between ordinary and sacred space",
      title: "Forest Gateway",
      category: "landscape",
    },
    {
      id: "17",
      type: "image",
      src: "/images/restricted-entrance.jpg",
      alt: "Entrance to the sacred restricted area of Kaya Kauma, marked by traditional red wooden fence and clay water pot, demonstrating sacred boundaries and access protocols",
      title: "Sacred Boundaries",
      category: "culture",
    },
    {
      id: "18",
      type: "image",
      src: "/images/sacred-homestead.jpg",
      alt: "Traditional Mijikenda homestead within the sacred forest area, featuring a thatched-roof hut surrounded by indigenous trees and red earth clearing",
      title: "Sacred Homestead",
      category: "culture",
    },
    {
      id: "19",
      type: "image",
      src: "/images/traditional-dwelling.jpg",
      alt: "Traditional thatched-roof hut with woven walls nestled within the sacred forest, demonstrating traditional Mijikenda architecture in harmony with nature",
      title: "Forest Dwelling",
      category: "culture",
    },
    {
      id: "20",
      type: "image",
      src: "/images/TraditionalHouse.jpg",
      alt: "Traditional Mijikenda house with thatched roof and natural materials, showcasing sustainable building practices within the forest environment",
      title: "Traditional Architecture",
      category: "culture",
    },
    {
      id: "21",
      type: "image",
      src: "/images/KayaKaumaHouse.jpg",
      alt: "Traditional house within Kaya Kauma showing the integration of human habitation with the sacred forest environment",
      title: "Forest Home",
      category: "culture",
    },
    {
      id: "22",
      type: "image",
      src: "/images/community-gathering.jpg",
      alt: "Two women in traditional Mijikenda dress conversing in a forest clearing surrounded by fallen logs and dense vegetation, showcasing living cultural practices",
      title: "Forest Conversations",
      category: "culture",
    },
    {
      id: "23",
      type: "image",
      src: "/images/KayaWomen.jpg",
      alt: "Women from the Kaya Kauma community in traditional dress, representing the important role of women in preserving cultural traditions",
      title: "Community Women",
      category: "culture",
    },
    {
      id: "24",
      type: "image",
      src: "/images/VisitorsAndElders.jpg",
      alt: "Visitors and community elders gathered together, demonstrating the educational and cultural exchange that occurs through respectful ecotourism",
      title: "Cultural Exchange",
      category: "culture",
    },
    {
      id: "25",
      type: "image",
      src: "/images/WomanCarryingTraditionalVegetables.jpg",
      alt: "Woman carrying traditional vegetables in a woven basket, showcasing the connection between forest resources and traditional food systems",
      title: "Forest Harvest",
      category: "biodiversity",
    },
    {
      id: "26",
      type: "image",
      src: "/images/TraditionalDance.jpg",
      alt: "Traditional Mijikenda dance performance showcasing the vibrant cultural expressions and ceremonial practices of the Kauma community",
      title: "Cultural Dance",
      category: "culture",
    },
    {
      id: "27",
      type: "image",
      src: "/images/TraditionalDance2.jpg",
      alt: "Community members performing traditional dances in colorful attire, preserving and celebrating ancestral cultural expressions",
      title: "Dance Traditions",
      category: "culture",
    },
    {
      id: "28",
      type: "image",
      src: "/images/TraditionalDrummers.jpg",
      alt: "Traditional drummers providing rhythmic accompaniment for cultural ceremonies and celebrations within the Kauma community",
      title: "Sacred Rhythms",
      category: "culture",
    },
    {
      id: "29",
      type: "image",
      src: "/images/HornsForNews.jpg",
      alt: "Traditional horn instruments used for communication and announcements within the community, demonstrating ancient communication systems",
      title: "Traditional Communication",
      category: "culture",
    },
    {
      id: "30",
      type: "image",
      src: "/images/traditional-cuisine-bowls.jpg",
      alt: "Traditional Mijikenda cuisine featuring multiple dishes served in handcrafted wooden bowls, showcasing the diversity of Kauma culinary heritage",
      title: "Traditional Cuisine",
      category: "culture",
    },
    {
      id: "31",
      type: "image",
      src: "/images/traditional-food-plates.jpg",
      alt: "Traditional food served on plates showcasing the variety and nutritional richness of indigenous Mijikenda cuisine",
      title: "Indigenous Foods",
      category: "culture",
    },
    {
      id: "32",
      type: "image",
      src: "/images/TradServedFood.jpg",
      alt: "Traditional food service presentation demonstrating the hospitality and culinary traditions of the Kauma community",
      title: "Community Feast",
      category: "culture",
    },
    {
      id: "33",
      type: "image",
      src: "/images/VisitorsEating.jpg",
      alt: "Visitors enjoying traditional Mijikenda cuisine, experiencing authentic flavors and participating in cultural food traditions",
      title: "Culinary Experience",
      category: "culture",
    },
    {
      id: "34",
      type: "image",
      src: "/images/FishPreparation.jpg",
      alt: "Traditional fish preparation methods showcasing the culinary skills and food processing techniques of the Kauma community",
      title: "Fish Preparation",
      category: "culture",
    },
    {
      id: "35",
      type: "image",
      src: "/images/SpicesPreparation.jpg",
      alt: "Preparation of traditional spices and herbs demonstrating the knowledge of local ingredients and traditional food seasoning",
      title: "Spice Preparation",
      category: "culture",
    },
    {
      id: "36",
      type: "image",
      src: "/images/SpicesPreparation1.jpg",
      alt: "Traditional spice grinding and preparation techniques showing the preservation of culinary knowledge and flavoring methods",
      title: "Traditional Seasonings",
      category: "culture",
    },
    {
      id: "37",
      type: "image",
      src: "/images/TraditionalSpices.jpg",
      alt: "Collection of traditional spices and herbs used in Mijikenda cuisine, representing the rich biodiversity and culinary heritage",
      title: "Forest Spices",
      category: "biodiversity",
    },
    {
      id: "38",
      type: "image",
      src: "/images/TraditionalVeges.jpg",
      alt: "Traditional vegetables grown and harvested by the Kauma community, showcasing indigenous agricultural practices and food security",
      title: "Traditional Vegetables",
      category: "biodiversity",
    },
    {
      id: "39",
      type: "image",
      src: "/images/TraditionalVegesPreparation.jpg",
      alt: "Preparation of traditional vegetables demonstrating indigenous cooking methods and nutritional practices of the community",
      title: "Vegetable Preparation",
      category: "culture",
    },
    {
      id: "40",
      type: "image",
      src: "/images/TraditionalLiquor.jpg",
      alt: "Traditional fermented beverages prepared using indigenous methods, representing cultural practices and ceremonial drinks",
      title: "Traditional Beverages",
      category: "culture",
    },
    {
      id: "41",
      type: "image",
      src: "/images/ShootPutGame.jpg",
      alt: "Traditional games and recreational activities practiced by the Kauma community, preserving cultural entertainment and social bonding",
      title: "Traditional Games",
      category: "culture",
    },
    {
      id: "42",
      type: "image",
      src: "/images/reforestation-site.jpg",
      alt: "Forest restoration area with young tree seedlings planted in organized rows, demonstrating community-led conservation efforts",
      title: "Growing the Future",
      category: "conservation",
    },
    {
      id: "43",
      type: "image",
      src: "/images/SeedlingConservation.jpg",
      alt: "Tree seedling conservation efforts showing community commitment to forest restoration and sustainable environmental practices",
      title: "Seedling Conservation",
      category: "conservation",
    },
    {
      id: "44",
      type: "image",
      src: "/images/baobab-elder-hero.jpg",
      alt: "Elder standing beside a massive ancient baobab tree, symbolizing the connection between ancestral wisdom and natural heritage",
      title: "Ancient Giants",
      category: "biodiversity",
    },
    {
      id: "45",
      type: "video",
      src: "/images/WisdomFromOurElders (1).mp4",
      alt: "Video testimonial featuring wisdom and traditional knowledge shared by community elders about the sacred forest",
      title: "Elders' Wisdom",
      category: "culture",
    },
    {
      id: "46",
      type: "video",
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Traditional%20Songs%20and%20Dance-ieSCsOIL9SPKPin8Ln0SWVeHq6GB3W.mp4",
      alt: "Traditional Mijikenda songs and dance performed by the Kauma community, showcasing living musical and cultural traditions",
      title: "Traditional Songs & Dance",
      category: "culture",
    },
  ]

  const filteredItems = filter === "all" ? mediaItems : mediaItems.filter((item) => item.category === filter)

  const categories = [
    { id: "all", label: "All" },
    { id: "biodiversity", label: "Biodiversity" },
    { id: "culture", label: "Culture" },
    { id: "landscape", label: "Landscape" },
    { id: "conservation", label: "Conservation" },
  ]

  return (
    <section id="gallery" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-primary mb-6">Experience the Sanctuary</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Immerse yourself in the sights and sounds of Kaya Kauma through our collection of images, videos, and audio
            recordings that capture the essence of this sacred place.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={filter === category.id ? "default" : "outline"}
              onClick={() => setFilter(category.id)}
            >
              {category.label}
            </Button>
          ))}
        </div>

        {/* Masonry Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
          {filteredItems.map((item) => (
            <Card
              key={item.id}
              className="break-inside-avoid cursor-pointer hover:shadow-lg transition-shadow duration-300 overflow-hidden"
              onClick={() => setSelectedItem(item)}
            >
              <div className="relative">
                <img
                  src={
                    item.type === "video" && item.id === "46"
                      ? "/images/KaumaElder.jpg"
                      : item.type === "video" && item.id === "46"
                      ? "/images/traditional-songs-thumbnail.jpg"
                      : item.src || "/placeholder.svg"
                  }
                  alt={item.alt}
                  className="w-full h-auto object-cover"
                />

                {/* Overlay for video/audio items */}
                {(item.type === "video" || item.type === "audio") && (
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                    {item.type === "video" ? (
                      <Play className="h-12 w-12 text-white" />
                    ) : (
                      <Volume2 className="h-12 w-12 text-white" />
                    )}
                  </div>
                )}

                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <h3 className="text-white font-semibold">{item.title}</h3>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Modal */}
        {selectedItem && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
            <div className="relative max-w-4xl w-full">
              <Button
                variant="outline"
                size="icon"
                className="absolute -top-12 right-0 bg-white"
                onClick={() => setSelectedItem(null)}
              >
                <X className="h-4 w-4" />
              </Button>

              <Card className="overflow-hidden">
                {selectedItem.type === "image" && (
                  <img
                    src={selectedItem.src || "/placeholder.svg"}
                    alt={selectedItem.alt}
                    className="w-full h-auto max-h-[80vh] object-contain"
                  />
                )}

                {selectedItem.type === "video" && (
                  <video controls autoPlay className="w-full h-auto max-h-[80vh]">
                    <source src={selectedItem.src} type="video/mp4" />
                  </video>
                )}

                {selectedItem.type === "audio" && (
                  <div className="p-8 text-center">
                    <img
                      src={selectedItem.src || "/placeholder.svg"}
                      alt={selectedItem.alt}
                      className="w-full h-64 object-cover mb-4 rounded"
                    />
                    <audio controls className="w-full">
                      <source src={selectedItem.src} type="audio/mpeg" />
                    </audio>
                  </div>
                )}

                <div className="p-4 bg-card">
                  <h3 className="font-playfair text-xl font-bold text-primary">{selectedItem.title}</h3>
                </div>
              </Card>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
