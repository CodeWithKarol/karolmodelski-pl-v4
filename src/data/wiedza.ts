export const WIEDZA_CATEGORY_IDS = [
  "marketing-i-growth",
  "sprzedaz-i-psychologia-klienta",
  "budowanie-biznesu",
  "produkty-cyfrowe",
  "ai-i-automatyzacja",
  "skill-stacking",
] as const

export type WiedzaCategory = (typeof WIEDZA_CATEGORY_IDS)[number]

export const WIEDZA_CATEGORIES: {
  id: WiedzaCategory
  label: string
  description: string
}[] = [
  {
    id: "marketing-i-growth",
    label: "Marketing i Growth",
    description: "pozyskiwanie klientów, komunikacja, lejki i pomiar.",
  },
  {
    id: "sprzedaz-i-psychologia-klienta",
    label: "Sprzedaż i psychologia klienta",
    description: "potrzeby, obiekcje, zaufanie i decyzje.",
  },
  {
    id: "budowanie-biznesu",
    label: "Budowanie biznesu",
    description: "modele, ekonomika, produktowanie i zespoły.",
  },
  {
    id: "produkty-cyfrowe",
    label: "Produkty cyfrowe",
    description: "walidacja, priorytety, MVP i rozwój.",
  },
  {
    id: "ai-i-automatyzacja",
    label: "AI i automatyzacja",
    description: "praktyczne zastosowania, ograniczenia i procesy.",
  },
  {
    id: "skill-stacking",
    label: "Skill Stacking",
    description: "rozwój kompetencji, nauka i zastosowanie wiedzy.",
  },
]

export function wiedzaCategoryLabel(category: WiedzaCategory) {
  return (
    WIEDZA_CATEGORIES.find((item) => item.id === category)?.label ?? category
  )
}

export const WIEDZA_BASE_PATH = "/wiedza"

export function wiedzaArticlePath(slug: string) {
  return `${WIEDZA_BASE_PATH}/${slug}/`
}
