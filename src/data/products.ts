import type { ImageAssetPath } from "./imageAssets";
import type { ProductCategory } from "./productCategories";

export type { ProductCategory } from "./productCategories";

export interface ProductPackaging {
  netQuantity: number;
  unit: "g" | "ml";
  priceGrosze: number;
}

export interface ProductCompositionRow {
  label: string;
  value: string;
}

export interface ProductContent {
  introduction: string[];
  traditionalUse?: string[];
  allergyWarning?: string;
  containsHoney?: boolean;
  composition?: {
    rows: ProductCompositionRow[];
    title?: string;
    headings?: [string, string];
  };
  culinaryUse?: string[];
  usage?: string;
  giftBasket?: {
    personalization: string[];
    occasions: string[];
    ordering: string;
  };
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  shortDescription: string;
  description: string;
  content: ProductContent;
  image: ImageAssetPath;
  imageAlt: string;
  imagePosition?: string;
  tags: string[];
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

type ProductEntry = Omit<Product, "description">;

const propolisAllergyWarning = "Propolis może wywoływać reakcje alergiczne.";
const beeProductAllergyWarning =
  "Produkty pszczele mogą wywoływać reakcje alergiczne.";

const productEntries: ProductEntry[] = [
  {
    id: "spadziowy",
    name: "Miód spadziowy iglasty",
    category: "honey",
    shortDescription:
      "Naturalna moc lasu. Ciemny, aromatyczny miód o głębokim smaku i charakterystycznej, żywicznej nucie.",
    content: {
      introduction: [
        "Miód spadziowy iglasty to wyjątkowy miód powstający ze spadzi zbieranej przez pszczoły z drzew iglastych, takich jak jodły i świerki. Jego podstawowym surowcem jest słodka wydzielina owadów żywiących się sokiem roślinnym.",
        "Pozyskiwany jest przede wszystkim w okresie letnim, a występowanie spadzi zależy od warunków pogodowych. Wyróżnia się ciemną barwą, głębokim leśnym aromatem, umiarkowaną słodyczą i delikatnie żywicznym posmakiem.",
      ],
      traditionalUse: [
        "Polecany jako dodatek do ciepłych napojów w okresie przeziębienia, szczególnie gdy dokucza kaszel.",
        "Miody spadziowe wyróżniają się charakterystycznym składem mineralnym oraz obecnością enzymów, aminokwasów i związków fenolowych.",
      ],
      composition: {
        rows: [
          {
            label: "Witaminy",
            value: "Witaminy z grupy B i witamina C",
          },
          {
            label: "Minerały",
            value: "Potas, magnez, wapń, żelazo, mangan",
          },
          {
            label: "Enzymy",
            value: "Amylaza, inwertaza, oksydaza glukozowa",
          },
          {
            label: "Aminokwasy",
            value: "Między innymi prolina",
          },
          {
            label: "Związki roślinne",
            value: "Flawonoidy i kwasy fenolowe",
          },
          {
            label: "Węglowodany",
            value: "Glukoza, fruktoza, melecytoza i inne oligosacharydy",
          },
        ],
      },
      culinaryUse: [
        "Herbaty i napary ziołowe.",
        "Razowe pieczywo i owsianki.",
        "Pierniki i domowe wypieki.",
        "Sery dojrzewające, sosy i marynaty.",
      ],
    },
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
      "Naturalna słodycz na co dzień. Łagodny, kwiatowy miód łączący aromaty wielu gatunków roślin.",
    content: {
      introduction: [
        "Miód wielokwiatowy powstaje z nektaru różnych roślin kwitnących w zasięgu lotu pszczół. Pozyskiwany jest od wiosny do późnego lata, zależnie od dostępnych pożytków.",
        "Charakteryzuje się przyjemnym, zazwyczaj łagodnym smakiem i kwiatowym aromatem. Jego barwa, konsystencja oraz intensywność smaku mogą różnić się między zbiorami, dzięki czemu każda pora sezonu nadaje mu nieco inny charakter.",
      ],
      traditionalUse: [
        "Polecany jako dodatek do diety w okresie przeziębienia i kaszlu.",
        "Zawarte w nim naturalne cukry dostarczają energii, również w okresach osłabienia organizmu.",
      ],
      composition: {
        rows: [
          {
            label: "Witaminy",
            value: "Witaminy z grupy B i witamina C",
          },
          {
            label: "Minerały",
            value: "Potas, wapń, magnez, żelazo",
          },
          {
            label: "Enzymy",
            value: "Amylaza, inwertaza, oksydaza glukozowa",
          },
          {
            label: "Aminokwasy",
            value: "Między innymi prolina",
          },
          {
            label: "Związki roślinne",
            value: "Flawonoidy i kwasy fenolowe",
          },
          {
            label: "Węglowodany",
            value: "Fruktoza i glukoza",
          },
        ],
      },
      culinaryUse: [
        "Herbata i domowe napoje.",
        "Kanapki, owsianki i jogurty.",
        "Naleśniki i gofry.",
        "Desery oraz wypieki.",
      ],
    },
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
      "Aromatyczna słodycz kwitnącej lipy, zamknięta w miodzie o intensywnym, kwiatowo-ziołowym smaku.",
    content: {
      introduction: [
        "Miód lipowy pozyskiwany jest z nektaru kwiatów lipy, która w Polsce kwitnie zazwyczaj w czerwcu i lipcu. To jedna z najbardziej aromatycznych odmian miodów nektarowych.",
        "Wyróżnia się intensywnym, kwiatowo-ziołowym zapachem i słodkim smakiem z delikatnie ostrą lub gorzkawą nutą. Podczas naturalnej krystalizacji może jaśnieć i nabierać drobnoziarnistej konsystencji.",
      ],
      traditionalUse: [
        "Polecany jako dodatek do ciepłych napojów podczas przeziębienia, szczególnie przy kaszlu i podrażnieniu gardła.",
        "Doskonale sprawdza się również w wieczornych naparach, podczas odpoczynku i wyciszenia.",
      ],
      composition: {
        rows: [
          {
            label: "Witaminy",
            value: "Witaminy z grupy B i witamina C",
          },
          {
            label: "Minerały",
            value: "Potas, wapń, magnez",
          },
          {
            label: "Enzymy",
            value: "Amylaza, inwertaza, oksydaza glukozowa",
          },
          {
            label: "Aminokwasy",
            value: "Prolina",
          },
          {
            label: "Związki roślinne",
            value: "Flawonoidy i kwasy fenolowe",
          },
          {
            label: "Węglowodany",
            value: "Glukoza i fruktoza",
          },
        ],
      },
      culinaryUse: [
        "Herbata z cytryną.",
        "Napary ziołowe.",
        "Pieczywo, naleśniki i owsianki.",
        "Desery i domowe wypieki.",
      ],
    },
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
      "Głęboki smak i wyrazisty charakter. Ciemny miód o intensywnym aromacie i lekko piekącej nucie.",
    content: {
      introduction: [
        "Miód gryczany pozyskiwany jest z nektaru kwiatów gryki, kwitnącej zazwyczaj latem, przede wszystkim w okresie od końca czerwca do sierpnia, zależnie od terminu siewu i pogody.",
        "Wyróżnia się ciemnobursztynową lub brunatną barwą, intensywnym zapachem oraz charakterystycznym, lekko ostrym smakiem. Jest doskonałym wyborem dla miłośników zdecydowanych i wyrazistych odmian miodu.",
      ],
      traditionalUse: [
        "Polecany jako urozmaicenie diety w okresach osłabienia i powrotu do sił. Naturalne cukry dostarczają energii.",
        "W poradnikach apiterapeutycznych wymieniany również w kontekście diety przy dolegliwościach układu krążenia. Charakteryzuje się obecnością flawonoidów i kwasów fenolowych.",
      ],
      composition: {
        rows: [
          {
            label: "Witaminy",
            value: "Witaminy z grupy B i witamina C",
          },
          {
            label: "Minerały",
            value: "Potas, magnez, wapń, żelazo",
          },
          {
            label: "Enzymy",
            value: "Amylaza, inwertaza",
          },
          {
            label: "Aminokwasy",
            value: "Między innymi prolina",
          },
          {
            label: "Związki roślinne",
            value: "Flawonoidy, kwas kawowy i inne kwasy fenolowe",
          },
          {
            label: "Węglowodany",
            value: "Fruktoza i glukoza",
          },
        ],
      },
      culinaryUse: [
        "Pierniki i wypieki korzenne.",
        "Ciemne pieczywo.",
        "Herbata.",
        "Sosy, marynaty i dania wytrawne.",
      ],
    },
    tags: ["gryczany", "intensywny", "ciemny"],
    image: gryka,
    imageAlt: "Słoik miodu gryczanego",
    packaging: { netQuantity: 1200, unit: "g", priceGrosze: 5000 },
  },
  {
    id: "nawlociowy",
    name: "Miód nawłociowy",
    category: "honey",
    shortDescription:
      "Wyjątkowy smak późnego lata. Aromatyczny miód o kwiatowo-ziołowym charakterze i delikatnej kwaskowatości.",
    content: {
      introduction: [
        "Miód nawłociowy powstaje z nektaru kwiatów nawłoci, która kwitnie przede wszystkim pod koniec lata i na początku jesieni. Jest jednym z późniejszych pożytków pszczelich, pojawiających się wtedy, gdy wiele innych roślin zakończyło już kwitnienie.",
        "Wyróżnia się przyjemnym, kwiatowo-ziołowym aromatem, delikatną kwaskowatością i stosunkowo szybką krystalizacją, podczas której uzyskuje jaśniejszą, często drobnoziarnistą konsystencję.",
      ],
      traditionalUse: [
        "W poradnikach apiterapeutycznych polecany jako dodatek do diety przy dolegliwościach układu moczowego.",
        "Wyróżnia się obecnością naturalnych związków roślinnych, w tym flawonoidów i kwasów fenolowych.",
      ],
      composition: {
        rows: [
          {
            label: "Witaminy",
            value: "Witaminy z grupy B i witamina C",
          },
          {
            label: "Minerały",
            value: "Potas, wapń i magnez – składniki spotykane w miodach",
          },
          {
            label: "Enzymy",
            value: "Amylaza, inwertaza",
          },
          {
            label: "Aminokwasy",
            value: "Prolina",
          },
          {
            label: "Związki roślinne",
            value: "Flawonoidy, kwas wanilinowy i kwas kawowy",
          },
          {
            label: "Węglowodany",
            value: "Glukoza i fruktoza",
          },
        ],
      },
      culinaryUse: [
        "Herbaty i napary.",
        "Jogurty naturalne.",
        "Owsianki i naleśniki.",
        "Desery owocowe.",
      ],
    },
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
      "Delikatna słodycz i subtelny aromat. Jasny, łagodny miód długo zachowujący płynną konsystencję.",
    content: {
      introduction: [
        "Miód akacjowy powstaje z nektaru białych kwiatów robinii akacjowej, kwitnącej zazwyczaj na przełomie maja i czerwca.",
        "Charakteryzuje się jasną, słomkową barwą, łagodnym smakiem i subtelnym kwiatowym aromatem. Dzięki charakterystycznym proporcjom fruktozy i glukozy krystalizuje wolniej niż wiele innych odmian miodu.",
      ],
      traditionalUse: [
        "W poradnikach apiterapeutycznych polecany jako dodatek do diety przy dolegliwościach układu pokarmowego.",
        "Dzięki delikatnemu smakowi i płynnej konsystencji sprawdza się również jako dodatek do napojów podczas przeziębienia i kaszlu.",
      ],
      composition: {
        rows: [
          {
            label: "Witaminy",
            value: "Witaminy z grupy B i witamina C",
          },
          {
            label: "Minerały",
            value: "Potas, wapń, magnez",
          },
          {
            label: "Enzymy",
            value: "Amylaza, inwertaza",
          },
          {
            label: "Aminokwasy",
            value: "Między innymi prolina",
          },
          {
            label: "Związki roślinne",
            value: "Naturalne związki fenolowe",
          },
          {
            label: "Węglowodany",
            value: "Fruktoza i glukoza, zazwyczaj z przewagą fruktozy",
          },
        ],
      },
      culinaryUse: [
        "Herbata i lemoniada.",
        "Naleśniki i gofry.",
        "Owoce i desery.",
        "Śniadania oraz domowe napoje.",
      ],
    },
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
      "Naturalny kit pszczeli o charakterystycznym, intensywnie żywicznym aromacie.",
    content: {
      introduction: [
        "Propolis, nazywany również kitem pszczelim, powstaje z żywic roślinnych zbieranych przez pszczoły i łączonych z woskiem. W ulu służy między innymi do uszczelniania szczelin i pokrywania wewnętrznych powierzchni.",
        "Surowy propolis występuje w postaci nieregularnych bryłek i okruchów. Wyróżnia się silnym, żywicznym zapachem i zmienną barwą. W niższych temperaturach staje się kruchy, natomiast w cieple mięknie.",
      ],
      allergyWarning: propolisAllergyWarning,
      composition: {
        title: "Składniki naturalne",
        rows: [
          {
            label: "Żywice",
            value: "Substancje pochodzenia roślinnego",
          },
          {
            label: "Wosk",
            value: "Naturalny wosk pszczeli",
          },
          {
            label: "Flawonoidy",
            value: "Związki zależne od pochodzenia botanicznego",
          },
          {
            label: "Kwasy fenolowe",
            value: "Między innymi pochodne kwasu kawowego",
          },
          {
            label: "Substancje aromatyczne",
            value: "Naturalne związki lotne",
          },
        ],
      },
      usage:
        "Surowy propolis jest produktem wymagającym odpowiedniego przygotowania do zamierzonego zastosowania. Szczegółowe przeznaczenie i sposób przygotowania należy potwierdzić bezpośrednio u producenta.",
    },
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
      "Płynna postać naturalnego kitu pszczelego w wygodnym opakowaniu o objętości 30 ml.",
    content: {
      introduction: [
        "Propolis w kroplach to płynna postać produktu otrzymywanego z kitu pszczelego, wytwarzanego przez pszczoły z żywic roślinnych i wosku.",
        "Szczegółowy skład, stężenie i przeznaczenie potwierdzamy bezpośrednio przed zakupem.",
      ],
      allergyWarning: propolisAllergyWarning,
      composition: {
        title: "Skład produktu",
        headings: ["Parametr", "Informacja"],
        rows: [
          {
            label: "Surowiec",
            value: "Propolis",
          },
          {
            label: "Forma",
            value: "Płynna",
          },
          {
            label: "Objętość netto",
            value: "30 ml",
          },
          {
            label: "Rozpuszczalnik",
            value: "Alkohol",
          },
        ],
      },
      usage:
        "Sposób wykorzystania produktu powinien być zgodny z jego rzeczywistym przeznaczeniem i informacjami przekazanymi przez producenta.",
    },
    tags: ["produkt pszczeli", "propolis", "krople"],
    image: propolis_krople,
    imageAlt: "Dwie buteleczki propolisu w kroplach",
    packaging: { netQuantity: 30, unit: "ml", priceGrosze: 3500 },
  },
  {
    id: "pierzga-w-koreczkach",
    name: "Pierzga pszczela w koreczkach",
    category: "bee-product",
    shortDescription:
      "Naturalny produkt pszczeli dojrzewający w komórkach plastra, o charakterystycznym, lekko kwaskowatym smaku.",
    content: {
      introduction: [
        "Pierzga powstaje z pyłku kwiatowego zbieranego przez pszczoły, ubijanego w komórkach plastra i łączonego z miodem. Podczas dojrzewania zachodzą naturalne procesy fermentacji.",
        "Po wydobyciu z plastra pierzga zachowuje charakterystyczny kształt niewielkich koreczków. Jej smak, aromat i barwa zależą od roślin, z których pszczoły pozyskiwały pyłek.",
      ],
      allergyWarning: beeProductAllergyWarning,
      containsHoney: true,
      composition: {
        rows: [
          {
            label: "Witaminy",
            value: "Witaminy z grupy B, C i E",
          },
          {
            label: "Minerały",
            value: "Potas, magnez, wapń, fosfor, żelazo",
          },
          {
            label: "Białka",
            value: "Białka i aminokwasy",
          },
          {
            label: "Tłuszcze",
            value: "Naturalne kwasy tłuszczowe",
          },
          {
            label: "Kwasy organiczne",
            value: "Między innymi kwas mlekowy",
          },
          {
            label: "Związki roślinne",
            value: "Flawonoidy i kwasy fenolowe",
          },
        ],
      },
      culinaryUse: [
        "Jogurty naturalne.",
        "Owsianki i musli.",
        "Koktajle.",
        "Połączenie z miodem.",
      ],
    },
    tags: ["produkt pszczeli", "pierzga", "koreczki"],
    image: pierzga_koreczki,
    imageAlt: "Słoiki pierzgi pszczelej i wysypane koreczki",
  },
  {
    id: "pierzga-w-miodzie",
    name: "Pierzga w miodzie",
    category: "bee-product",
    shortDescription:
      "Połączenie naturalnej słodyczy miodu z charakterystycznym, lekko kwaskowatym smakiem pierzgi.",
    content: {
      introduction: [
        "Pierzga w miodzie łączy dwa naturalne produkty pszczele. Miód stanowi słodką bazę, natomiast pierzga powstaje z pyłku dojrzewającego w komórkach plastra.",
        "Połączenie tych składników tworzy charakterystyczną kompozycję o słodko-kwaskowatym smaku, delikatnie żywicznej nucie oraz bardziej ziarnistej konsystencji.",
      ],
      allergyWarning: beeProductAllergyWarning,
      containsHoney: true,
      composition: {
        headings: ["Grupa", "Charakterystyka"],
        rows: [
          {
            label: "Witaminy",
            value: "Naturalnie występujące w pierzdze i miodzie",
          },
          {
            label: "Minerały",
            value: "Składniki mineralne obu produktów",
          },
          {
            label: "Białka i aminokwasy",
            value: "Pochodzące przede wszystkim z pierzgi",
          },
          {
            label: "Węglowodany",
            value: "Naturalne cukry miodowe",
          },
          {
            label: "Kwasy organiczne",
            value: "Obecne w miodzie i dojrzewającej pierzdze",
          },
          {
            label: "Związki roślinne",
            value: "Związki fenolowe pochodzenia botanicznego",
          },
        ],
      },
      culinaryUse: [
        "Jogurty i owsianki.",
        "Pieczywo i twaróg.",
        "Koktajle.",
        "Desery i śniadania.",
      ],
    },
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
      "Naturalne, kolorowe granulki pyłku kwiatowego zbieranego przez pszczoły z różnych gatunków roślin.",
    content: {
      introduction: [
        "Pyłek pszczeli powstaje z ziaren pyłku kwiatowego zbieranych przez pszczoły. Owady zwilżają je, formują niewielkie grudki i transportują do ula na tylnych odnóżach.",
        "Charakterystyczne granulki mogą przybierać różne odcienie żółci, pomarańczu i brązu. Ich barwa, zapach oraz smak zależą od roślin odwiedzanych przez pszczoły w okresie zbioru.",
      ],
      allergyWarning:
        "Pyłek pszczeli może wywoływać reakcje alergiczne, również ciężkie, szczególnie u osób uczulonych na pyłki roślin.",
      composition: {
        rows: [
          {
            label: "Witaminy",
            value: "Witaminy z grupy B, C i E",
          },
          {
            label: "Minerały",
            value: "Potas, magnez, wapń, fosfor, żelazo, cynk",
          },
          {
            label: "Białka",
            value: "Białka i aminokwasy",
          },
          {
            label: "Tłuszcze",
            value: "Naturalne kwasy tłuszczowe",
          },
          {
            label: "Węglowodany",
            value: "Naturalne cukry",
          },
          {
            label: "Związki roślinne",
            value: "Flawonoidy, kwasy fenolowe i karotenoidy",
          },
        ],
      },
      culinaryUse: [
        "Jogurty naturalne.",
        "Owsianki i musli.",
        "Koktajle owocowe.",
        "Połączenie z miodem.",
      ],
    },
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
      "Przyjemna słodycz połączona z wyraźnym, owocowym aromatem malin.",
    content: {
      introduction: [
        "Ziołomiód malinowy to produkt pszczeli o charakterystycznym, słodko-owocowym profilu. Jego malinowa nuta pochodzi ze składnika roślinnego obecnego w pożytku przetwarzanym przez pszczoły.",
        "Szczegółowy skład potwierdzamy bezpośrednio u producenta.",
      ],
      composition: {
        title: "Skład produktu",
        headings: ["Grupa", "Informacja"],
        rows: [
          {
            label: "Składnik roślinny",
            value: "Malinowy",
          },
          {
            label: "Węglowodany",
            value: "Cukry obecne w produkcie",
          },
        ],
      },
      culinaryUse: [
        "Herbaty i napary.",
        "Pieczywo oraz naleśniki.",
        "Jogurty i twarogi.",
        "Desery owocowe.",
      ],
    },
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
      "Charakterystyczna słodycz przełamana wyrazistą, roślinną i ziołową nutą pokrzywy.",
    content: {
      introduction: [
        "Ziołomiód pokrzywowy to produkt pszczeli powstający poprzez przetwarzanie przez pszczoły przygotowanego pożytku zawierającego składnik roślinny.",
        "Wyróżnia się słodkim smakiem z charakterystycznym, ziołowym posmakiem pokrzywy. To interesująca propozycja dla osób poszukujących mniej typowych smaków produktów pszczelich.",
      ],
      composition: {
        title: "Skład produktu",
        headings: ["Grupa", "Informacja"],
        rows: [
          {
            label: "Składnik roślinny",
            value: "Pokrzywowy",
          },
          {
            label: "Węglowodany",
            value: "Cukry obecne w produkcie",
          },
        ],
      },
      culinaryUse: [
        "Herbaty i napary ziołowe.",
        "Pieczywo.",
        "Twarogi i jogurty.",
        "Domowe sosy sałatkowe.",
      ],
    },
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
      "Naturalne produkty naszej pasieki w indywidualnie komponowanych zestawach prezentowych.",
    content: {
      introduction: [
        "Kosze prezentowe to starannie komponowane zestawy produktów z naszej pasieki, przygotowywane z myślą o różnych okazjach oraz indywidualnych preferencjach obdarowywanej osoby.",
        "Dobieramy zawartość i estetyczną oprawę zestawu, tworząc prezent łączący naturalne smaki i charakter rodzinnej pasieki.",
      ],
      giftBasket: {
        personalization: [
          "Indywidualny dobór produktów.",
          "Dopasowanie zestawu do okazji.",
          "Ustalenie wielkości i zawartości kosza.",
          "Cena ustalana indywidualnie.",
        ],
        occasions: [
          "Święta Bożego Narodzenia i Wielkanoc.",
          "Urodziny i jubileusze.",
          "Podziękowania i upominki.",
          "Prezenty dla rodziny, znajomych oraz partnerów biznesowych.",
        ],
        ordering:
          "Szczegóły dotyczące zawartości, wielkości i ceny zestawu ustalamy indywidualnie podczas kontaktu z klientem.",
      },
    },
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
      "Naturalna słodycz kremowanego miodu wielokwiatowego, owocowy smak jabłka i orzeźwiająca nuta mięty.",
    content: {
      introduction: [
        "Połączenie delikatnego, kremowanego miodu wielokwiatowego z liofilizowanym jabłkiem i miętą. Owocowa słodycz jabłka doskonale komponuje się ze świeżym, ziołowym aromatem mięty.",
        "Kremowanie nadaje miodowej bazie gładką, aksamitną konsystencję. Liofilizacja polega na usuwaniu wody z zamrożonego surowca pod obniżonym ciśnieniem, co pomaga zachować jego naturalny aromat, smak i barwę.",
      ],
      composition: {
        headings: ["Grupa", "Charakterystyka"],
        rows: [
          {
            label: "Skład produktu",
            value:
              "Kremowany miód wielokwiatowy (97%), liofilizowane jabłko i mięta (łącznie 3%)",
          },
          {
            label: "Węglowodany",
            value: "Przede wszystkim glukoza i fruktoza z miodowej bazy",
          },
          {
            label: "Minerały",
            value: "Naturalne składniki miodu i surowców roślinnych",
          },
          {
            label: "Związki roślinne",
            value: "Związki fenolowe pochodzące z użytych składników",
          },
        ],
      },
      culinaryUse: [
        "Herbata i napoje.",
        "Naleśniki oraz pieczywo.",
        "Jogurty i desery.",
        "Owocowe śniadania.",
      ],
    },
    tags: ["jabłko", "mięta", "kremowa konsystencja"],
    image: liofiliz_jablko,
    imageAlt: "Słoik miodu kremowanego z jabłkiem i miętą",
  },
  {
    id: "kremowany-cytryna",
    name: "Miód kremowany z liofilizowaną cytryną",
    category: "flavored-honey",
    shortDescription:
      "Naturalna słodycz miodu połączona z orzeźwiającym, cytrusowym aromatem liofilizowanej cytryny.",
    content: {
      introduction: [
        "Delikatny, kremowany miód wielokwiatowy wzbogacony liofilizowaną cytryną, która nadaje mu przyjemną kwaskowatość i intensywny cytrusowy aromat.",
        "Liofilizacja pomaga zachować charakterystyczny smak, zapach i barwę owoców, natomiast kremowana baza nadaje kompozycji przyjemną, gładką konsystencję.",
      ],
      composition: {
        headings: ["Grupa", "Charakterystyka"],
        rows: [
          {
            label: "Skład produktu",
            value:
              "Kremowany miód wielokwiatowy (97%), liofilizowana cytryna (3%)",
          },
          {
            label: "Węglowodany",
            value: "Głównie glukoza i fruktoza",
          },
          {
            label: "Minerały",
            value: "Składniki mineralne pochodzące z miodu i cytryny",
          },
          {
            label: "Kwasy organiczne",
            value: "Między innymi kwas cytrynowy pochodzący z cytryny",
          },
          {
            label: "Związki roślinne",
            value: "Naturalne związki fenolowe",
          },
        ],
      },
      culinaryUse: [
        "Herbata i lemoniada.",
        "Naleśniki oraz gofry.",
        "Jogurty i desery.",
        "Domowe napoje.",
      ],
    },
    tags: ["cytryna", "cytrusowy aromat", "kremowa konsystencja"],
    image: liofiliz_cytryna,
    imageAlt: "Słoik miodu kremowanego z cytryną",
  },
  {
    id: "kremowany-malina",
    name: "Miód kremowany z liofilizowaną maliną",
    category: "flavored-honey",
    shortDescription:
      "Smak letnich malin połączony z delikatną słodyczą i aksamitną konsystencją kremowanego miodu.",
    content: {
      introduction: [
        "Połączenie kremowanego miodu wielokwiatowego z liofilizowaną maliną, która nadaje kompozycji intensywny owocowy aromat, charakterystyczną barwę i delikatną kwaskowatość.",
        "Proces liofilizacji pomaga zachować naturalne walory smakowe i aromatyczne malin. Kremowana baza zapewnia gładką konsystencję, dzięki której produkt doskonale nadaje się do rozsmarowywania.",
      ],
      composition: {
        headings: ["Grupa", "Charakterystyka"],
        rows: [
          {
            label: "Skład produktu",
            value:
              "Kremowany miód wielokwiatowy (97%), liofilizowana malina (3%)",
          },
          {
            label: "Węglowodany",
            value: "Przede wszystkim glukoza i fruktoza",
          },
          {
            label: "Minerały",
            value: "Składniki mineralne miodu i malin",
          },
          {
            label: "Związki roślinne",
            value: "Związki fenolowe, w tym naturalne barwniki malin",
          },
          {
            label: "Kwasy organiczne",
            value: "Naturalne kwasy występujące w miodzie i owocach",
          },
        ],
      },
      culinaryUse: [
        "Naleśniki, gofry i pieczywo.",
        "Owsianki oraz jogurty.",
        "Desery owocowe.",
        "Herbaty i napoje.",
      ],
    },
    tags: ["malina", "owocowy aromat", "kremowa konsystencja"],
    image: liofiliz_malina,
    imageAlt: "Słoik miodu kremowanego z maliną",
  },
];

export const products: Product[] = productEntries.map((product) => ({
  ...product,
  description: product.content.introduction.join(" "),
}));
