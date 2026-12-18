export interface PreviewItem {
  /** Etykieta statusu publicznego, np. „Planowana publikacja”. */
  statusLabel: string
  /** Data w formacie ISO (Europe/Warsaw). */
  date: string
  /** Format / miejsce publikacji, np. „Growth Lab”. */
  format: string
  title: string
  summary: string
  /** Link do opublikowanego materiału — pojawia się dopiero po premierze. */
  href?: string
}

const warsawDateFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Europe/Warsaw",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
})

/** Dzisiejsza data w Polsce (YYYY-MM-DD) — do ukrywania przeterminowanych zapowiedzi. */
function todayInWarsaw() {
  return warsawDateFormatter.format(new Date())
}

export function isUpcomingDate(date: string) {
  return date >= todayInWarsaw()
}

/** Zwraca wyłącznie aktualne zapowiedzi, od najbliższej. */
export function upcomingPreviews<T extends PreviewItem>(
  items: T[],
  limit?: number
) {
  const upcoming = items
    .filter((item) => !item.href && isUpcomingDate(item.date))
    .sort((a, b) => a.date.localeCompare(b.date))

  return typeof limit === "number" ? upcoming.slice(0, limit) : upcoming
}

export const homeUpcoming: PreviewItem[] = [
  {
    statusLabel: "Planowana publikacja",
    date: "2026-12-21",
    format: "Growth Lab",
    title: "Od Meta Ads do podpisanej umowy",
    summary:
      "Jak próbuję połączyć kampanie reklamowe, obsługę zgłoszeń i rozmowy z klientami w jeden proces sprzedaży. Pierwsze obserwacje, bez ogłaszania wyniku eksperymentu.",
  },
  {
    statusLabel: "Planowane wydanie",
    date: "2026-12-28",
    format: "Dziennik Foundera",
    title: "Pozyskałem klienta. Nadal nie wiem, ile mnie kosztował.",
    summary:
      "O tym, dlaczego liczba zgłoszeń nie wystarcza do oceny skuteczności marketingu i jakie pytania zadaję sobie, próbując mierzyć pozyskiwanie klientów.",
  },
  {
    statusLabel: "Planowana publikacja",
    date: "2027-01-04",
    format: "Wiedza",
    title: "Jak określić minimalny zakres MVP?",
    summary:
      "Pytania, które rozważam przy ustalaniu zakresu pierwszej wersji produktu — zanim zapadnie decyzja o realizacji.",
  },
]

export const newsletterUpcoming: PreviewItem[] = [
  {
    statusLabel: "Planowane wydanie",
    date: "2026-12-28",
    format: "Dziennik Foundera",
    title: "Pozyskałem klienta. Nadal nie wiem, ile mnie kosztował.",
    summary:
      "Dlaczego próbuję zmierzyć cały proces pozyskiwania klientów, zamiast oceniać marketing wyłącznie przez liczbę zgłoszeń.",
  },
  {
    statusLabel: "Planowane wydanie",
    date: "2027-01-08",
    format: "Dziennik Foundera",
    title: "Nie chcę budować sobie drugiego etatu.",
    summary:
      "O tym, dlaczego ważne jest dla mnie budowanie firmy, która nie wymaga mojej obecności przy każdej decyzji.",
  },
  {
    statusLabel: "Planowane wydanie",
    date: "2027-01-15",
    format: "Dziennik Foundera",
    title: "Trzy osoby, jedna marka. Jak budujemy TAU?",
    summary:
      "O tworzeniu wspólnej oferty, podziale odpowiedzialności i szukaniu sposobu współpracy.",
  },
  {
    statusLabel: "Planowane wydanie",
    date: "2027-01-22",
    format: "Dziennik Foundera",
    title: "Dlaczego nie zaczynam od wyceny aplikacji?",
    summary:
      "O tym, jak rozumienie problemu klienta zmienia sposób ustalania zakresu projektu i podejmowania decyzji o realizacji.",
  },
]

export const wiedzaUpcoming: PreviewItem[] = [
  {
    statusLabel: "Planowana publikacja",
    date: "2027-01-04",
    format: "Wiedza",
    title: "Jak określić minimalny zakres MVP?",
    summary:
      "O pytaniach, które zadaję sobie i klientom, gdy rozważamy zakres pierwszej wersji.",
  },
  {
    statusLabel: "Planowana publikacja",
    date: "2027-01-11",
    format: "Wiedza",
    title: "Lead a płacący klient.",
    summary: "Dlaczego liczba zgłoszeń nie pokazuje jeszcze wyniku sprzedaży.",
  },
  {
    statusLabel: "Planowana publikacja",
    date: "2027-01-25",
    format: "Wiedza",
    title: "Czym jest produktowanie usług i dlaczego się nim zainteresowałem?",
    summary:
      "O różnicy między sprzedażą czasu a ofertą opartą na określonym rezultacie.",
  },
]
