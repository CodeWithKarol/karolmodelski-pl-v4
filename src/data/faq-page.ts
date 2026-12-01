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
        answer: `Rozwijam z zespołem Tau Technologies — butikowe studio produktów cyfrowych. Równolegle uczę się marketingu i sprzedaży na potrzeby własnej działalności oraz buduję niezależną markę osobistą.`,
      },
      {
        id: "pytanie-2",
        question: "Czy Growth Lab to agencja marketingowa?",
        answer: `Nie. To miejsce dokumentowania eksperymentów i nauki budowania procesu pozyskiwania klientów. Więcej o projekcie znajdziesz na stronie Growth Lab.`,
        link: { label: "Poznaj Growth Lab", href: "/growth-lab/" },
      },
      {
        id: "pytanie-3",
        question: "Czy mogę zamówić kampanię lub kompletny system sprzedaży?",
        answer: `Obecnie nie oferuję takich wdrożeń. Najpierw chcę zweryfikować proces we własnej działalności. Jeśli w przyszłości uruchomię pilotaż, poinformuję o tym na stronie i w newsletterze.`,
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
        answer: `Obecnie korzystam z narzędzi Meta Ads i wiele czynności wykonuję ręcznie. Nie mam jeszcze wdrożonego CRM. Automatyzacja jest jednym z kierunków, które chcę badać po uporządkowaniu procesu.`,
      },
      {
        id: "pytanie-5",
        question: "Czy publikujesz wyniki kampanii?",
        answer: `Chcę publikować zweryfikowane wnioski i liczby, jeśli pozwalają na to poufność oraz uzgodnienia z zespołem. Nie utożsamiam liczby zgłoszeń z liczbą klientów.`,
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
        answer: `Dla osób zainteresowanych budowaniem firm, produktami cyfrowymi, marketingiem i sprzedażą — szczególnie przedsiębiorców oraz specjalistów rozwijających kompetencje biznesowe.`,
      },
      {
        id: "pytanie-7",
        question: "Czy newsletter jest płatny?",
        answer: `Nie. Dziennik Foundera jest planowany jako bezpłatny newsletter. Możesz zrezygnować z subskrypcji w dowolnym momencie.`,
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
        answer: `Takie projekty są związane z Tau Technologies — butikowym studiem produktów cyfrowych. Możesz napisać do mnie w tej sprawie.`,
        link: { label: "Napisz do mnie", href: "/kontakt/" },
      },
      {
        id: "pytanie-9",
        question: "Czy mogę zaproponować współpracę lub wymianę doświadczeń?",
        answer: `Tak. Chętnie poznaję perspektywy osób rozwijających firmy technologiczne. Skontaktuj się ze mną i opisz krótko swój pomysł.`,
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
