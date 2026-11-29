export const WIEDZA_CATEGORY_IDS = [
  "budowanie-firmy",
  "marketing-i-sprzedaz",
  "produkty-cyfrowe",
  "ai-i-automatyzacja",
  "skill-stacking",
] as const

export type WiedzaCategory = (typeof WIEDZA_CATEGORY_IDS)[number]

export const WIEDZA_CATEGORIES: {
  id: WiedzaCategory
  label: string
}[] = [
  { id: "budowanie-firmy", label: "Budowanie firmy" },
  { id: "marketing-i-sprzedaz", label: "Marketing i sprzedaż" },
  { id: "produkty-cyfrowe", label: "Produkty cyfrowe" },
  { id: "ai-i-automatyzacja", label: "AI i automatyzacja" },
  { id: "skill-stacking", label: "Skill Stacking" },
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
