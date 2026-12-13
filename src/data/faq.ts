export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const faqItems: FaqItem[] = [
  {
    id: "wynajem-komercyjny",
    question:
      "Czy Halę Radość można wynająć na komercyjny event firmowy lub koncert?",
    answer:
      "Tak — od poniedziałku do soboty (oraz w uzgodnione terminy) obiekt jest dostępny na wydarzenia biznesowe, kulturalne i społeczne.",
  },
  {
    id: "technika",
    question: "Czy obiekt posiada własne nagłośnienie, scenę i oświetlenie?",
    answer:
      "Tak. Hala jest wyposażona w stałą infrastrukturę sceniczną i konferencyjną, co znacząco obniża koszty produkcji wydarzenia.",
  },
  {
    id: "kawa-catering",
    question: "Jak wygląda kwestia kawy i cateringu?",
    answer:
      "Na miejscu działa strefa kawiarniana; współpracujemy też z zewnętrznymi firmami cateringowymi zgodnie z potrzebami wydarzenia.",
  },
  {
    id: "wizja-lokalna",
    question: "Czy można obejrzeć Halę przed rezerwacją (wizja lokalna)?",
    answer:
      "Oczywiście! Wystarczy zaznaczyć to w formularzu lub zadzwonić — chętnie oprowadzimy po Hali 40A przy dobrej kawie.",
  },
  {
    id: "dojazd-parking",
    question: "Jak dojechać i gdzie zaparkować?",
    answer:
      "Wejście od ul. Dokowej / Odlewników (Stocznia Cesarska). Ok. 8–10 min pieszo z SKM Gdańsk Stocznia oraz ok. 15 min z dworca Gdańsk Główny. Parkingi na terenie Stoczni Cesarskiej i w okolicach ECS.",
  },
  {
    id: "niedziela",
    question: "Czy w niedziele Hala jest dostępna?",
    answer:
      "W niedziele rano Hala Radość gości cotygodniowe nabożeństwa Kościoła Radość (godz. 10:30). W sprawie nietypowych terminów prosimy o kontakt indywidualny.",
  },
];
