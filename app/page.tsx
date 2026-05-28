import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { ServicesSection } from "@/components/services-section"
import { AboutSection } from "@/components/about-section"
import { BarbersSection } from "@/components/barbers-section"
import { GallerySection } from "@/components/gallery-section"
import { AppointmentSection } from "@/components/appointment-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <ServicesSection />
      <AboutSection />
      <BarbersSection />
      <GallerySection />
      <AppointmentSection />
      <TestimonialsSection />
      <Footer />
    </main>
  )
}
