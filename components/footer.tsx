import { Heart } from "lucide-react"

export function Footer() {
  return (
    <footer className="relative z-10 overflow-hidden px-6 py-20 text-center">
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(100% 100% at 50% 100%, oklch(0.58 0.22 25 / 0.35) 0%, transparent 60%)",
        }}
      />
      <div className="mx-auto flex max-w-xl flex-col items-center gap-4">
        <Heart className="h-12 w-12 text-primary animate-heart-beat" fill="currentColor" />
        <h2 className="font-serif text-4xl font-bold text-foreground md:text-5xl">
          Te amo <span className="text-primary">❤</span>
        </h2>
        <p className="text-muted-foreground">
          Feito com todo o carinho, só para você.
        </p>
        <p className="mt-6 text-xs uppercase tracking-[0.2em] text-muted-foreground/70">
          Para sempre nós dois
        </p>
      </div>
    </footer>
  )
}
