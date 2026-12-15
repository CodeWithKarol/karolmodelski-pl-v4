import type { ImageMetadata } from "astro"
import cover from "@/assets/images/growth-lab/001-cover.webp"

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
    src: cover,
    alt: "Growth Lab #001 – od reklamy do płacącego klienta",
  },
}

export function experimentImageFor(id: string) {
  return experimentImages[id]
}
