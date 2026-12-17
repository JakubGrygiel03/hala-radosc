export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const faqItems: FaqItem[] = [
  {
    id: "wynajem-stref",
    question:
      "Czy muszę wynająć całą Halę, czy mogę wybrać pojedynczą strefę?",
    answer:
      "Nie trzeba brać całego obiektu. Możesz wynająć pojedynczą strefę albo dowolną kombinację: Salę Koncertową, Sale Konferencyjne, Foyer i Kawiarnię — dopasujemy układ do Twojego wydarzenia.",
  },
  {
    id: "dostepnosc-profil",
    question: "W jakie dni i na jakie wydarzenia jest dostępna Hala?",
    answer:
      "Hala jest dostępna od poniedziałku do soboty oraz w wybrane niedzielne popołudnia (od ok. 15:00–16:00). Przyjmujemy koncerty, konferencje, szkolenia, targi, spotkania i kulturalne integracje firmowe. Nie organizujemy głośnych imprez alkoholowych ani tanecznych do późnej nocy — m.in. ze względu na wykładzinę w Sali Głównej i niedzielny rytm obiektu.",
  },
  {
    id: "technika",
    question: "Jak wygląda obsługa techniczna i zaplecze obiektu?",
    answer:
      "Możesz skorzystać z realizatora Hali (opcja dodatkowo płatna) albo przyjechać z własną ekipą — zawsze w obecności opiekuna technicznego Hali. Na miejscu są Wi-Fi i łącze kablowe, klimatyzacja, ogrzewanie oraz garderoba / green room dla artystów i prelegentów.",
  },
  {
    id: "kawa-catering",
    question: "Jak wygląda kwestia kawiarni i cateringu?",
    answer:
      "Kawiarnia to przestrzeń kawiarniana z zapleczem sanitarnym. Możliwa jest obsługa baristyczna, organizacja przerw kawowych oraz współpraca z cateringiem zewnętrznym albo wniesienie własnego cateringu przez organizatora — szczegóły ustalamy indywidualnie.",
  },
  {
    id: "wizja-lokalna",
    question: "Czy można obejrzeć Halę przed rezerwacją (wizja lokalna)?",
    answer:
      "Tak — wizja lokalna przed rezerwacją jest bezpłatna. Pokażemy obiekt, omówimy możliwości aranżacji i wspólnie dopasujemy układ stref do Twojego wydarzenia. Wystarczy zaznaczyć to w konfiguratorze albo napisać / zadzwonić.",
  },
  {
    id: "wycena-terminy",
    question: "Dlaczego nie ma publicznego cennika ani kalendarza?",
    answer:
      "Każde wydarzenie wyceniamy indywidualnie — zależnie od wybranej strefy, czasu, techniki i zaplecza. Terminy też uzgadniamy elastycznie, dlatego nie publikujemy sztywnego cennika ani otwartego kalendarza. Najszybciej sprawdzisz dostępność przez konfigurator zapytania.",
  },
];
