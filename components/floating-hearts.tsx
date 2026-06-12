"use client"

import { Heart } from "lucide-react"
import { useEffect, useState } from "react"

interface HeartData {
  id: number
  left: number
  size: number
  duration: number
  delay: number
  isBlue: boolean
}

// Corações flutuando suavemente ao fundo da página
export function FloatingHearts({ count = 14 }: { count?: number }) {
  // Gerado apenas no cliente para evitar mismatch de hidratação
  const [hearts, setHearts] = useState<HeartData[]>([])

  useEffect(() => {
    setHearts(
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 12 + Math.random() * 24,
        duration: 10 + Math.random() * 14,
        delay: Math.random() * 12,
        isBlue: i % 3 === 0,
      })),
    )
  }, [count])

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {hearts.map((h) => (
        <span
          key={h.id}
          className="absolute bottom-[-40px]"
          style={{
            left: `${h.left}%`,
            animation: `float-up ${h.duration}s linear ${h.delay}s infinite`,
          }}
        >
          <Heart
            className={h.isBlue ? "text-secondary/30" : "text-primary/35"}
            style={{ width: h.size, height: h.size }}
            fill="currentColor"
          />
        </span>
      ))}
    </div>
  )
}
