"use client"

import { Button } from "@/components/ui/button"
import { Heart, ChevronDown } from "lucide-react"
import Image from "next/image"

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center"
    >
      {/* Foto do casal ao fundo */}
      <Image
        src="/foto-3.png"
        alt="Nós dois sob um céu estrelado"
        fill
        priority
        sizes="100vw"
        className="absolute inset-0 z-0 object-cover opacity-40"
      />

      {/* Gradiente radial azul, vermelho e preto */}
      <div
        aria-hidden
        className="absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(120% 90% at 20% 10%, oklch(0.55 0.18 255 / 0.5) 0%, transparent 55%)," +
            "radial-gradient(120% 90% at 85% 80%, oklch(0.58 0.22 25 / 0.5) 0%, transparent 55%)," +
            "linear-gradient(180deg, oklch(0.14 0.03 264 / 0.85) 0%, oklch(0.16 0.03 264 / 0.92) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-3xl animate-fade-in-up">
        <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/40 px-4 py-1.5 text-sm font-medium tracking-wide text-muted-foreground backdrop-blur">
          <Heart className="h-4 w-4 text-primary animate-heart-beat" fill="currentColor" />
          14 de Junho • Nosso dia
        </span>

        <h1 className="text-balance font-serif text-5xl font-bold leading-tight tracking-tight text-foreground sm:text-6xl md:text-7xl">
          Feliz Dia dos{" "}
          <span
            className="text-shimmer bg-clip-text text-transparent"
            style={{
              backgroundImage:
                "linear-gradient(90deg, oklch(0.7 0.2 25), oklch(0.7 0.18 255), oklch(0.7 0.2 25))",
            }}
          >
            Namorados
          </span>
          <Heart
            className="ml-3 inline-block h-10 w-10 text-primary animate-heart-beat align-middle md:h-14 md:w-14"
            fill="currentColor"
          />
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl">
          Para a pessoa que transforma cada dia comum em uma lembrança
          inesquecível. Este é um pequeno cantinho feito só para nós.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button
            size="lg"
            className="rounded-full px-8 text-base shadow-lg shadow-primary/30 transition-transform hover:scale-105"
            asChild
          >
            <a href="#historia">Nossa História</a>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="rounded-full border-border bg-card/30 px-8 text-base backdrop-blur transition-transform hover:scale-105"
            asChild
          >
            <a href="#mensagem">Ler a Mensagem</a>
          </Button>
        </div>
      </div>

      <a
        href="#historia"
        aria-label="Rolar para baixo"
        className="absolute bottom-8 z-10 flex flex-col items-center gap-1 text-muted-foreground transition-colors hover:text-foreground"
      >
        <span className="text-xs uppercase tracking-widest">Explorar</span>
        <ChevronDown className="h-5 w-5 animate-bounce" />
      </a>
    </section>
  )
}
