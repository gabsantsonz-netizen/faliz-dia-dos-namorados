"use client"

import { useState } from "react"
import Image from "next/image"
import { SectionHeading } from "@/components/section-heading"
import { ChevronLeft, ChevronRight } from "lucide-react"

const songs = [
  {
    title: "Ararinha",
    cover: "/foto-6.png",
    audio: "/musicas mp3/Carlinhos Brown - Ararinha (letra) [EJpcrZaX10Y].mp3",
  },
  {
    title: "Venere vai Venus",
    cover: "/foto-11.png",
    audio: "/musicas mp3/Anjos - Venere Vai Venus (Letra) [eO3DePZYA70].mp3",
  },
  {
    title: "Aliança",
    cover: "/foto-12.png",
    audio: "/musicas mp3/Aliança - Tribalistas ( lyrics_ letra ) @eodudzinska [QtKQfNIl69o].mp3",
  },
  {
    title: "This I Love",
    cover: "/foto-9.png",
    audio: "/musicas mp3/Guns N' Roses - This I Love (Legendado_ Tradução) [vhvP905I-aQ].mp3",
  },
  {
    title: "Kamaitachi",
    cover: "/foto-3.png",
    audio: "/musicas mp3/K a m a i t a c h i - Lana [z-weWuwFmKM] (1).mp3",
  },
]

export function MusicCarousel() {
  const [current, setCurrent] = useState(0)

  const go = (dir: number) => {
    setCurrent((prev) => (prev + dir + songs.length) % songs.length)
  }

  const song = songs[current]

  return (
    <section id="musicas" className="relative z-10 px-6 py-24">
      <div className="mx-auto max-w-2xl">
        <SectionHeading
          eyebrow="Nossas Músicas"
          title="A trilha sonora do nosso amor"
          description="As canções que tocam sempre que penso em você."
        />

        <div className="relative">
          <div
            key={current}
            className="animate-fade-in-up rounded-3xl border border-border bg-card p-8 text-center shadow-2xl shadow-black/40"
          >
            <div className="relative mx-auto size-44 overflow-hidden rounded-2xl border border-border shadow-lg">
              <Image
                src={song.cover || "/placeholder.svg"}
                alt={`Capa de ${song.title}`}
                fill
                sizes="176px"
                className="object-cover"
              />
            </div>

            <h3 className="mt-6 font-serif text-2xl font-bold text-foreground">
              {song.title}
            </h3>

            <audio
              key={song.audio}
              controls
              className="mt-6 w-full"
              preload="none"
            >
              <source src={song.audio} type="audio/mpeg" />
              {"Seu navegador não suporta o player de áudio."}
            </audio>
          </div>

          <div className="mt-8 flex items-center justify-center gap-6">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Música anterior"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-card text-foreground transition-all hover:scale-110 hover:bg-primary hover:text-primary-foreground"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <div className="flex gap-2">
              {songs.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setCurrent(i)}
                  aria-label={`Ir para a música ${i + 1}`}
                  className={`h-2.5 rounded-full transition-all ${
                    i === current ? "w-7 bg-primary" : "w-2.5 bg-muted-foreground/40"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Próxima música"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-card text-foreground transition-all hover:scale-110 hover:bg-primary hover:text-primary-foreground"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>

          {/* Miniaturas das capas */}
          <div className="mt-6 flex justify-center gap-3">
            {songs.map((s, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setCurrent(i)}
                aria-label={`Ouvir ${s.title}`}
                className={`relative size-16 shrink-0 overflow-hidden rounded-xl border-2 transition-all duration-300 ${
                  i === current ? "border-primary opacity-100" : "border-transparent opacity-50 hover:opacity-90"
                }`}
              >
                <Image src={s.cover || "/placeholder.svg"} alt="" fill sizes="64px" className="object-cover" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
