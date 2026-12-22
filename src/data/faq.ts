export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

/** 10 pytań z briefu Ani (PODSTRONA: Kontakt i FAQ). */
export const faqItems: FaqItem[] = [
  {
    id: "rodzaje-wydarzen",
    question: "Jakiego rodzaju wydarzenia można organizować w Hali Radość?",
    answer:
      "Hala Radość to wielofunkcyjna przestrzeń eventowa w sercu Stoczni Cesarskiej w Gdańsku. Organizujemy i udostępniamy nasze wnętrza na konferencje, koncerty, szkolenia, warsztaty, spotkania biznesowe, gale, wydarzenia integracyjne oraz inicjatywy kulturalne i społeczne. Jesteśmy również otwarci na niestandardowe pomysły.",
  },
  {
    id: "dni-wynajmu",
    question: "W jakie dni można wynająć Halę Radość?",
    answer:
      "Nasze przestrzenie są dostępne do wynajęcia od poniedziałku do soboty oraz w niedziele w godzinach popołudniowych. Dostępność konkretnego terminu ustalamy indywidualnie.",
  },
  {
    id: "koszt-wynajmu",
    question: "Ile kosztuje wynajem przestrzeni?",
    answer:
      "Każde wydarzenie jest inne, dlatego oferty wynajmu przygotowujemy indywidualnie. Cena zależy od wybranych przestrzeni, czasu trwania wydarzenia, liczby uczestników oraz dodatkowych potrzeb technicznych i organizacyjnych. Wypełnij formularz kontaktowy, a przygotujemy ofertę dopasowaną do Twoich planów.",
  },
  {
    id: "wybrane-przestrzenie",
    question: "Czy można wynająć tylko wybrane przestrzenie?",
    answer:
      "Tak! W zależności od charakteru i skali wydarzenia możesz wynająć pojedynczą salę, połączyć kilka przestrzeni lub skorzystać z całego obiektu. Chętnie pomożemy Ci wybrać rozwiązanie najlepiej odpowiadające Twoim potrzebom.",
  },
  {
    id: "wyposazenie-techniczne",
    question: "Czy Hala posiada własne wyposażenie techniczne?",
    answer:
      "Tak. Hala Radość dysponuje nowoczesnym zapleczem technicznym, które umożliwia realizację różnorodnych wydarzeń biznesowych, muzycznych i kulturalnych. Szczegółowe informacje dotyczące wyposażenia poszczególnych sal znajdziesz w zakładce „Przestrzenie”.",
  },
  {
    id: "obsluga-techniczna",
    question: "Czy zapewniacie obsługę techniczną wydarzenia?",
    answer:
      "Tak. Zakres obsługi technicznej ustalamy indywidualnie, w zależności od charakteru wydarzenia oraz potrzeb organizatora. Możemy zapewnić wsparcie w zakresie realizacji dźwięku, oświetlenia i multimediów. Podczas każdego wydarzenia na miejscu obecny jest również opiekun obiektu, który czuwa nad jego prawidłowym funkcjonowaniem i służy bieżącym wsparciem organizacyjnym.",
  },
  {
    id: "aranzacja",
    question:
      "Czy można dostosować aranżację przestrzeni do charakteru wydarzenia?",
    answer:
      "Oczywiście! Nasze wnętrza dają różnorodne możliwości aranżacyjne. Ustawienie widowni, stołów oraz pozostałych elementów wyposażenia możemy dostosować do formatu wydarzenia, liczby uczestników i indywidualnych potrzeb organizatora.",
  },
  {
    id: "catering-kawiarnia",
    question: "Czy istnieje możliwość organizacji cateringu i przerw kawowych?",
    answer:
      "Podczas wydarzeń istnieje możliwość organizacji przerw kawowych, poczęstunku oraz pełnych posiłków. Preferowaną formą obsługi gastronomicznej jest catering zewnętrzny, który organizator może zapewnić we własnym zakresie lub przy naszym wsparciu. Dysponujemy również zapleczem kuchennym umożliwiającym przygotowanie i serwowanie poczęstunku w określonym zakresie. Szczegóły oraz dostępne możliwości ustalamy indywidualnie, w zależności od charakteru i potrzeb wydarzenia.",
  },
  {
    id: "wizja-lokalna",
    question: "Czy można obejrzeć przestrzenie przed dokonaniem rezerwacji?",
    answer:
      "Jak najbardziej! Chętnie zaprosimy Cię na indywidualną prezentację Hali Radość, podczas której pokażemy dostępne przestrzenie, przedstawimy ich możliwości i przy dobrej kawie porozmawiamy o Twoich planach.",
  },
  {
    id: "rezerwacja-terminu",
    question: "Jak zarezerwować termin wydarzenia?",
    answer:
      "Skontaktuj się z nami telefonicznie, mailowo lub za pośrednictwem formularza dostępnego na stronie. Sprawdzimy dostępność wybranego terminu, omówimy szczegóły wydarzenia i przygotujemy indywidualną ofertę. Po zaakceptowaniu warunków współpracy przejdziemy do finalizacji rezerwacji.",
  },
];
