export interface HomeTopic {
  area: string
  description: string
}

/** Cztery obszary strony głównej — wspólne dla sekcji „Tematy” i pasa marquee. */
export const homeTopics: HomeTopic[] = [
  {
    area: "Budowanie firmy",
    description:
      "Jak ustalamy ofertę TAU, dzielimy odpowiedzialność i próbujemy zorganizować pracę zespołu.",
  },
  {
    area: "Produkty cyfrowe",
    description:
      "Jakie pytania zadaję, zanim zdecyduję, co warto stworzyć i dla kogo.",
  },
  {
    area: "Marketing i sprzedaż",
    description:
      "Jak próbuję docierać do klientów, czego dowiaduję się w rozmowach i jak mierzę efekty własnych działań.",
  },
  {
    area: "Technologia i automatyzacja",
    description:
      "Co usprawniam we własnej firmie, z czego rezygnuję i dlaczego.",
  },
]
