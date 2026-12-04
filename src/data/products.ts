import type { ImageAssetPath } from "./imageAssets";
import type { ProductCategory } from "./productCategories";

export type { ProductCategory } from "./productCategories";

export interface ProductPackaging {
  netQuantity: number;
  unit: "g" | "ml";
  priceGrosze: number;
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  shortDescription: string;
  description: string;
  image: ImageAssetPath;
  imageAlt: string;
  imagePosition?: string;
  tags: string[];
  details: { label: string; value: string }[];
  packaging?: ProductPackaging;
  priceOnRequest?: boolean;
}

const placeholderImage = "/assets/logo.png" as const;
const spadz = "/assets/spadz.png" as const;
const lipa = "/assets/lipa.png" as const;
const wielokwiat = "/assets/wielokwiat.png" as const;
const nawloc = "/assets/nawloc.png" as const;
const pylek = "/assets/pylek.png" as const;
const pierzga_miod = "/assets/pierzga_miod.png" as const;
const ziol_mailna = "/assets/ziol_mailna.png" as const;
const ziol_pokrzywa = "/assets/ziol_pokrzywa.png" as const;
const placeholderAlt = "Logo Pasieki 100% Natury";

export const isProductLogo = (product: Pick<Product, "image">) =>
  product.image === placeholderImage;

