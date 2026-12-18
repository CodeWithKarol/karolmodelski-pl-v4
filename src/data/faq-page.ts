export interface FaqItem {
  id: string
  question: string
  answer: string
  items?: string[]
  link?: { label: string; href: string }
}

export interface FaqCategory {
  id: string
  title: string
  navLabel: string
  questions: FaqItem[]
  link?: { label: string; href: string }
}

export const faqCategories: FaqCategory[] = [
  {
    id: "dzialalnosc",
    navLabel: "Działalność",
    title: "Działalność i Growth Lab",
    questions: [
      {
        id: "pytanie-1",
        question: "Czym obecnie się zajmujesz?",
        answer: `Wspólnie z zespołem rozwijam TAU Technologies — firmę technologiczną, która pomaga przedsiębiorcom tworzyć aplikacje dla klientów oraz usprawniać pracę zespołów za pomocą systemów i automatyzacji. Prowadzę też Growth Lab i Dziennik Foundera.`,
      },
      {
        id: "pytanie-2",
        question: "Czy Growth Lab to agencja marketingowa?",
        answer: `Nie. To inicjatywa, w której badam, jak usprawniać własny biznes. Sprawdzam hipotezy dotyczące pozyskiwania klientów, oferty i sprzedaży. Growth Lab nie jest ofertą usług.`,
        link: { label: "Poznaj Growth Lab", href: "/growth-lab/" },
      },
      {
        id: "pytanie-3",
        question: "Czy mogę zamówić kampanię lub kompletny system sprzedaży?",
        answer: `Growth Lab nie świadczy usług. Zapytania o projekty technologiczne — aplikacje, systemy i automatyzacje — kieruję do TAU Technologies. Napisz do mnie, jeśli chcesz porozmawiać o współpracy.`,
        link: { label: "Skontaktuj się ze mną", href: "/kontakt/" },
      },
    ],
  },
  {
    id: "eksperymenty",
    navLabel: "Eksperymenty",
    title: "Eksperymenty i dane",
    questions: [
      {
        id: "pytanie-4",
        question: "Czy korzystasz z CRM i automatyzacji sprzedaży?",
        answer: `Na obecnym etapie wiele czynności wykonuję ręcznie i nie mam wdrożonego CRM. Najpierw chcę zrozumieć proces, a dopiero później sprawdzić, które elementy warto uprościć lub zautomatyzować.`,
      },
      {
        id: "pytanie-5",
        question: "Czy publikujesz wyniki kampanii?",
        answer: `Tak, gdy mam wystarczające podstawy, by opisać je uczciwie i bez ujawniania poufnych informacji. Jeśli danych brakuje, zaznaczam to. Nie utożsamiam liczby zgłoszeń z liczbą klientów.`,
      },
    ],
  },
  {
    id: "newsletter",
    navLabel: "Newsletter",
    title: "Newsletter",
    questions: [
      {
        id: "pytanie-6",
        question: "Dla kogo jest newsletter?",
        answer: `Dla osób budujących własne firmy lub myślących o stworzeniu produktu — specjalistów i przedsiębiorców, którzy chcą lepiej rozumieć technologię, produkty, marketing i sprzedaż.`,
      },
      {
        id: "pytanie-7",
        question: "Jak często otrzymam wiadomości?",
        answer: `Po potwierdzeniu zapisu otrzymasz pięć wiadomości powitalnych w dniach 0, 2, 4, 6 i 8. Później planuję jedno regularne wydanie tygodniowo, zwykle w piątek.`,
      },
    ],
  },
  {
    id: "kontakt",
    navLabel: "Kontakt",
    title: "Kontakt i współpraca",
    questions: [
      {
        id: "pytanie-8",
        question: "Czy mogę porozmawiać o stworzeniu aplikacji?",
        answer: `Takie projekty prowadzimy w TAU Technologies — tworzymy aplikacje dla klientów oraz systemy i automatyzacje usprawniające pracę firm. Napisz do mnie w tej sprawie.`,
        link: { label: "Napisz do mnie", href: "/kontakt/" },
      },
      {
        id: "pytanie-9",
        question: "Czy mogę zaproponować współpracę lub wymianę doświadczeń?",
        answer: `Tak. Chętnie poznam osoby rozwijające własne przedsięwzięcia lub pracujące nad produktami. Napisz do mnie i opisz krótko, nad czym pracujesz.`,
        link: { label: "Skontaktuj się ze mną", href: "/kontakt/" },
      },
    ],
  },
]

export const faqHighlights = [
  {
    question: "Czy Growth Lab to agencja marketingowa?",
    category: "Działalność i Growth Lab",
    target: "pytanie-2",
  },
  {
    question: "Czy mogę zamówić kampanię lub kompletny system sprzedaży?",
    category: "Działalność i Growth Lab",
    target: "pytanie-3",
  },
  {
    question: "Czy korzystasz z CRM i automatyzacji sprzedaży?",
    category: "Eksperymenty i dane",
    target: "pytanie-4",
  },
  {
    question: "Czy publikujesz wyniki kampanii?",
    category: "Eksperymenty i dane",
    target: "pytanie-5",
  },
]

export const faqAll = faqCategories.flatMap((category) => category.questions)
