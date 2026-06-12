"use client"

import { useCallback, useEffect, useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"

// Nossos momentos reais
const photos = [
  { src: "/foto-1.png", alt: "" },
  { src: "/foto-6.png", alt: "" },
  { src: "/foto-11.png", alt: "" },
  { src: "/foto-5.png", alt: "" },
  { src: "/foto-3.png", alt: "" },
  { src: "/foto-9.png", alt: "" },
  { src: "/foto-12.png", alt: "" },
  { src: "/foto-13.png", alt: "" },
  { src: "/foto-2.png", alt: "" },
  { src: "/foto-7.jpeg", alt: "" },
  { src: "/foto-8.jpeg", alt: "" },
  { src: "/foto-4.png", alt: "" },
]

export function Gallery() {
  const [current, setCurrent] = useState(0)

  const goTo = useCallback((index: number) => {
    setCurrent((index + photos.length) % photos.length)
  }, [])

  const next = useCallback(() => goTo(current + 1), [current, goTo])
  const prev = useCallback(() => goTo(current - 1), [current, goTo])

  // Autoplay suave
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % photos.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section id="historia" className="relative z-10 px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          eyebrow="Nossa História"
          title="Momentos que guardo no coração"
          description="Cada foto é um capítulo da nossa história — deslize para reviver a memória."
        />

        <div className="relative">
          {/* Slides */}
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border bg-card shadow-2xl sm:aspect-[16/10]">
            {photos.map((photo, i) => (
              <div
                key={i}
                className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                  i === current ? "opacity-100" : "opacity-0"
                }`}
                aria-hidden={i !== current}
              >
                <Image
                  src={photo.src || "/placeholder.svg"}
                  alt={photo.alt}
                  fill
                  priority={i === 0}
                  sizes="(max-width: 768px) 100vw, 896px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/20 via-transparent to-transparent" />
              </div>
            ))}

            {/* Setas */}
            <button
              type="button"
              onClick={prev}
              aria-label="Foto anterior"
              className="absolute left-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-border bg-background/60 text-foreground backdrop-blur-sm transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Próxima foto"
              className="absolute right-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-border bg-background/60 text-foreground backdrop-blur-sm transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>

          {/* Indicadores */}
          <div className="mt-6 flex items-center justify-center gap-3">
            {photos.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Ir para a foto ${i + 1}`}
                aria-current={i === current}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  i === current ? "w-8 bg-primary" : "w-2.5 bg-muted hover:bg-secondary"
                }`}
              />
            ))}
          </div>

          {/* Miniaturas */}
          <div className="mt-6 flex justify-center gap-3">
            {photos.map((photo, i) => (
              <button
                key={i}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Ver ${photo.alt}`}
                className={`relative size-14 shrink-0 overflow-hidden rounded-xl border-2 transition-all duration-300 sm:size-16 ${
                  i === current ? "border-primary opacity-100" : "border-transparent opacity-50 hover:opacity-90"
                }`}
              >
                <Image
                  src={photo.src || "/placeholder.svg"}
                  alt=""
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
