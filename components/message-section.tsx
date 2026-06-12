"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { SectionHeading } from "@/components/section-heading"
import { Heart, ChevronLeft, ChevronRight, BookOpen } from "lucide-react"

type Card = {
  type: "versiculo" | "declaracao"
  text: string
  source: string
}

// Versículos bíblicos sobre o amor e declarações do coração
const cards: Card[] = [
  {
    type: "versiculo",
    text: "O amor é paciente, o amor é bondoso. Não inveja, não se vangloria, não se orgulha. Tudo sofre, tudo crê, tudo espera, tudo suporta.",
    source: "1 Coríntios 13:4-7",
  },
  {
    type: "declaracao",
    text: "Desde o momento em que você entrou na minha vida, tudo ganhou mais cor, mais sentido e mais sorrisos. Você é o meu lugar favorito.",
    source: "Com todo o meu amor",
  },
  {
    type: "versiculo",
    text: "Sobre tudo isto, porém, revistam-se do amor, que é o elo perfeito.",
    source: "Colossenses 3:14",
  },
  {
    type: "declaracao",
    text: "Obrigado por cada abraço, cada conversa que vira madrugada e cada pequeno gesto que me faz lembrar o quanto sou sortudo por ter você.",
    source: "Eu escolho você",
  },
  {
    type: "versiculo",
    text: "Muitas águas não conseguem apagar o amor; os rios não conseguem levá-lo. Se alguém oferecesse todas as riquezas da sua casa para comprar o amor, seria totalmente desprezado.",
    source: "Cânticos 8:7",
  },
  {
    type: "declaracao",
    text: "Com você aprendi que o amor verdadeiro não é só sentimento, é escolha — e eu te escolho hoje, amanhã e sempre.",
    source: "Para sempre seu",
  },
  {
    type: "versiculo",
    text: "Acima de tudo, amem-se sinceramente uns aos outros, porque o amor perdoa muitíssimos pecados.",
    source: "1 Pedro 4:8",
  },
  {
    type: "versiculo",
    text: "Nós amamos porque ele nos amou primeiro.",
    source: "1 João 4:19",
  },
]

export function MessageSection() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  const next = useCallback(() => setIndex((i) => (i + 1) % cards.length), [])
  const prev = useCallback(() => setIndex((i) => (i - 1 + cards.length) % cards.length), [])

  // Autoplay com pausa ao passar o mouse
  const timer = useRef<ReturnType<typeof setInterval> | null>(null)
  useEffect(() => {
    if (paused) return
    timer.current = setInterval(next, 6000)
    return () => {
      if (timer.current) clearInterval(timer.current)
    }
  }, [paused, next])

  const current = cards[index]
  const isVerse = current.type === "versiculo"

  return (
    <section id="mensagem" className="relative z-10 px-6 py-24">
      <div className="mx-auto max-w-3xl text-center">
        <SectionHeading eyebrow="Para Você" title="Palavras do coração" />

        <div
          className="relative"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="overflow-hidden rounded-3xl border border-border bg-card/60 backdrop-blur">
            <div
              key={index}
              className="animate-fade-in-up p-8 md:p-12"
            >
              {isVerse ? (
                <BookOpen className="mx-auto mb-6 h-10 w-10 text-secondary" />
              ) : (
                <Heart
                  className="mx-auto mb-6 h-10 w-10 text-primary animate-heart-beat"
                  fill="currentColor"
                />
              )}

              <span
                className={`mb-4 inline-block rounded-full px-4 py-1 text-xs font-medium uppercase tracking-widest ${
                  isVerse
                    ? "bg-secondary/15 text-secondary"
                    : "bg-primary/15 text-primary"
                }`}
              >
                {isVerse ? "Versículo" : "Declaração"}
              </span>

              <p className="min-h-[9rem] text-pretty font-serif text-xl italic leading-relaxed text-foreground md:text-2xl">
                {current.text}
              </p>

              <p className="mt-6 font-sans text-sm font-medium text-muted-foreground">
                {current.source}
              </p>
            </div>
          </div>

          {/* Setas de navegação */}
          <button
            type="button"
            onClick={prev}
            aria-label="Mensagem anterior"
            className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full border border-border bg-background/70 p-2 text-foreground backdrop-blur transition hover:scale-110 hover:bg-background md:-left-5"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Próxima mensagem"
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full border border-border bg-background/70 p-2 text-foreground backdrop-blur transition hover:scale-110 hover:bg-background md:-right-5"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Indicadores */}
        <div className="mt-8 flex items-center justify-center gap-2">
          {cards.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Ir para a mensagem ${i + 1}`}
              className={`h-2 rounded-full transition-all ${
                i === index ? "w-8 bg-primary" : "w-2 bg-muted-foreground/40 hover:bg-muted-foreground"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
