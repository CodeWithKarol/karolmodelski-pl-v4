export type ExperimentStatus = "Planowany" | "W toku" | "Zakończony"

export interface Experiment {
  id: string
  title: string
  status: ExperimentStatus
  /** Status publiczny materiału — zapowiedź albo opublikowana karta. */
  publicationStatus: "Planowana publikacja" | "Opublikowany"
  /** Planowana data publikacji karty (Europe/Warsaw, ISO). */
  plannedAt: string
  /** Jednozdaniowy opis wartości dla odbiorcy lub streszczenie zapowiedzi. */
  summary: string
  /** Pola publicznej karty — wypełnione dla opublikowanych eksperymentów. */
  area?: string
  question?: string
  measures?: string
  /** Link do opublikowanej karty — dopiero po premierze. */
  href?: string
}

/**
 * Eksperymenty Growth Lab. Statusy prowadzenia wyłącznie według
 * rzeczywistego stanu; daty publikacji nie są terminami testów ani wyników.
 */
export const experiments: Experiment[] = [
  {
    id: "#001",
    title: "Od Meta Ads do podpisanej umowy",
    status: "W toku",
    publicationStatus: "Opublikowany",
    plannedAt: "2026-12-21",
    area: "Marketing i sprzedaż",
    summary:
      "Pozyskałem płacącego klienta z Meta Ads. Teraz sprawdzam, czy potrafię powtórzyć ten rezultat i zmierzyć koszt całego procesu.",
    question:
      "Czy Meta Ads w połączeniu z ofertą TAU Technologies i procesem sprzedażowym mogą stać się powtarzalnym źródłem płacących klientów?",
    measures:
      "wydatki, wyniki Meta, rekordy formularzy, kwalifikacja, rozmowy, oferty, umowy, czas obsługi, CAC.",
    href: "/growth-lab/001-meta-ads-do-podpisanej-umowy/",
  },
  {
    id: "#002",
    title: "Landing page TAU: rezultat vs partnerstwo",
    status: "Planowany",
    publicationStatus: "Planowana publikacja",
    plannedAt: "2027-01-18",
    area: "Marketing",
    summary:
      "Dwa sposoby przedstawienia TAU: konkretny rezultat i partnerska współpraca. Chcę sprawdzić, który trafniej komunikuje wartość dla potencjalnego klienta. Test jeszcze nieuruchomiony.",
    question:
      "Który sposób przedstawienia TAU przyciąga więcej kwalifikowanych zgłoszeń?",
    measures: "kwalifikowane leady / sesje. Test nieuruchomiony.",
  },
  {
    id: "#003",
    title: "AI Lead Manager — czy AI może usprawnić obsługę zgłoszeń?",
    status: "Planowany",
    publicationStatus: "Planowana publikacja",
    plannedAt: "2027-02-15",
    summary:
      "Pytanie, które chcę sprawdzić: czy wsparcie AI może skrócić czas obsługi zgłoszeń bez obniżenia jej jakości?",
  },
]
