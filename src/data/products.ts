import type { ImageAssetPath } from "./imageAssets";
import type { ProductCategory } from "./productCategories";

export type { ProductCategory } from "./productCategories";

export interface ProductPackaging {
  netQuantity: number;
  unit: "g" | "ml";
  priceGrosze: number;
}

export interface ProductDescriptionSection {
  title: string;
  paragraphs: string[];
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  shortDescription: string;
  description: string;
  descriptionSections?: ProductDescriptionSection[];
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
const pierzga_koreczki = "/assets/pierzga_koreczki.png" as const;
const propolis_krople = "/assets/propolis_krople.png" as const;
const liofiliz_cytryna = "/assets/liofiliz_cytryna.png" as const;
const liofiliz_malina = "/assets/liofiliz_malina.png" as const;
const liofiliz_jablko = "/assets/liofiliz_jablko.png" as const;
const gryka = "/assets/gryka.png" as const;
const placeholderAlt = "Logo Pasieki 100% Natury";

export const isProductLogo = (product: Pick<Product, "image">) =>
  product.image === placeholderImage;

type ProductEntry = Omit<Product, "description" | "descriptionSections"> &
  (
    | { description: string; descriptionSections?: never }
    | { description?: never; descriptionSections: ProductDescriptionSection[] }
  );

const productEntries: ProductEntry[] = [
  {
    id: "spadziowy",
    name: "Miód spadziowy iglasty",
    category: "honey",
    shortDescription:
      "Ciemny miód ze spadzi drzew iglastych, o leśnym aromacie, subtelnej żywicznej nucie i umiarkowanej słodyczy.",
    descriptionSections: [
      {
        title: "Pochodzenie i smak",
        paragraphs: [
          "Pszczoły zbierają spadź z igieł i gałązek drzew iglastych. To słodka wydzielina owadów żywiących się sokiem roślinnym. Odmienny surowiec przekłada się na profil miodu: zwykle ciemną barwę, głęboki leśny aromat, umiarkowaną słodycz i żywiczny posmak.",
        ],
      },
      {
        title: "Skład miodów spadziowych",
        paragraphs: [
          "W porównaniu z miodami nektarowymi miody spadziowe zazwyczaj zawierają więcej składników mineralnych oraz oligosacharydów, takich jak melecytoza. W badanych polskich miodach spadziowych stwierdzano potas, magnez i wapń, a także związki fenolowe pochodzenia roślinnego. W próbkach miodu ze spadzi iglastej oznaczano również prolinę, jeden z aminokwasów, oraz aktywność α-amylazy, enzymu rozkładającego skrobię.",
          "Udział tych składników zależy od pochodzenia spadzi i zbioru. Również odcień miodu i intensywność żywicznej nuty mogą się zmieniać między partiami.",
        ],
      },
      {
        title: "Zastosowanie",
        paragraphs: [
          "Leśny aromat dobrze komponuje się z razowym pieczywem i dojrzewającym serem.",
        ],
      },
    ],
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
    descriptionSections: [
      {
        title: "Kwiaty i pora zbioru",
        paragraphs: [
          "Do miodu wielokwiatowego trafia nektar różnych roślin kwitnących w zasięgu lotu pszczół. Zmieniająca się w sezonie dostępność kwiatów sprawia, że wcześniejsze i późniejsze zbiory mogą mieć inny smak, barwę i aromat. Kwiatowy profil bywa od subtelnego po wyrazisty.",
        ],
      },
      {
        title: "Skład i konsystencja",
        paragraphs: [
          "Główne cukry miodu to glukoza i fruktoza. Oprócz nich i wody w miodach wielokwiatowych występują w mniejszych ilościach między innymi kwasy organiczne i składniki mineralne. Proporcje cukrów oraz ilość wody wpływają na tempo krystalizacji, dlatego partie różnią się także stopniem płynności i ziarnistością.",
        ],
      },
      {
        title: "Zastosowanie",
        paragraphs: [
          "Łagodniejsze zbiory dobrze sprawdzają się jako dodatek do herbaty lub owsianki.",
        ],
      },
    ],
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
    descriptionSections: [
      {
        title: "Pochodzenie i aromat",
        paragraphs: [
          "Miód lipowy powstaje głównie z nektaru kwiatów lipy. Jego zapach łączy intensywną nutę kwiatową z ziołową, a po początkowej słodyczy może pojawić się lekko ostry lub gorzkawy posmak.",
        ],
      },
      {
        title: "Skład i krystalizacja",
        paragraphs: [
          "Podstawę składu stanowią fruktoza i glukoza. W badanych próbkach miodów lipowych oznaczano także składniki mineralne, w tym potas i wapń, oraz związki fenolowe. Ich ilość zależy od pochodzenia i zbioru. W miarę naturalnej krystalizacji miód zwykle jaśnieje i może przybrać drobnoziarnistą konsystencję.",
        ],
      },
      {
        title: "Tradycyjne podanie",
        paragraphs: [
          "Miód lipowy tradycyjnie dodaje się do herbaty i naparów. Jego kwiatowo-ziołowy aromat dobrze współgra z cytryną.",
        ],
      },
    ],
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
    descriptionSections: [
      {
        title: "Pochodzenie i smak",
        paragraphs: [
          "Nektar kwiatów gryki daje miód o intensywnym aromacie i korzennym smaku z lekko piekącym finiszem. W stanie płynnym ma zwykle barwę od ciemnobursztynowej do brunatnej. Z czasem naturalnie krystalizuje i może nabrać ziarnistej konsystencji.",
        ],
      },
      {
        title: "Charakterystyczny skład",
        paragraphs: [
          "W próbkach polskich miodów gryczanych oznaczano związki fenolowe, między innymi kwas kawowy i pinocembrynę, która należy do flawonoidów. W badaniach tej odmiany stwierdzano też składniki mineralne, w tym potas, wapń i magnez. Zawartość tych związków i pierwiastków może się różnić między zbiorami.",
        ],
      },
      {
        title: "Zastosowanie",
        paragraphs: [
          "Wyrazisty smak miodu gryczanego dobrze współgra z korzennymi przyprawami w pierniku.",
        ],
      },
    ],
    details: [
      { label: "Pochodzenie", value: "Nektar kwiatów gryki" },
      { label: "Profil", value: "Zdecydowany i korzenny" },
    ],
    tags: ["gryczany", "intensywny", "ciemny"],
    image: gryka,
    imageAlt: placeholderAlt,
    packaging: { netQuantity: 1200, unit: "g", priceGrosze: 5000 },
  },
  {
    id: "nawlociowy",
    name: "Miód nawłociowy",
    category: "honey",
    shortDescription:
      "Późnoletni miód o kwiatowo-ziołowym aromacie i lekko kwaskowatym finiszu. Zwykle szybko krystalizuje.",
    descriptionSections: [
      {
        title: "Późnoletni pożytek",
        paragraphs: [
          "Nawłoć kwitnie pod koniec lata, gdy wiele innych roślin zakończyło już kwitnienie. Z jej nektaru powstaje miód o kwiatowo-ziołowym aromacie. Po słodyczy pojawia się delikatna kwaskowatość, a czasem lekka goryczka. Zwykle dość szybko krystalizuje, jaśnieje i staje się drobnoziarnisty.",
        ],
      },
      {
        title: "Związki fenolowe",
        paragraphs: [
          "W próbkach polskiego miodu nawłociowego wykrywano naturalnie występujące związki fenolowe, w tym kwas wanilinowy i kawowy oraz flawonoidy, takie jak pinocembryna. Profil tych związków zależy między innymi od składu pożytku i warunków zbioru.",
        ],
      },
      {
        title: "Zastosowanie",
        paragraphs: [
          "Lekko kwaskowaty finisz jest wyczuwalny po dodaniu miodu do jogurtu naturalnego.",
        ],
      },
    ],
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
    descriptionSections: [
      {
        title: "Pochodzenie i profil smakowy",
        paragraphs: [
          "Miód akacjowy pochodzi głównie z nektaru białych kwiatów robinii akacjowej (Robinia pseudoacacia). W postaci płynnej ma zwykle bardzo jasną, słomkową barwę. Jego łagodnej słodyczy towarzyszy subtelny kwiatowy zapach.",
        ],
      },
      {
        title: "Dlaczego długo pozostaje płynny",
        paragraphs: [
          "W miodzie akacjowym udział fruktozy jest zwykle wyraźnie większy niż udział glukozy. To głównie glukoza tworzy kryształy, dlatego przy takim stosunku cukrów miód akacjowy przeważnie krystalizuje wolniej niż wiele innych odmian. Tempo zależy również od warunków przechowywania.",
        ],
      },
      {
        title: "Zastosowanie",
        paragraphs: [
          "Płynną postacią miodu łatwo polać naleśniki lub owoce, zachowując na pierwszym planie ich smak.",
        ],
      },
    ],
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
    descriptionSections: [
      {
        title: "Jak pszczoły wytwarzają kit",
        paragraphs: [
          "Pszczoły zbierają lepkie żywice między innymi z pąków drzew i łączą je z woskiem. Powstałym w ten sposób kitem uszczelniają szczeliny ula i pokrywają wybrane powierzchnie wewnątrz gniazda.",
        ],
      },
      {
        title: "Skład i postać",
        paragraphs: [
          "Propolis zawiera żywice i wosk, a w badanych próbkach wykrywano również związki fenolowe, w tym flawonoidy. Skład zależy od roślin dostępnych pszczołom. Surowy kit ma postać nieregularnych bryłek albo okruchów o silnym, żywicznym zapachu i barwie od jasnego do ciemnego brązu. W chłodzie jest kruchy, a w cieple mięknie.",
        ],
      },
      {
        title: "Informacja o alergiach",
        paragraphs: ["Kontakt z propolisem może wywołać reakcję alergiczną."],
      },
    ],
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
    descriptionSections: [
      {
        title: "Płynna postać kitu pszczelego",
        paragraphs: [
          "Surowcem tej postaci produktu jest propolis, czyli kit wytwarzany przez pszczoły z żywic roślinnych i wosku. W katalogu jest dostępny również jako surowe, nieregularne bryłki.",
        ],
      },
      {
        title: "Informacje o produkcie",
        paragraphs: [
          "Skład, stężenie i przeznaczenie produktu potwierdzamy telefonicznie. Propolis może wywołać reakcję alergiczną.",
        ],
      },
    ],
    details: [
      { label: "Forma", value: "Płynna" },
      { label: "Charakter", value: "Produkt pszczeli" },
    ],
    tags: ["produkt pszczeli", "propolis", "krople"],
    image: propolis_krople,
    imageAlt: placeholderAlt,
    packaging: { netQuantity: 30, unit: "ml", priceGrosze: 3500 },
  },
  {
    id: "pierzga-w-koreczkach",
    name: "Pierzga pszczela w koreczkach",
    category: "bee-product",
    shortDescription:
      "Zwarte koreczki z komórek plastra, gdzie dojrzewa ubity przez pszczoły pyłek. Mają lekko kwaskowaty smak.",
    descriptionSections: [
      {
        title: "Dojrzewanie w plastrze",
        paragraphs: [
          "Pszczoły ubijają pyłek w komórkach plastra i łączą go z miodem. Podczas dojrzewania zachodzą procesy fermentacji z udziałem bakterii kwasu mlekowego. Powstała pierzga stanowi zapas pokarmu w ulu. Po wydobyciu zachowuje kształt komórek w postaci niewielkich, zwartych koreczków.",
        ],
      },
      {
        title: "Skład i smak",
        paragraphs: [
          "W pierzdze występują między innymi węglowodany, białka, tłuszcze i kwasy organiczne. Skład zależy od roślin, z których zebrano pyłek. Z tego samego powodu poszczególne zbiory mogą różnić się barwą i aromatem. W smaku zwykle wyczuwalna jest lekka kwaskowatość, czasem z żywiczną nutą.",
        ],
      },
    ],
    details: [
      { label: "Forma", value: "Koreczki z komórek plastra" },
      { label: "Charakter", value: "Żywiczny i lekko kwaskowaty" },
    ],
    tags: ["produkt pszczeli", "pierzga", "koreczki"],
    image: pierzga_koreczki,
    imageAlt: placeholderAlt,
  },
  {
    id: "pierzga-w-miodzie",
    name: "Pierzga w miodzie",
    category: "bee-product",
    shortDescription:
      "Słodycz miodu łagodzi kwaskowaty smak pierzgi, pozostawiając w tle jej charakterystyczną żywiczną nutę.",
    descriptionSections: [
      {
        title: "Dwa składniki",
        paragraphs: [
          "Bazę stanowi miód, w którym głównymi cukrami są fruktoza i glukoza. Pierzga to z kolei pyłek ubity przez pszczoły w komórkach plastra, połączony z miodem i dojrzewający w procesie fermentacji. W pierzdze naturalnie występują między innymi białka, węglowodany i kwasy organiczne.",
        ],
      },
      {
        title: "Smak i konsystencja",
        paragraphs: [
          "Miód łagodzi kwaskowatość pierzgi. Po początkowej słodyczy pozostaje delikatny, żywiczny posmak, a cząstki pierzgi nadają całości ziarnistość.",
        ],
      },
      {
        title: "Zastosowanie",
        paragraphs: [
          "Połączenie można wymieszać z jogurtem naturalnym. Jogurt uwydatnia lekko kwaskowaty smak i ziarnistość pierzgi.",
        ],
      },
    ],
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
    descriptionSections: [
      {
        title: "Od kwiatu do ula",
        paragraphs: [
          "Pszczoły zwilżają ziarna pyłku i zlepiają je w drobne grudki, które przenoszą do ula na tylnych odnóżach. Te obnóża w gotowym produkcie mają postać suchych granulek. Kolor, od jasnożółtego po pomarańczowy lub ciemniejszy, zależy od odwiedzanych roślin. Ich różnorodność przekłada się też na zapach i smak poszczególnych zbiorów.",
        ],
      },
      {
        title: "Naturalny skład",
        paragraphs: [
          "Ziarna pyłku zawierają węglowodany, białka i tłuszcze. Ich udział zależy od gatunków roślin, z których pszczoły zebrały pyłek.",
        ],
      },
      {
        title: "Zastosowanie",
        paragraphs: [
          "Suche granulki można dodać do musli lub jogurtu dla urozmaicenia konsystencji.",
        ],
      },
    ],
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
    descriptionSections: [
      {
        title: "Sposób powstawania",
        paragraphs: [
          "Malinowa nuta ziołomiodu pochodzi ze składnika malinowego obecnego w pożytku przetwarzanym przez pszczoły. W kremowanej kompozycji malinowej smak pochodzi natomiast z liofilizowanej maliny dodanej do gotowego miodu wielokwiatowego. Szczegółowy skład ziołomiodu potwierdzamy telefonicznie.",
        ],
      },
      {
        title: "Smak i podanie",
        paragraphs: [
          "W słodkim smaku ziołomiodu wyraźnie zaznacza się owocowa nuta malin. Jest wyczuwalna także po dodaniu do herbaty lub twarogu.",
        ],
      },
    ],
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
    descriptionSections: [
      {
        title: "Sposób powstawania",
        paragraphs: [
          "Ziołomiód powstaje, gdy pszczoły przetwarzają przygotowany pożytek z dodatkiem roślinnym. W tej odmianie za charakterystyczną ziołową nutę odpowiada składnik pokrzywowy. Szczegółowy skład potwierdzamy telefonicznie.",
        ],
      },
      {
        title: "Smak i podanie",
        paragraphs: [
          "Po początkowej słodyczy pozostaje wyczuwalny roślinny posmak pokrzywy. Dobrze komponuje się z aromatem naparu ziołowego.",
        ],
      },
    ],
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
    descriptionSections: [
      {
        title: "Dobór produktów i oprawy",
        paragraphs: [
          "Kosze komponujemy z dostępnych produktów pasieki, uwzględniając okoliczność i upodobania osoby obdarowywanej. Do zawartości dobieramy estetyczną oprawę odpowiednią na święta, jubileusz lub jako podziękowanie.",
        ],
      },
      {
        title: "Ustalenie szczegółów",
        paragraphs: [
          "Podczas rozmowy telefonicznej uzgadniamy z klientem wybór produktów, rozmiar i oprawę kosza. Na podstawie tych ustaleń podajemy cenę zestawu.",
        ],
      },
    ],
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
    name: "Miód kremowany z liofilizowanym jabłkiem i miętą",
    category: "flavored-honey",
    shortDescription:
      "Owocowa słodycz liofilizowanego jabłka i świeża nuta mięty na gładkiej bazie kremowanego miodu wielokwiatowego.",
    descriptionSections: [
      {
        title: "Baza i profil smakowy",
        paragraphs: [
          "Pierwszą nutą jest słodycz liofilizowanego jabłka. Mięta zostawia po niej świeży, ziołowy posmak. Bazą kompozycji jest kremowany miód wielokwiatowy. Podczas kremowania powstają drobne kryształy glukozy, które nadają miodowi gładką, łatwą do rozsmarowania konsystencję.",
        ],
      },
      {
        title: "Liofilizowane jabłko",
        paragraphs: [
          "Podczas liofilizacji lód z zamrożonego jabłka przechodzi bezpośrednio w parę pod obniżonym ciśnieniem. Suszenie w ten sposób pomaga zachować smak, zapach i barwę owocu.",
        ],
      },
      {
        title: "Zastosowanie",
        paragraphs: [
          "Kompozycję można rozsmarować na grzance lub wymieszać z jogurtem, któremu nada owocowo-ziołowy smak.",
        ],
      },
    ],
    details: [
      { label: "Baza", value: "Kremowany miód wielokwiatowy" },
      { label: "Profil", value: "Jabłkowy ze świeżą nutą mięty" },
    ],
    tags: ["jabłko", "mięta", "kremowa konsystencja"],
    image: liofiliz_jablko,
    imageAlt: placeholderAlt,
  },
  {
    id: "kremowany-cytryna",
    name: "Miód kremowany z liofilizowaną cytryną",
    category: "flavored-honey",
    shortDescription:
      "Gładka kompozycja, w której kwaskowatość i wyraźny zapach liofilizowanej cytryny przełamują słodycz miodu.",
    descriptionSections: [
      {
        title: "Cytrusowy smak i kremowa baza",
        paragraphs: [
          "Liofilizowana cytryna przełamuje słodycz kremowanego miodu wielokwiatowego wyraźnym cytrusowym aromatem i lekko kwaśnym finiszem. Drobne kryształy glukozy powstające podczas kremowania sprawiają, że baza pozostaje gładka i dobrze się rozsmarowuje.",
        ],
      },
      {
        title: "Jak powstaje dodatek cytrynowy",
        paragraphs: [
          "Cytrynę dodajemy w postaci liofilizowanej. W trakcie tego suszenia lód z zamrożonego owocu przechodzi bezpośrednio w parę pod obniżonym ciśnieniem, co pomaga zachować charakterystyczny aromat i barwę.",
        ],
      },
      {
        title: "Zastosowanie",
        paragraphs: [
          "Kompozycja nadaje herbacie wyraźną nutę cytrusową i dobrze komponuje się z naleśnikami.",
        ],
      },
    ],
    details: [
      { label: "Baza", value: "Kremowany miód wielokwiatowy" },
      { label: "Profil", value: "Cytrusowy i lekko kwaskowaty" },
    ],
    tags: ["cytryna", "cytrusowy aromat", "kremowa konsystencja"],
    image: liofiliz_cytryna,
    imageAlt: placeholderAlt,
  },
  {
    id: "kremowany-malina",
    name: "Miód kremowany z liofilizowaną maliną",
    category: "flavored-honey",
    shortDescription:
      "Wyraźny zapach i delikatna kwaskowatość liofilizowanej maliny w słodkiej, kremowej kompozycji na bazie miodu.",
    descriptionSections: [
      {
        title: "Malinowy smak i konsystencja",
        paragraphs: [
          "Liofilizowana malina wnosi wyraźny owocowy aromat i delikatną kwaskowatość do kremowanego miodu wielokwiatowego. Drobne kryształy glukozy w kremowanej bazie nadają kompozycji gładką konsystencję.",
        ],
      },
      {
        title: "Jak powstaje kompozycja",
        paragraphs: [
          "Maliny są suszone przez liofilizację. Pod obniżonym ciśnieniem lód z zamrożonego owocu przechodzi bezpośrednio w parę, co sprzyja zachowaniu smaku, aromatu i barwy. Tak przygotowane owoce trafiają do gotowej miodowej bazy. W ziołomiodzie malinowym składnik malinowy znajduje się już w pożytku przetwarzanym przez pszczoły.",
        ],
      },
      {
        title: "Zastosowanie",
        paragraphs: [
          "Owocową kompozycję można rozsmarować na grzance lub wymieszać z owsianką.",
        ],
      },
    ],
    details: [
      { label: "Baza", value: "Kremowany miód wielokwiatowy" },
      { label: "Profil", value: "Malinowy i lekko kwaskowaty" },
    ],
    tags: ["malina", "owocowy aromat", "kremowa konsystencja"],
    image: liofiliz_malina,
    imageAlt: placeholderAlt,
  },
];

export const products: Product[] = productEntries.map((product) =>
  product.descriptionSections
    ? {
        ...product,
        description: product.descriptionSections
          .flatMap(({ paragraphs }) => paragraphs)
          .join(" "),
      }
    : product,
);