export const products: Product[] = [
  {
    id: "spadziowy",
    name: "Miód spadziowy iglasty",
    category: "honey",
    shortDescription:
      "Ciemny miód ze spadzi drzew iglastych, o leśnym aromacie, subtelnej żywicznej nucie i umiarkowanej słodyczy.",
    description:
      "Pszczoły zbierają spadź z igieł i gałązek drzew iglastych. To słodka substancja pozostawiana przez owady żywiące się sokiem roślinnym. Pochodzenie surowca odróżnia ten miód od odmian nektarowych i wpływa na jego smak. Zwykle ma ciemną barwę, głęboki leśny aromat i delikatną żywiczną nutę, która pozostaje wyczuwalna po pierwszej fali słodyczy. Odcień i intensywność smaku mogą się różnić między zbiorami. W kuchni warto zestawić go z razowym pieczywem lub dojrzewającym serem. Pasuje też do marynaty z musztardą, w której jego aromat pozostaje wyczuwalny obok ostrzejszych składników.",
    details: [
      { label: "Pochodzenie", value: "Spadź z drzew iglastych" },
      { label: "Profil", value: "Leśny i żywiczny" },
    ],
    tags: ["leśny", "żywiczny", "spadź iglasta"],
    image: spadz,
    imageAlt: "Słoik miodu spadziowego iglastego",
    imagePosition: "50% 48%",
    packaging: { netQuantity: 1200, unit: "g", priceGrosze: 7000 },
  },
  {
    id: "wielokwiatowy",
    name: "Miód wielokwiatowy",
    category: "honey",
    shortDescription:
      "Zwykle łagodny i kwiatowy. Jego barwa, zapach i konsystencja zmieniają się wraz z tym, co kwitnie w porze zbioru.",
    description:
      "W miodzie wielokwiatowym spotykają się nektary kilku gatunków roślin kwitnących w tym samym czasie. To, które kwiaty pszczoły znajdą w pobliżu pasieki w danym sezonie, wpływa na odcień miodu, jego aromat i tempo krystalizacji. Zwykle przeważają łagodne nuty kwiatowe, choć w jednym zbiorze mogą być subtelne, a w innym bardziej wyraźne. Za słodycz odpowiadają przede wszystkim naturalnie występujące w miodzie cukry, glukoza i fruktoza. Dzięki łagodnemu smakowi miód pasuje zarówno do herbaty, jak i do śniadania z owsianką, jogurtem lub pieczywem. Można nim również dosłodzić desery i domowe wypieki.",
    details: [
      { label: "Pochodzenie", value: "Nektar wielu roślin" },
      { label: "Profil", value: "Zmienny sezonowo" },
    ],
    tags: ["sezonowy", "kwiatowy", "różnorodny"],
    image: wielokwiat,
    imageAlt: "Słoik miodu wielokwiatowego",
    imagePosition: "50% 48%",
    packaging: { netQuantity: 1200, unit: "g", priceGrosze: 5000 },
  },

  {
    id: "lipowy",
    name: "Miód lipowy",
    category: "honey",
    shortDescription:
      "Nektar lipy daje mu mocny kwiatowo-ziołowy zapach i słodycz, po której może pojawić się lekko ostra nuta.",
    description:
      "Zapach kwiatów lipy jest wyczuwalny zaraz po otwarciu słoika i przechodzi w ziołową nutę. Miód z ich nektaru jest słodki, a w finiszu bywa lekko ostry lub gorzkawy. Barwa zależy od zbioru i zmienia się w miarę naturalnej krystalizacji. Gdy w miodzie tworzą się kryształki cukru, zwykle jaśnieje i może nabrać drobnoziarnistej konsystencji. W chłodniejsze dni tradycyjnie dodaje się go do herbaty i naparów, gdzie lipowy zapach dobrze komponuje się z cytryną. W kuchni pasuje również do twarogu, pieczonych gruszek i prostych sosów sałatkowych.",
    details: [
      { label: "Pochodzenie", value: "Nektar kwiatów lipy" },
      { label: "Profil", value: "Lipowy i lekko ziołowy" },
    ],
    tags: ["lipowy", "wyrazisty", "kwiatowy"],
    image: lipa,
    imageAlt: "Słoik miodu lipowego",
    imagePosition: "50% 46%",
    packaging: { netQuantity: 1200, unit: "g", priceGrosze: 5000 },
  },
  {
    id: "gryczany",
    name: "Miód gryczany",
    category: "honey",
    shortDescription:
      "Ciemnobursztynowy lub brunatny, o mocnym aromacie gryki i korzennym smaku z lekko piekącym finiszem.",
    description:
      "Miód gryczany powstaje z nektaru kwiatów gryki i należy do najbardziej wyrazistych odmian nektarowych. W płynnej postaci bywa ciemnobursztynowy albo brunatny. Z czasem naturalnie krystalizuje i może nabrać ziarnistej konsystencji. Ma intensywny zapach i korzenny smak, a po początkowej słodyczy zostawia na języku lekko piekącą nutę. To dobry wybór dla osób, które lubią, gdy smak miodu pozostaje na pierwszym planie. Jest wyraźnie wyczuwalny w czarnej herbacie i na kromce żytniego chleba. W pierniku dobrze współgra z przyprawami, a w sosie musztardowym równoważy ostrość i kwasowość.",
    details: [
      { label: "Pochodzenie", value: "Nektar kwiatów gryki" },
      { label: "Profil", value: "Zdecydowany i korzenny" },
    ],
    tags: ["gryczany", "intensywny", "ciemny"],
    image: placeholderImage,
    imageAlt: placeholderAlt,
    packaging: { netQuantity: 1200, unit: "g", priceGrosze: 5000 },
  },
  {
    id: "nawlociowy",
    name: "Miód nawłociowy",
    category: "honey",
    shortDescription:
      "Późnoletni miód o kwiatowo-ziołowym aromacie i lekko kwaskowatym finiszu. Zwykle szybko krystalizuje.",
    description:
      "Nawłoć kwitnie pod koniec lata i dostarcza pszczołom nektaru, gdy wiele roślin zakończyło już kwitnienie. Z tego późnego pożytku powstaje miód pachnący kwiatami i ziołami. Słodycz przechodzi w delikatną kwaskowatość, a w niektórych partiach w lekką goryczkę. To właśnie finisz odróżnia go od łagodniejszych miodów kwiatowych. Zwykle stosunkowo szybko krystalizuje i przybiera jaśniejszą, drobnoziarnistą postać. Jego aromat dobrze wypada w jogurcie naturalnym i w deserach z dojrzałymi owocami. Ziołowa nuta pasuje również do dressingu z oliwą i odrobiną octu oraz do herbaty, której smak ma pozostać lekko kwaskowaty.",
    details: [
      { label: "Pochodzenie", value: "Późnoletni pożytek nawłociowy" },
      { label: "Profil", value: "Kwiatowo-ziołowy" },
    ],
    tags: ["nawłociowy", "sezonowy", "kwiatowy"],
    image: nawloc,
    imageAlt: "Słoik miodu nawłociowego",
    imagePosition: "50% 46%",
    packaging: { netQuantity: 1200, unit: "g", priceGrosze: 5000 },
  },
  {
    id: "akacjowy",
    name: "Miód akacjowy",
    category: "honey",
    shortDescription:
      "Bardzo jasny miód o łagodnej słodyczy i subtelnym kwiatowym aromacie. Zwykle długo pozostaje płynny.",
    description:
      "Nazwa tego miodu pochodzi od robinii akacjowej, której kwiaty są jego głównym źródłem nektaru. W płynnej postaci zwykle ma bardzo jasną, słomkową barwę. Pachnie subtelnie kwiatowo, a po łagodnej słodyczy pozostawia delikatny finisz. Duży udział fruktozy w stosunku do glukozy sprzyja powolnej krystalizacji, dlatego miód akacjowy zazwyczaj dłużej pozostaje płynny niż wiele innych odmian. Łatwo polać nim naleśniki lub dodać go do jogurtu, owsianki czy deseru z owocami. Jego smak pozwala też dosłodzić herbatę i domowe napoje z zachowaniem aromatu pozostałych składników.",
    details: [
      { label: "Pochodzenie", value: "Nektar robinii akacjowej" },
      { label: "Profil", value: "Łagodny i kwiatowy" },
    ],
    tags: ["akacjowy", "łagodny", "jasny"],
    image: placeholderImage,
    imageAlt: placeholderAlt,
    packaging: { netQuantity: 1200, unit: "g", priceGrosze: 5000 },
  },
  {
    id: "propolis-surowy",
    name: "Propolis surowy",
    category: "bee-product",
    shortDescription:
      "Nieregularne kawałki kitu pszczelego o mocnym, żywicznym zapachu. Ich barwa zależy od źródła żywic.",
    description:
      "Kit pszczeli, czyli propolis, powstaje z lepkich substancji roślinnych, które pszczoły zbierają między innymi z pąków drzew i łączą z woskiem. W ulu wypełniają nim szczeliny i pokrywają niektóre powierzchnie. Surowy propolis ma postać nieregularnych bryłek lub okruchów o mocnym, żywicznym zapachu. Ich kolor, od jaśniejszych po ciemniejsze odcienie brązu, zależy od roślin, z których pochodzą żywice. W chłodzie kawałki bywają kruche, a w cieple miękną. W tej postaci propolis zachowuje strukturę kitu, podczas gdy przetworzone formy mogą być płynne. Propolis i inne produkty pszczele mogą wywoływać reakcje alergiczne.",
    details: [
      { label: "Forma", value: "Surowy kit pszczeli" },
      { label: "Charakter", value: "Żywiczny i wyrazisty" },
    ],
    tags: ["produkt pszczeli", "surowy", "żywiczny"],
    image: placeholderImage,
    imageAlt: placeholderAlt,
    packaging: { netQuantity: 50, unit: "g", priceGrosze: 4000 },
  },
  {
    id: "propolis-krople",
    name: "Propolis w kroplach",
    category: "bee-product",
    shortDescription:
      "Płynna postać żywicznego kitu pszczelego w opakowaniu 30 ml. Skład i przeznaczenie potwierdzamy telefonicznie.",
    description:
      "Propolis w kroplach to przetworzona, płynna postać kitu pszczelego. W ulu kit jest zwartą masą z substancji żywicznych zbieranych przez pszczoły. W katalogu oferujemy go także w surowej postaci, w nieregularnych kawałkach. Wersja w kroplach jest dostępna w opakowaniu o objętości netto 30 ml. Sama objętość opakowania opisuje ilość płynu, a o ilości propolisu w produkcie mówi jego stężenie. Szczegółowy skład, stężenie i przeznaczenie tej wersji potwierdzamy telefonicznie przed zakupem. W rozmowie można również zapytać o informacje podane na etykiecie.",
    details: [
      { label: "Forma", value: "Płynna" },
      { label: "Charakter", value: "Produkt pszczeli" },
    ],
    tags: ["produkt pszczeli", "propolis", "krople"],
    image: placeholderImage,
    imageAlt: placeholderAlt,
    packaging: { netQuantity: 30, unit: "ml", priceGrosze: 3500 },
  },
  {
    id: "pierzga-w-koreczkach",
    name: "Pierzga pszczela w koreczkach",
    category: "bee-product",
    shortDescription:
      "Zwarte koreczki z komórek plastra, gdzie dojrzewa ubity przez pszczoły pyłek. Mają lekko kwaskowaty smak.",
    description:
      "W ulu pszczoły ubijają zebrany pyłek w komórkach plastra i łączą go z miodem. Podczas przechowywania pyłek przechodzi naturalną fermentację. Tak powstaje pierzga, zapas pokarmu dla pszczół. Po wyjęciu z plastra zachowuje kształt komórek i tworzy niewielkie, zwarte koreczki. To inna postać niż sypkie granulki pyłku przynoszone do ula na odnóżach. Pierzga ma lekko kwaskowaty smak, w którym można wyczuć także żywiczną nutę. Koreczki mogą różnić się barwą, zapachem i intensywnością smaku, ponieważ ich skład zależy od tego, jakie rośliny pszczoły odwiedzały w czasie zbioru.",
    details: [
      { label: "Forma", value: "Koreczki z komórek plastra" },
      { label: "Charakter", value: "Żywiczny i lekko kwaskowaty" },
    ],
    tags: ["produkt pszczeli", "pierzga", "koreczki"],
    image: placeholderImage,
    imageAlt: placeholderAlt,
  },
  {
    id: "pierzga-w-miodzie",
    name: "Pierzga w miodzie",
    category: "bee-product",
    shortDescription:
      "Słodycz miodu łagodzi kwaskowaty smak pierzgi, pozostawiając w tle jej charakterystyczną żywiczną nutę.",
    description:
      "W tym połączeniu najpierw wyczuwa się słodycz miodu, a po chwili delikatną kwaskowatość i żywiczny posmak pierzgi. Pierzga powstaje w plastrze. Pszczoły ubijają w jego komórkach pyłek i łączą go z miodem, po czym pyłek dojrzewa w procesie naturalnej fermentacji. Po połączeniu z miodem pierzga nadaje całości bardziej ziarnistą konsystencję, a jej smak staje się łagodniejszy niż w postaci osobnych koreczków. To połączenie można wymieszać z jogurtem naturalnym, dodać do owsianki lub podać z twarogiem. Sprawdza się tam, gdzie oprócz słodyczy przydaje się lekko kwaskowaty akcent.",
    details: [
      { label: "Forma", value: "Pierzga połączona z miodem" },
      { label: "Charakter", value: "Słodki i lekko kwaskowaty" },
    ],
    tags: ["produkt pszczeli", "pierzga", "miód"],
    image: pierzga_miod,
    imageAlt: "Słoik pierzgi w miodzie",
    imagePosition: "50% 48%",
    packaging: { netQuantity: 400, unit: "g", priceGrosze: 5000 },
  },
  {
    id: "pylek-pszczeli",
    name: "Pyłek pszczeli",
    category: "bee-product",
    shortDescription:
      "Suche granulki pyłku kwiatowego w różnych odcieniach, o smaku i zapachu zależnych od odwiedzanych roślin.",
    description:
      "Podczas odwiedzania kwiatów pszczoły zbierają ziarna pyłku, zwilżają je i zlepiają w drobne grudki. Przynoszą je do ula na tylnych odnóżach. Tak powstają obnóża pyłkowe, widoczne w produkcie jako suche granulki. Jedne bywają jasnożółte, inne pomarańczowe lub ciemniejsze, zależnie od źródła botanicznego. Z tego samego powodu poszczególne zbiory różnią się zapachem i smakiem, od łagodnie kwiatowego po bardziej roślinny. W pyłku naturalnie występują między innymi węglowodany, białka i tłuszcze, których udział zależy od rośliny. Ziarnista postać dobrze pasuje do jogurtu, owsianki lub musli, gdzie urozmaica konsystencję potrawy.",
    details: [
      { label: "Forma", value: "Suche, ziarniste granulki" },
      { label: "Charakter", value: "Naturalnie zmienny roślinny" },
    ],
    tags: ["produkt pszczeli", "pyłek", "granulki"],
    image: pylek,
    imageAlt: "Słoik pyłku pszczelego",
    imagePosition: "50% 46%",
    packaging: { netQuantity: 500, unit: "g", priceGrosze: 5000 },
  },
  {
    id: "ziolomiod-malinowy",
    name: "Ziołomiód malinowy",
    category: "herbal-honey",
    shortDescription:
      "Słodki, z wyraźną nutą malin. Owocowy smak pasuje do herbaty, twarogu i prostych deserów.",
    description:
      "Malinowa nuta w tym ziołomiodzie pochodzi ze składnika malinowego przetwarzanego przez pszczoły. Słodki smak ma wyraźny owocowy akcent. Ziołomiód stanowi odrębny produkt od miodu nektarowego, który pszczoły wytwarzają z nektaru kwiatów, oraz od naszej kremowanej kompozycji, w której liofilizowana malina jest dodatkiem do miodu wielokwiatowego. W kuchni ziołomiód można dodać do herbaty, wymieszać z twarogiem lub wykorzystać do dosłodzenia deseru na bazie jogurtu. Łączy się też z pieczonym jabłkiem, nadając mu malinowy posmak. Dokładny skład ziołomiodu i dostępność danej partii potwierdzamy telefonicznie.",
    details: [
      { label: "Rodzaj", value: "Ziołomiód malinowy" },
      { label: "Profil", value: "Słodki i owocowy" },
    ],
    tags: ["ziołomiód", "malinowy", "owocowy"],
    image: ziol_mailna,
    imageAlt: "Słoik ziołomiodu malinowego",
    imagePosition: "50% 48%",
    packaging: { netQuantity: 1200, unit: "g", priceGrosze: 4000 },
  },
  {
    id: "ziolomiod-pokrzywowy",
    name: "Ziołomiód pokrzywowy",
    category: "herbal-honey",
    shortDescription:
      "Roślinna nuta pokrzywy przełamuje słodycz i zostawia ziołowy posmak, który dobrze komponuje się z naparami.",
    description:
      "W tym ziołomiodzie słodycz ustępuje miejsca wyraźnej roślinnej nucie. Jego ziołowy profil pochodzi ze składnika pokrzywowego przetwarzanego przez pszczoły. To odrębny rodzaj produktu od klasycznych miodów nektarowych, których smak kształtują przede wszystkim odwiedzane przez pszczoły kwiaty. Wśród ziołomiodów z naszej pasieki odmiana pokrzywowa wyróżnia się zwłaszcza smakiem pozostającym po przełknięciu. Dobrze pasuje do naparu ziołowego, twarogu i pieczywa, a w dressingu z cytryną dodaje słodyczy i roślinnego akcentu. Jeśli chcesz poznać dokładny skład ziołomiodu lub sprawdzić dostępność danej partii, skontaktuj się z nami telefonicznie.",
    details: [
      { label: "Rodzaj", value: "Ziołomiód pokrzywowy" },
      { label: "Profil", value: "Roślinny i ziołowy" },
    ],
    tags: ["ziołomiód", "pokrzywowy", "ziołowy"],
    image: ziol_pokrzywa,
    imageAlt: "Słoik ziołomiodu pokrzywowego",
    imagePosition: "50% 46%",
    packaging: { netQuantity: 1200, unit: "g", priceGrosze: 4000 },
  },
  {
    id: "kosze-prezentowe",
    name: "Kosze prezentowe",
    category: "other",
    shortDescription:
      "Zestawy z produktami naszej pasieki. Zawartość i oprawę dobieramy indywidualnie do okazji i gustu obdarowanej osoby.",
    description:
      "Kosze komponujemy z produktów naszej pasieki, dobierając zawartość do okazji i upodobań obdarowanej osoby. Możemy przygotować zestaw na urodziny, święta lub jako podziękowanie. Przy wyborze warto powiedzieć nam, czy osoba, która dostanie prezent, woli łagodne smaki, czy chętnie sięga po bardziej wyraziste produkty pszczele. To pomaga dobrać zawartość z aktualnej oferty. Dbamy też o estetyczne ułożenie produktów i oprawę odpowiednią do okazji. Szczegóły ustalamy telefonicznie. Podczas rozmowy uzgadniamy, co znajdzie się w koszu, jak duży będzie zestaw i jak możemy go przygotować.",
    details: [
      { label: "Rodzaj", value: "Zestaw prezentowy" },
      {
        label: "Personalizacja",
        value: "Możliwość indywidualnego doboru produktów",
      },
    ],
    tags: [
      "kosze prezentowe",
      "zestawy prezentowe",
      "miody na prezent",
      "prezent z pasieki",
    ],
    image: placeholderImage,
    imageAlt: placeholderAlt,
    priceOnRequest: true,
  },
  {
    id: "kremowany-jablko-mieta",
    name: "Kremowana kompozycja na bazie miodu wielokwiatowego z liofilizowanym jabłkiem i miętą",
    category: "flavored-honey",
    shortDescription:
      "Owocowa słodycz liofilizowanego jabłka i świeża nuta mięty na gładkiej bazie kremowanego miodu wielokwiatowego.",
    description:
      "Łagodna baza z kremowanego miodu wielokwiatowego nadaje tej kompozycji aksamitną konsystencję. W smaku na początku wyczuwa się słodycz jabłka, po której mięta zostawia świeżą nutę. Jabłko suszy się metodą liofilizacji. Woda z zamrożonego owocu jest usuwana pod obniżonym ciśnieniem, co pomaga zachować jego smak, zapach i barwę. Dzięki gładkiej konsystencji kompozycja łatwo rozsmarowuje się na pieczywie i naleśnikach. W jogurcie naturalnym lub deserze z twarogiem daje wyraźny owocowo-ziołowy akcent. Można też dodać ją do herbaty albo spróbować samej, by wyczuć, jak miętowy aromat zmienia smak jabłka.",
    details: [
      { label: "Baza", value: "Kremowany miód wielokwiatowy" },
      { label: "Profil", value: "Jabłkowy ze świeżą nutą mięty" },
    ],
    tags: ["jabłko", "mięta", "kremowa konsystencja"],
    image: placeholderImage,
    imageAlt: placeholderAlt,
  },
  {
    id: "kremowany-cytryna",
    name: "Kremowana kompozycja na bazie miodu wielokwiatowego z liofilizowaną cytryną",
    category: "flavored-honey",
    shortDescription:
      "Gładka kompozycja, w której kwaskowatość i wyraźny zapach liofilizowanej cytryny przełamują słodycz miodu.",
    description:
      "Cytryna nadaje tej kompozycji wyraźny zapach i przyjemnie kwaśny finisz. Jej smak równoważy łagodną słodycz kremowanego miodu wielokwiatowego, który odpowiada za gładką, łatwą do rozsmarowania konsystencję. Cytrynę dodajemy w postaci liofilizowanej. W tym sposobie suszenia lód z zamrożonego owocu przechodzi w parę pod obniżonym ciśnieniem, co sprzyja zachowaniu jego charakterystycznego aromatu i barwy. Kompozycja sprawdza się w herbacie i w domowych napojach, którym ma nadać cytrusową nutę. Do śniadania można podać ją z naleśnikami lub jogurtem, a w deserach wykorzystać do przełamania słodyczy kremu albo pieczonych owoców.",
    details: [
      { label: "Baza", value: "Kremowany miód wielokwiatowy" },
      { label: "Profil", value: "Cytrusowy i lekko kwaskowaty" },
    ],
    tags: ["cytryna", "cytrusowy aromat", "kremowa konsystencja"],
    image: placeholderImage,
    imageAlt: placeholderAlt,
  },
  {
    id: "kremowany-malina",
    name: "Kremowana kompozycja na bazie miodu wielokwiatowego z liofilizowaną maliną",
    category: "flavored-honey",
    shortDescription:
      "Wyraźny zapach i delikatna kwaskowatość liofilizowanej maliny w słodkiej, kremowej kompozycji na bazie miodu.",
    description:
      "W tej kompozycji liofilizowana malina wnosi wyraźny owocowy zapach i delikatną kwaskowatość, która równoważy słodycz kremowanego miodu wielokwiatowego. Podczas liofilizacji wodę usuwa się z zamrożonych malin pod obniżonym ciśnieniem. Takie suszenie pomaga zachować smak, aromat i charakterystyczną barwę owoców. To osobny produkt względem naszego ziołomiodu malinowego. Tutaj smak pochodzi z malin dodanych do gotowej miodowej bazy. Kremową kompozycję łatwo rozsmarować na grzance albo naleśniku, a w jogurcie i owsiance wystarczy ją wymieszać, by nadać im owocowy smak. Pasuje też do herbaty i deserów z twarogiem.",
    details: [
      { label: "Baza", value: "Kremowany miód wielokwiatowy" },
      { label: "Profil", value: "Malinowy i lekko kwaskowaty" },
    ],
    tags: ["malina", "owocowy aromat", "kremowa konsystencja"],
    image: placeholderImage,
    imageAlt: placeholderAlt,
  },
];
