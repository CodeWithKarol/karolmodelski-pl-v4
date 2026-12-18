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
  description: string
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
    publicationStatus: "Planowana publikacja",
    plannedAt: "2026-12-21",
    description:
      "Czy kampanie, oferta, kwalifikacja i rozmowy mogą tworzyć powtarzalny proces pozyskiwania klientów? Na początek opiszę punkt wyjścia i pierwsze obserwacje.",
  },
  {
    id: "#002",
    title: "Landing page TAU: rezultat vs partnerstwo",
    status: "Planowany",
    publicationStatus: "Planowana publikacja",
    plannedAt: "2027-01-18",
    description:
      "Chcę sprawdzić, który sposób przedstawienia TAU trafniej komunikuje wartość dla potencjalnego klienta.",
  },
  {
    id: "#003",
    title: "AI Lead Manager — czy AI może usprawnić obsługę zgłoszeń?",
    status: "Planowany",
    publicationStatus: "Planowana publikacja",
    plannedAt: "2027-02-15",
    description:
      "Pytanie, które chcę sprawdzić: czy wsparcie AI może skrócić czas obsługi zgłoszeń bez obniżenia jej jakości?",
  },
]
