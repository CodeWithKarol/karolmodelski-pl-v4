import type { ImageMetadata } from "astro"

interface WiedzaImage {
  src: ImageMetadata
  alt: string
}

/**
 * Miniatury artykułów „Wiedza”. Klucz to slug wpisu w kolekcji,
 * dzięki czemu ten sam obraz można użyć w kartach i na stronie artykułu.
 */
export const wiedzaImages: Record<string, WiedzaImage> = {}

export function wiedzaImageFor(id: string) {
  return wiedzaImages[id]
}
