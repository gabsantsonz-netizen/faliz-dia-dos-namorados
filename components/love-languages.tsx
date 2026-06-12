import { SectionHeading } from "@/components/section-heading"

// "Eu te amo" em vários idiomas
const translations = [
  { lang: "Português", text: "Eu te amo" },
  { lang: "Inglês", text: "I love you" },
  { lang: "Espanhol", text: "Te amo" },
  { lang: "Francês", text: "Je t'aime" },
  { lang: "Italiano", text: "Ti amo" },
  { lang: "Alemão", text: "Ich liebe dich" },
  { lang: "Japonês", text: "愛してる (Aishiteru)" },
  { lang: "Coreano", text: "사랑해 (Saranghae)" },
  { lang: "Mandarim", text: "我爱你 (Wǒ ài nǐ)" },
  { lang: "Russo", text: "Я тебя люблю (Ya tebya lyublyu)" },
  { lang: "Árabe", text: "أحبك (Uhibbuka)" },
  { lang: "Grego", text: "Σ' αγαπώ (S'agapó)" },
  { lang: "Holandês", text: "Ik hou van jou" },
  { lang: "Latim", text: "Te amo" },
  { lang: "Havaiano", text: "Aloha au iā ʻoe" },
  { lang: "Hindi", text: "मैं तुमसे प्यार करता हूँ" },
]

export function LoveLanguages() {
  return (
    <section id="te-amo" className="relative z-10 px-6 py-24">
      <div className="mx-auto max-w-2xl">
        <SectionHeading
          eyebrow="Em todos os idiomas"
          title="Eu te amo"
          description="De todas as formas e em todas as línguas do mundo."
        />

        <ul className="flex flex-col gap-3">
          {translations.map((t, i) => (
            <li
              key={t.lang}
              className="flex items-center justify-between gap-4 rounded-2xl border border-border bg-card px-6 py-4 text-center shadow-sm shadow-black/20 transition-colors hover:border-primary"
            >
              <span className="text-sm uppercase tracking-wide text-muted-foreground">{t.lang}</span>
              <span className="font-serif text-xl text-foreground sm:text-2xl">{t.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
