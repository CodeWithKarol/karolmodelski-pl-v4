export interface Experiment {
  id: string
  title: string
  status: "Pomysł" | "Plan" | "W toku" | "Zakończony"
  question: string
  measures: string
}

export const experiments: Experiment[] = [
  {
    id: "#001",
    title: "Od Meta Ads do podpisanej umowy",
    status: "Plan",
    question: "Czy kampanie i ręczna sprzedaż mogą tworzyć powtarzalny proces?",
    measures: "wydatki, kwalifikacja, rozmowy, oferty, umowy.",
  },
  {
    id: "#002",
    title: "Landing page Tau: rezultat vs partnerstwo",
    status: "Pomysł",
    question:
      "Który sposób przedstawienia studia przyciąga więcej kwalifikowanych zgłoszeń?",
    measures: "kwalifikowane leady / sesje. Test nieuruchomiony.",
  },
]
