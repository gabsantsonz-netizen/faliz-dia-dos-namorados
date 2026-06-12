"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"

// Troque os IDs do YouTube pelos seus vídeos favoritos
const videos = [
  { id: "dQw4w9WgXcQ", title: "Nossa primeira viagem juntos" },
  { id: "kJQP7kiw5Fk", title: "O dia do nosso aniversário" },
  { id: "OPf0YbXqDm0", title: "Dançando a nossa música" },
]

export function Videos() {
  const [current, setCurrent] = useState(0)

  const go = (dir: number) => {
    setCurrent((prev) => (prev + dir + videos.length) % videos.length)
  }

  const video = videos[current]

  return (
    <section id="videos" className="relative z-10 px-6 py-24">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          eyebrow="Nossos Vídeos"
          title="Cenas do nosso filme favorito"
          description="Os clipes que contam, em movimento, tudo o que sentimos."
        />

        <div className="relative">
          <figure
            key={video.id}
            className="animate-fade-in-up overflow-hidden rounded-2xl border border-border bg-card shadow-lg shadow-black/30"
          >
            <div className="relative aspect-video w-full overflow-hidden">
              <iframe
                className="absolute inset-0 h-full w-full"
                src={`https://www.youtube.com/embed/${video.id}`}
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="lazy"
              />
            </div>
            <figcaption className="sr-only">{video.title}</figcaption>
          </figure>

          <div className="mt-8 flex items-center justify-center gap-6">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Vídeo anterior"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-card text-foreground transition-all hover:scale-110 hover:bg-primary hover:text-primary-foreground"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <div className="flex gap-2">
              {videos.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setCurrent(i)}
                  aria-label={`Ir para o vídeo ${i + 1}`}
                  className={`h-2.5 rounded-full transition-all ${
                    i === current ? "w-7 bg-primary" : "w-2.5 bg-muted-foreground/40"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Próximo vídeo"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-card text-foreground transition-all hover:scale-110 hover:bg-primary hover:text-primary-foreground"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
