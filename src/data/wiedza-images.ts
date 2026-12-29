import type { ImageMetadata } from "astro"
import skillStackingCover from "@/assets/images/wiedza/skill-stacking-cover.webp"
import zakresMvpCover from "@/assets/images/wiedza/zakres-mvp-cover.webp"

interface WiedzaImage {
  src: ImageMetadata
  alt: string
}

/**
 * Miniatury artykułów „Wiedza”. Klucz to slug wpisu w kolekcji,
 * dzięki czemu ten sam obraz można użyć w kartach i na stronie artykułu.
 */
export const wiedzaImages: Record<string, WiedzaImage> = {
  "skill-stacking": {
    src: skillStackingCover,
    alt: "Skill Stacking — łączenie kompetencji technologicznych i biznesowych",
  },
  "zakres-mvp": {
    src: zakresMvpCover,
    alt: "Szkic przepływu użytkownika i makieta pierwszej wersji aplikacji",
  },
}

export function wiedzaImageFor(id: string) {
  return wiedzaImages[id]
}
