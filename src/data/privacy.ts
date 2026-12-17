/**
 * Polityka prywatności z POLITYKA_PRYWATNOSCI_TEKST.md (punkty 1–12, 15).
 * Punkty 13 i 14 celowo pominięte — TODO: akceptacja Ani i prawnika, blokuje produkcję.
 */

export type PrivacySection = {
  id: string;
  title: string;
  paragraphs: string[];
};

export const privacySectionsPl: PrivacySection[] = [
  {
    id: "1",
    title: "1. Informacje ogólne",
    paragraphs: [
      "Niniejsza Polityka prywatności określa zasady przetwarzania i ochrony danych osobowych użytkowników strony internetowej halaradosc.pl, osób kontaktujących się z Halą Radość, klientów korzystających z oferty wynajmu przestrzeni oraz uczestników wydarzeń odbywających się na terenie obiektu.",
      "Dane osobowe przetwarzane są zgodnie z obowiązującymi przepisami prawa, w szczególności z Rozporządzeniem Parlamentu Europejskiego i Rady (UE) 2016/679 z dnia 27 kwietnia 2016 r. (RODO).",
    ],
  },
  {
    id: "2",
    title: "2. Administrator danych osobowych",
    paragraphs: [
      "Administratorem danych osobowych jest:\nPozytywy Sp. z o.o.\nul. Menonitów 2A\n80-806 Gdańsk\nKRS: 0000748133\nNIP: 5833321363\nREGON: 381270431",
      "Administrator nie wyznaczył inspektora ochrony danych. We wszystkich sprawach dotyczących przetwarzania i ochrony danych osobowych oraz realizacji praw wynikających z RODO można kontaktować się bezpośrednio z administratorem pod adresem e-mail: kontakt@halaradosc.pl.",
    ],
  },
  {
    id: "3",
    title: "3. Zakres przetwarzanych danych osobowych",
    paragraphs: [
      "Administrator przetwarza dane osobowe przekazywane za pośrednictwem formularzy dostępnych na stronie internetowej, poczty elektronicznej, kontaktu telefonicznego oraz w związku z zawieraniem i realizacją umów.",
      "Formularz zapytania o wynajem przestrzeni obejmuje następujące dane:\nDane obowiązkowe:\nImię i nazwisko;\nAdres e-mail;\nNumer telefonu;\nRodzaj planowanego wydarzenia;\nPrzewidywana liczba uczestników;\nWybrane przestrzenie;\nPlanowany termin wydarzenia.\nDane opcjonalne:\nNazwa firmy lub organizacji;\nInformacje dotyczące dodatkowych usług;\nUwagi oraz inne informacje dobrowolnie przekazane przez użytkownika.",
      "Podanie danych jest dobrowolne, jednak uzupełnienie pól obowiązkowych jest niezbędne do przesłania formularza i obsługi zapytania za jego pośrednictwem.",
      "W przypadku zawarcia umowy zakres przetwarzanych danych może zostać rozszerzony o informacje niezbędne do jej realizacji, wystawienia faktur oraz dokonania rozliczeń. Podanie danych wymaganych do zawarcia umowy lub wynikających z przepisów prawa może być konieczne do realizacji usługi.",
    ],
  },
  {
    id: "4",
    title: "4. Cele i podstawy prawne przetwarzania danych",
    paragraphs: [
      "Dane osobowe przetwarzane są w następujących celach:\nObsługa zapytań dotyczących wynajmu i przygotowywanie indywidualnych ofert;\nKontakt z klientami oraz przedstawicielami firm i organizacji;\nUstalanie szczegółów organizacyjnych i technicznych wydarzeń;\nZawieranie i realizacja umów;\nProwadzenie dokumentacji księgowej i podatkowej;\nUtrzymywanie relacji biznesowych z dotychczasowymi klientami;\nRozpatrywanie reklamacji, dochodzenie roszczeń oraz obrona przed roszczeniami;\nZapewnienie bezpieczeństwa osób, obiektu i mienia;\nDokumentowanie wydarzeń oraz promocja działalności Hali Radość.",
      "Podstawą prawną przetwarzania danych osobowych jest:\nArt. 6 ust. 1 lit. a RODO – zgoda osoby, której dane dotyczą, w przypadkach, w których przetwarzanie odbywa się na podstawie zgody.\nArt. 6 ust. 1 lit. b RODO – podjęcie działań przed zawarciem umowy na żądanie osoby zainteresowanej oraz realizacja umowy, której stroną jest ta osoba.\nArt. 6 ust. 1 lit. c RODO – realizacja obowiązków prawnych administratora, w szczególności obowiązków księgowych i podatkowych.\nArt. 6 ust. 1 lit. f RODO – prawnie uzasadniony interes administratora, obejmujący obsługę kontaktów biznesowych, utrzymywanie relacji z klientami, ochronę interesów prawnych, dokumentowanie i promocję działalności oraz zapewnienie bezpieczeństwa.",
      "Administrator obecnie nie prowadzi newslettera ani nie wykorzystuje danych przekazanych w formularzu do wysyłania niezamówionych informacji marketingowych.",
    ],
  },
  {
    id: "5",
    title: "5. Okres przechowywania danych osobowych",
    paragraphs: [
      "Dane osobowe przechowywane są przez okres niezbędny do realizacji celów, dla których zostały zebrane.",
      "Dane związane z zapytaniami, które nie zakończyły się zawarciem umowy – przez 12 miesięcy od zakończenia korespondencji.\nDane w bazie dotychczasowych klientów – przez 12 miesięcy od zakończenia współpracy.",
      "Dane związane z zawarciem i realizacją umowy – przez okres jej obowiązywania, a następnie przez okres wynikający z obowiązujących przepisów prawa oraz terminów przedawnienia ewentualnych roszczeń.\nDokumentacja księgowa i podatkowa – przez okres wymagany obowiązującymi przepisami prawa.\nArchiwalna dokumentacja fotograficzna i filmowa – przez okres do 36 miesięcy od daty wydarzenia. Zasady dalszej publikacji materiałów określone są w punkcie 9 niniejszej Polityki prywatności.\nNagrania z monitoringu – przez okres nieprzekraczający 21 dni, z wyjątkiem sytuacji wymagających dalszego zabezpieczenia materiału dowodowego.\nDane przetwarzane na podstawie zgody – do czasu jej wycofania lub ustania celu przetwarzania, chyba że istnieje odrębna podstawa prawna dalszego przechowywania danych.\nDokumentacja związana z obsługą zapytań i realizacją umów archiwizowana jest w formie elektronicznej.",
    ],
  },
  {
    id: "6",
    title: "6. Odbiorcy danych osobowych",
    paragraphs: [
      "Dostęp do danych osobowych mają osoby upoważnione przez administratora, w szczególności osoby odpowiedzialne za zarządzanie Halą Radość, obsługę klientów oraz administrację techniczną strony internetowej.",
      "Dane mogą być również przetwarzane przez podmioty świadczące usługi na rzecz administratora, w zakresie niezbędnym do realizacji tych usług, w szczególności:\nDostawcę usług hostingowych – dhosting.pl;\nDostawcę usług poczty elektronicznej – dpoczta.pl;\nPodmioty świadczące usługi informatyczne;\nPodmioty świadczące usługi księgowe i prawne, jeżeli jest to niezbędne;\nOperatorów serwisów społecznościowych, w przypadku publikacji dokumentacji fotograficznej i filmowej;\nOrgany publiczne uprawnione do otrzymania danych na podstawie obowiązujących przepisów prawa.",
      "Materiały fotograficzne i filmowe opublikowane na stronie internetowej lub w mediach społecznościowych mogą być dostępne publicznie.",
      "Administrator nie sprzedaje danych osobowych ani nie udostępnia ich osobom nieuprawnionym.",
    ],
  },
  {
    id: "7",
    title: "7. Bezpieczeństwo danych osobowych",
    paragraphs: [
      "Administrator stosuje środki techniczne i organizacyjne mające na celu ochronę danych osobowych przed nieuprawnionym dostępem, utratą, zmianą, ujawnieniem lub zniszczeniem.",
      "Dane przechowywane są w wykorzystywanej przez administratora infrastrukturze informatycznej oraz na elektronicznych nośnikach danych.",
      "Dostęp do danych ograniczony jest do osób posiadających odpowiednie upoważnienia.",
    ],
  },
  {
    id: "8",
    title: "8. Prawa osób, których dane dotyczą",
    paragraphs: [
      "Każdej osobie, której dane osobowe są przetwarzane, przysługują, na zasadach określonych w RODO, następujące prawa:\nPrawo dostępu do danych osobowych i otrzymania ich kopii;\nPrawo do sprostowania danych;\nPrawo do usunięcia danych;\nPrawo do ograniczenia przetwarzania;\nPrawo do przenoszenia danych;\nPrawo do wniesienia sprzeciwu wobec przetwarzania opartego na prawnie uzasadnionym interesie administratora;\nPrawo do wycofania zgody, jeżeli przetwarzanie odbywa się na jej podstawie.",
      "Wycofanie zgody nie wpływa na zgodność z prawem przetwarzania dokonanego przed jej wycofaniem.",
      "W celu realizacji powyższych praw należy skontaktować się z administratorem pod adresem kontakt@halaradosc.pl.",
      "Osoba, która uważa, że jej dane osobowe przetwarzane są niezgodnie z obowiązującymi przepisami, ma prawo wniesienia skargi do Prezesa Urzędu Ochrony Danych Osobowych (uodo.gov.pl).",
    ],
  },
  {
    id: "9",
    title: "9. Dokumentacja fotograficzna i filmowa wydarzeń",
    paragraphs: [
      "Podczas wydarzeń odbywających się w Hali Radość może być wykonywana dokumentacja fotograficzna i filmowa. Administrator może również otrzymywać materiały od organizatorów wydarzeń oraz współpracujących z nimi fotografów i realizatorów.",
      "Materiały mogą być wykorzystywane w celach dokumentacyjnych, informacyjnych i promocyjnych, w szczególności poprzez publikację na stronie internetowej Hali Radość oraz w jej mediach społecznościowych.",
      "W przypadku materiałów, na których wizerunek uczestnika stanowi jedynie szczegół większej całości, takiej jak zgromadzenie lub publiczne wydarzenie, publikacja może odbywać się bez odrębnego zezwolenia na rozpowszechnianie wizerunku, zgodnie z art. 81 ust. 2 pkt 2 ustawy o prawie autorskim i prawach pokrewnych.",
      "Podstawą przetwarzania danych osobowych w takim przypadku może być prawnie uzasadniony interes administratora, po uwzględnieniu praw i interesów osób przedstawionych na materiałach.",
      "W przypadkach, w których wymagane jest indywidualne zezwolenie na rozpowszechnianie wizerunku, administrator uzyskuje odpowiednią zgodę.",
      "Ochrona wizerunku osób małoletnich\nAdministrator przykłada szczególną wagę do ochrony prywatności dzieci. Materiały umożliwiające identyfikację osoby małoletniej publikowane są wyłącznie po uzyskaniu odpowiedniej zgody rodzica lub opiekuna prawnego, z poszanowaniem praw i dobra dziecka.",
      "Okres przechowywania i publikacji materiałów\nArchiwalna dokumentacja fotograficzna i filmowa przechowywana jest przez okres do 36 miesięcy od daty wydarzenia.\nMateriały opublikowane na stronie internetowej oraz w mediach społecznościowych mogą pozostawać dostępne publicznie bez z góry określonego terminu zakończenia publikacji, tak długo, jak jest to uzasadnione celem ich wykorzystania i istnieje odpowiednia podstawa prawna przetwarzania.\nOsoby chcące zgłosić sprzeciw wobec przetwarzania swojego wizerunku, wycofać udzieloną zgodę lub złożyć wniosek o usunięcie materiałów mogą skontaktować się z administratorem pod adresem kontakt@halaradosc.pl.",
    ],
  },
  {
    id: "10",
    title: "10. Monitoring wizyjny",
    paragraphs: [
      "Na terenie Hali Radość funkcjonuje monitoring, którego administratorem jest Pozytywy Sp. z o.o.",
      "Celem prowadzenia monitoringu jest zapewnienie bezpieczeństwa osób przebywających na terenie obiektu, ochrona mienia oraz możliwość ustalenia okoliczności ewentualnych incydentów.",
      "Podstawą prawną przetwarzania danych w zakresie monitoringu wizyjnego jest prawnie uzasadniony interes administratora, zgodnie z art. 6 ust. 1 lit. f RODO.",
      "Nagrania przechowywane są przez okres nieprzekraczający 21 dni. Jeżeli stanowią materiał dowodowy, okres ich przechowywania może zostać przedłużony do czasu ustania potrzeby ich zabezpieczenia.",
      "Dostęp do nagrań posiadają wyłącznie osoby upoważnione przez administratora oraz podmioty uprawnione na podstawie obowiązujących przepisów prawa.",
    ],
  },
  {
    id: "11",
    title: "11. System parkingowy",
    paragraphs: [
      "System rejestracji pojazdów wykorzystywany na potrzeby korzystania z parkingu obsługiwany jest przez EuroPark Sp. z o.o., będący samodzielnym administratorem danych osobowych przetwarzanych w ramach tego systemu.",
      "W celu skorzystania z uprawnień parkingowych uczestnicy wydarzeń mogą zarejestrować numer rejestracyjny pojazdu za pośrednictwem tabletu znajdującego się w Hali Radość.",
      "Pozytywy Sp. z o.o. nie ma dostępu do danych wprowadzanych przez użytkowników do systemu parkingowego.",
      "Szczegółowe informacje dotyczące przetwarzania danych osobowych w ramach systemu parkingowego oraz realizacji praw osób, których dane dotyczą, dostępne są u operatora parkingu.",
    ],
  },
  {
    id: "12",
    title: "12. Zautomatyzowane podejmowanie decyzji i profilowanie",
    paragraphs: [
      "Dane osobowe przekazywane za pośrednictwem formularza dostępnego na stronie internetowej nie są wykorzystywane do zautomatyzowanego podejmowania decyzji, w tym profilowania.",
      "Formularz służy wyłącznie do zebrania informacji dotyczących planowanego wydarzenia. Każde zapytanie rozpatrywane jest indywidualnie przez osoby odpowiedzialne za obsługę klientów Hali Radość.",
    ],
  },
  {
    id: "15",
    title: "15. Zmiany Polityki prywatności",
    paragraphs: [
      "Administrator może aktualizować niniejszą Politykę prywatności w związku ze zmianami obowiązujących przepisów prawa, rozwojem funkcjonalności strony internetowej lub zmianami sposobu przetwarzania danych osobowych.",
      "Aktualna wersja Polityki prywatności dostępna jest na stronie halaradosc.pl.",
    ],
  },
];

