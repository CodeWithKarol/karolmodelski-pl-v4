import type { ImageMetadata } from "astro"
import cover001 from "@/assets/images/growth-lab/001-cover.webp"
import cover002 from "@/assets/images/growth-lab/002-cover.webp"

interface ExperimentImage {
  src: ImageMetadata
  alt: string
}

/**
 * Okładki publicznych kart eksperymentów. Klucz to slug wpisu w kolekcji,
 * dzięki czemu ten sam obraz trafia na listę, do nagłówka karty i do Open Graph.
 */
export const experimentImages: Record<string, ExperimentImage> = {
  "001-meta-ads-do-podpisanej-umowy": {
    src: cover001,
    alt: "Growth Lab #001 – od reklamy do płacącego klienta",
  },
  "002-customer-first-automatyzacja-kontaktu": {
    src: cover002,
    alt: "Growth Lab #002 — Od formularza do SMS-a",
  },
}

export function experimentImageFor(id: string) {
  return experimentImages[id]
}
