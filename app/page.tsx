import { FloatingHearts } from "@/components/floating-hearts"
import { Hero } from "@/components/hero"
import { Gallery } from "@/components/gallery"
import { MusicCarousel } from "@/components/music-carousel"
import { MessageSection } from "@/components/message-section"
import { LoveLanguages } from "@/components/love-languages"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <FloatingHearts />
      <Hero />
      <Gallery />
      <MusicCarousel />
      <MessageSection />
      <LoveLanguages />
      <Footer />
    </main>
  )
}