export const privacySectionsEn: PrivacySection[] = [
  {
    id: "1",
    title: "1. General information",
    paragraphs: [
      "This Privacy Policy sets out the rules for processing and protecting personal data of users of the halaradosc.pl website, people contacting Hala Radość, clients using the venue hire offer, and participants of events held on the premises.",
      "Personal data are processed in accordance with applicable law, in particular Regulation (EU) 2016/679 of the European Parliament and of the Council of 27 April 2016 (GDPR).",
    ],
  },
  {
    id: "2",
    title: "2. Data controller",
    paragraphs: [
      "The controller of personal data is:\nPozytywy Sp. z o.o.\nul. Menonitów 2A\n80-806 Gdańsk\nKRS: 0000748133\nNIP: 5833321363\nREGON: 381270431",
      "The controller has not appointed a data protection officer. For all matters concerning the processing and protection of personal data and the exercise of rights under the GDPR, you may contact the controller directly at: kontakt@halaradosc.pl.",
    ],
  },
  {
    id: "3",
    title: "3. Scope of personal data processed",
    paragraphs: [
      "The controller processes personal data provided via forms on the website, email, telephone contact, and in connection with concluding and performing contracts.",
      "The venue hire inquiry form covers the following data:\nRequired data:\nFull name;\nEmail address;\nPhone number;\nType of planned event;\nExpected number of participants;\nSelected spaces;\nPlanned event date.\nOptional data:\nCompany or organisation name;\nInformation about additional services;\nNotes and other information voluntarily provided by the user.",
      "Providing data is voluntary, but completing required fields is necessary to submit the form and handle the inquiry through it.",
      "If a contract is concluded, the scope of processed data may be extended with information needed to perform it, issue invoices, and settle accounts. Providing data required to conclude a contract or arising from law may be necessary to deliver the service.",
    ],
  },
  {
    id: "4",
    title: "4. Purposes and legal bases for processing",
    paragraphs: [
      "Personal data are processed for the following purposes:\nHandling venue hire inquiries and preparing individual offers;\nContact with clients and representatives of companies and organisations;\nAgreeing organisational and technical event details;\nConcluding and performing contracts;\nKeeping accounting and tax records;\nMaintaining business relationships with existing clients;\nHandling complaints, pursuing claims, and defending against claims;\nEnsuring the safety of people, the venue, and property;\nDocumenting events and promoting Hala Radość’s activities.",
      "The legal bases for processing personal data are:\nArticle 6(1)(a) GDPR – consent of the data subject, where processing is based on consent.\nArticle 6(1)(b) GDPR – steps taken at the request of the data subject prior to entering into a contract, and performance of a contract to which the data subject is a party.\nArticle 6(1)(c) GDPR – compliance with the controller’s legal obligations, in particular accounting and tax obligations.\nArticle 6(1)(f) GDPR – the controller’s legitimate interests, including handling business contacts, maintaining client relationships, protecting legal interests, documenting and promoting activities, and ensuring security.",
      "The controller does not currently run a newsletter and does not use data from the form to send unsolicited marketing.",
    ],
  },
  {
    id: "5",
    title: "5. Retention period",
    paragraphs: [
      "Personal data are stored for as long as needed to fulfil the purposes for which they were collected.",
      "Data related to inquiries that did not result in a contract – for 12 months after correspondence ends.\nData in the existing-client base – for 12 months after cooperation ends.",
      "Data related to concluding and performing a contract – for the term of the contract, then for periods required by law and limitation periods for potential claims.\nAccounting and tax records – for periods required by applicable law.\nArchival photo and video documentation – for up to 36 months from the event date. Further publication rules are set out in section 9 of this Privacy Policy.\nCCTV recordings – for no more than 21 days, except where further securing of evidence is required.\nData processed on the basis of consent – until consent is withdrawn or the processing purpose ceases, unless another legal basis for further storage applies.\nDocumentation related to handling inquiries and performing contracts is archived electronically.",
    ],
  },
  {
    id: "6",
    title: "6. Recipients of personal data",
    paragraphs: [
      "Access to personal data is granted to persons authorised by the controller, in particular those responsible for managing Hala Radość, client service, and technical administration of the website.",
      "Data may also be processed by entities providing services to the controller, to the extent necessary to deliver those services, in particular:\nHosting provider – dhosting.pl;\nEmail service provider – dpoczta.pl;\nIT service providers;\nAccounting and legal service providers, where necessary;\nSocial media operators, where photo and video documentation is published;\nPublic authorities entitled to receive data under applicable law.",
      "Photo and video materials published on the website or on social media may be publicly available.",
      "The controller does not sell personal data or disclose them to unauthorised persons.",
    ],
  },
  {
    id: "7",
    title: "7. Security of personal data",
    paragraphs: [
      "The controller applies technical and organisational measures to protect personal data against unauthorised access, loss, alteration, disclosure, or destruction.",
      "Data are stored in the IT infrastructure used by the controller and on electronic data carriers.",
      "Access to data is limited to persons with appropriate authorisations.",
    ],
  },
  {
    id: "8",
    title: "8. Rights of data subjects",
    paragraphs: [
      "Every person whose personal data are processed has, under the GDPR, the following rights:\nRight of access to personal data and to receive a copy;\nRight to rectification;\nRight to erasure;\nRight to restriction of processing;\nRight to data portability;\nRight to object to processing based on the controller’s legitimate interest;\nRight to withdraw consent, where processing is based on consent.",
      "Withdrawing consent does not affect the lawfulness of processing carried out before withdrawal.",
      "To exercise these rights, contact the controller at kontakt@halaradosc.pl.",
      "Anyone who believes their personal data are processed unlawfully has the right to lodge a complaint with the President of the Personal Data Protection Office (uodo.gov.pl).",
    ],
  },
  {
    id: "9",
    title: "9. Photo and video documentation of events",
    paragraphs: [
      "During events at Hala Radość, photo and video documentation may be created. The controller may also receive materials from event organisers and cooperating photographers and producers.",
      "Materials may be used for documentary, informational, and promotional purposes, in particular by publishing them on the Hala Radość website and social media.",
      "Where a participant’s likeness is only a detail of a larger whole, such as a gathering or public event, publication may take place without a separate permission to disseminate the likeness, under Article 81(2)(2) of the Polish Copyright and Related Rights Act.",
      "In such cases, the legal basis for processing personal data may be the controller’s legitimate interest, taking into account the rights and interests of people shown in the materials.",
      "Where individual permission to disseminate a likeness is required, the controller obtains the appropriate consent.",
      "Protection of minors’ likeness\nThe controller pays particular attention to children’s privacy. Materials that enable identification of a minor are published only after obtaining appropriate consent from a parent or legal guardian, with respect for the child’s rights and wellbeing.",
      "Retention and publication period\nArchival photo and video documentation is stored for up to 36 months from the event date.\nMaterials published on the website and social media may remain publicly available without a fixed end date, for as long as justified by their purpose and an appropriate legal basis for processing exists.\nAnyone wishing to object to processing of their likeness, withdraw consent, or request removal of materials may contact the controller at kontakt@halaradosc.pl.",
    ],
  },
  {
    id: "10",
    title: "10. CCTV monitoring",
    paragraphs: [
      "CCTV operates on the Hala Radość premises; its controller is Pozytywy Sp. z o.o.",
      "The purpose of monitoring is to ensure the safety of people on site, protect property, and enable establishment of the circumstances of any incidents.",
      "The legal basis for processing CCTV data is the controller’s legitimate interest under Article 6(1)(f) GDPR.",
      "Recordings are stored for no more than 21 days. If they constitute evidence, retention may be extended until the need to secure them ceases.",
      "Access to recordings is limited to persons authorised by the controller and entities entitled under applicable law.",
    ],
  },
  {
    id: "11",
    title: "11. Parking system",
    paragraphs: [
      "The vehicle registration system used for parking is operated by EuroPark Sp. z o.o., which is an independent controller of personal data processed in that system.",
      "To use parking privileges, event participants may register a vehicle registration number via a tablet located at Hala Radość.",
      "Pozytywy Sp. z o.o. does not have access to data entered by users into the parking system.",
      "Detailed information on personal data processing in the parking system and on exercising data-subject rights is available from the parking operator.",
    ],
  },
  {
    id: "12",
    title: "12. Automated decision-making and profiling",
    paragraphs: [
      "Personal data submitted via the website form are not used for automated decision-making, including profiling.",
      "The form is used solely to collect information about the planned event. Each inquiry is reviewed individually by people responsible for Hala Radość client service.",
    ],
  },
  {
    id: "15",
    title: "15. Changes to the Privacy Policy",
    paragraphs: [
      "The controller may update this Privacy Policy in connection with changes in applicable law, website features, or the way personal data are processed.",
      "The current version of the Privacy Policy is available at halaradosc.pl.",
    ],
  },
];
