import { HeroSection } from "@/components/hero-section"
import { IntroductionSection } from "@/components/introduction-section"
import { ConservationSection } from "@/components/conservation-section"
import { TraditionalMedicineSection } from "@/components/traditional-medicine-section"
import { MediaGallery } from "@/components/media-gallery"
import { VisitSection } from "@/components/visit-section"
import { Footer } from "@/components/footer"
import { Navigation } from "@/components/navigation"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <IntroductionSection />
      <ConservationSection />
      <TraditionalMedicineSection />
      <MediaGallery />
      <VisitSection />
      <Footer />
    </main>
  )
}
