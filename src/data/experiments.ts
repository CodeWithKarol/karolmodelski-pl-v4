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
      "Czy kampanie, oferta, kwalifikacja i rozmowy mogą tworzyć powtarzalny proces pozyskiwania klientów? Zobacz punkt wyjścia i pierwsze obserwacje.",
    question:
      "Czy Meta Ads w połączeniu z ofertą TAU Technologies i procesem sprzedażowym mogą stać się powtarzalnym źródłem płacących klientów?",
    measures:
      "wydatki, wyniki Meta, rekordy formularzy, kwalifikacja, rozmowy, oferty, umowy, czas obsługi, CAC.",
    href: "/growth-lab/001-meta-ads-do-podpisanej-umowy/",
  },
  {
    id: "#002",
    title: "Customer First: od formularza do SMS-a",
    status: "Zakończony",
    publicationStatus: "Opublikowany",
    plannedAt: "2027-01-18",
    area: "Sprzedaż i automatyzacja",
    summary:
      "Potencjalny klient poprosił o telefon zamiast rezerwacji terminu. Sprawdziłem, czy mogę uprościć pierwszy kontakt: od automatycznego e-maila do potwierdzenia SMS.",
    question:
      "Czy potrafię automatycznie potwierdzić przyjęcie zgłoszenia z Meta Ads, korzystając z istniejących narzędzi, bez ręcznego sprawdzania arkusza i bez dublowania wiadomości?",
    measures:
      "uruchomienie webhooka, poprawny odbiór wiadomości testowej, blokada powtórki, poprawność polskich znaków; bez oceny konwersji.",
    href: "/growth-lab/002-customer-first-automatyzacja-kontaktu/",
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
