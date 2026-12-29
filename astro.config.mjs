// @ts-check

import fs from "node:fs"
import path from "node:path"
import tailwindcss from "@tailwindcss/vite"
import { defineConfig, fontProviders } from "astro/config"
import react from "@astrojs/react"
import sitemap from "@astrojs/sitemap"
import { satteri } from "@astrojs/markdown-satteri"
import tableCellLabels from "./src/lib/satteri-table-labels.mjs"

/**
 * Daty lastmod dla stron generowanych z treści (artykuły, eksperymenty).
 * Strony statyczne nie dostają lastmod, żeby nie powielać jednej daty builda.
 */
function getContentLastModified() {
  const routes = new Map()
  const collections = [
    { dir: "src/content/wiedza", prefix: "/wiedza/" },
    { dir: "src/content/eksperymenty", prefix: "/growth-lab/" },
  ]

  for (const { dir, prefix } of collections) {
    if (!fs.existsSync(dir)) continue
    for (const file of fs.readdirSync(dir)) {
      if (!file.endsWith(".md")) continue
      const source = fs.readFileSync(path.join(dir, file), "utf8")
      const frontmatter = source.match(/^---\n([\s\S]*?)\n---/)
      if (!frontmatter) continue
      const dates = [
        ...frontmatter[1].matchAll(
          /^(?:updatedAt|publishedAt):\s*["']?(\d{4}-\d{2}-\d{2})/gm
        ),
      ].map((match) => `${match[1]}T00:00:00.000Z`)
      if (!dates.length) continue
      const slug = file.replace(/\.md$/, "")
      routes.set(`${prefix}${slug}/`, dates.sort().at(-1))
    }
  }

  return routes
}

const contentLastModified = getContentLastModified()

/** Szkice artykułów (pusty body → noindex) nie mogą trafiać do sitemap. */
function getDraftRoutes() {
  const dir = "src/content/wiedza"
  const routes = new Set()
  if (!fs.existsSync(dir)) return routes
  for (const file of fs.readdirSync(dir)) {
    if (!file.endsWith(".md")) continue
    const source = fs.readFileSync(path.join(dir, file), "utf8")
    const body = source.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, "")
    if (!body.trim()) {
      routes.add(`/wiedza/${file.replace(/\.md$/, "")}/`)
    }
  }
  return routes
}

const draftRoutes = getDraftRoutes()

// https://astro.build/config
export default defineConfig({
  site: "https://www.karolmodelski.pl",
  vite: {
    plugins: [tailwindcss()],
  },
  markdown: {
    processor: satteri({
      hastPlugins: [tableCellLabels],
    }),
  },
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: "Inter",
      cssVariable: "--font-inter",
      weights: ["400 700"],
      styles: ["normal"],
      subsets: ["latin", "latin-ext"],
    },
    {
      provider: fontProviders.fontsource(),
      name: "Newsreader",
      cssVariable: "--font-newsreader",
      weights: ["400 600"],
      styles: ["normal"],
      subsets: ["latin", "latin-ext"],
    },
    {
      provider: fontProviders.fontsource(),
      name: "IBM Plex Mono",
      cssVariable: "--font-ibm-plex-mono",
      weights: ["400", "600"],
      styles: ["normal"],
      subsets: ["latin", "latin-ext"],
    },
  ],
  integrations: [
    react(),
    sitemap({
      filter: (page) => {
        const pathname = new URL(page).pathname
        return (
          !page.includes("/rozmowa/potwierdzenie") &&
          !page.includes("/lab/") &&
          !draftRoutes.has(pathname)
        )
      },
      serialize(item) {
        const lastmod = contentLastModified.get(new URL(item.url).pathname)
        if (lastmod) item.lastmod = lastmod
        else delete item.lastmod
        return item
      },
    }),
  ],
})
