// Konwersja zrzutów HTML na WebP do artykułu o Skill Stackingu.
// Uruchom po renderowaniu tools/skill-stacking-grafiki.html (patrz komentarz
// w pliku HTML). Wymaga pakietu sharp z zależności Astro.

import { mkdir } from "node:fs/promises"
import { dirname } from "node:path"
import sharp from "sharp"

const jobs = [
  {
    from: "/tmp/skill-stacking-cover.png",
    to: "src/assets/images/wiedza/skill-stacking-cover.webp",
  },
  {
    from: "/tmp/skill-stacking-mapa.png",
    to: "public/images/wiedza/skill-stacking-mapa-kompetencji.webp",
  },
  {
    from: "/tmp/skill-stacking-praktyka.png",
    to: "public/images/wiedza/skill-stacking-tau-praktyka.webp",
  },
]

for (const { from, to } of jobs) {
  await mkdir(dirname(to), { recursive: true })
  const info = await sharp(from).webp({ quality: 82 }).toFile(to)
  console.log(`${to} — ${info.width}×${info.height}, ${info.size} B`)
}