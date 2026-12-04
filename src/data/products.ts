import type { ImageAssetPath } from "./imageAssets";
import type { ProductCategory } from "./productCategories";

export type { ProductCategory } from "./productCategories";

export interface ProductPackaging {
  netQuantity?: number;
  unit?: "g" | "ml";
  priceGrosze?: number;
}

export interface ProductCompositionRow {
  label: string;
  value: string;
}

export interface ProductTraditionalUseItem {
  heading: string;
  description: string;
}

export interface ProductContent {
  introduction: string[];
  traditionalUse?: ProductTraditionalUseItem[];
  allergyWarning?: string;
  composition?: {
    rows: ProductCompositionRow[];
    title?: string;
    headings?: [string, string];
  };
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
        {
          heading: "Wsparcie odporności",
          description: "dostarcza naturalnych antyoksydantów.",
        },
        {
          heading: "Bogactwo minerałów i enzymów",
          description:
            "zawiera potas, magnez, wapń, żelazo, cynk, mangan, aminokwasy oraz naturalne enzymy.",
        },
        {
          heading: "Działanie przeciwbakteryjne i przeciwzapalne",
          description:
            "w materiałach apiterapeutycznych właściwości te wiązane są między innymi z obecnością inhibin, lizozymu, flawonoidów i gwajakolu.",
        },
        {
          heading: "Górne drogi oddechowe",
          description:
            "polecany w apiterapii jako uzupełnienie diety podczas przeziębienia i kaszlu.",
        },
        {
          heading: "Właściwości antyoksydacyjne",
          description: "związane z obecnością naturalnych przeciwutleniaczy.",
        },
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
        {
          heading: "Wsparcie odporności",
          description:
            "polecany w apiterapii jako dodatek do diety w okresie przeziębień.",
        },
        {
          heading: "Gardło i kaszel",
          description:
            "stosowany w celu łagodzenia kaszlu i podrażnienia gardła.",
        },
        {
          heading: "Naturalna energia",
          description: "dostarcza naturalnych cukrów.",
        },
        {
          heading: "Regeneracja organizmu",
          description:
            "polecany jako urozmaicenie diety podczas osłabienia i powrotu do sił.",
        },
        {
          heading: "Bogactwo natury",
          description:
            "zawiera naturalne składniki pochodzące z różnych pożytków kwiatowych.",
        },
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
        {
          heading: "Wsparcie odporności",
          description: "polecany w okresie przeziębień.",
        },
        {
          heading: "Gardło i kaszel",
          description:
            "stosowany w celu łagodzenia kaszlu i podrażnienia gardła.",
        },
        {
          heading: "Właściwości przeciwzapalne i antybakteryjne",
          description:
            "związane z obecnością naturalnych substancji biologicznie czynnych.",
        },
        {
          heading: "Wyciszenie i sen",
          description:
            "w apiterapii polecany podczas odpoczynku, odprężenia i problemów z zasypianiem.",
        },
        {
          heading: "Działanie napotne",
          description:
            "tradycyjnie stosowany podczas przeziębienia i gorączki.",
        },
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
        {
          heading: "Układ krążenia",
          description:
            "w apiterapii polecany w kontekście wspierania układu krążenia i ochrony naczyń krwionośnych.",
        },
        {
          heading: "Rutyna i antyoksydanty",
          description:
            "składniki wymieniane w przekazanym materiale jako związane z właściwościami tej odmiany.",
        },
        {
          heading: "Osłabienie organizmu",
          description: "dostarcza naturalnych cukrów i składników mineralnych.",
        },
        {
          heading: "Wsparcie odporności",
          description:
            "ceniony w apiterapii ze względu na właściwości przeciwutleniające i przeciwbakteryjne.",
        },
        {
          heading: "Regeneracja organizmu",
          description:
            "polecany jako dodatek do diety w okresie rekonwalescencji.",
        },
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
        {
          heading: "Układ moczowy",
          description:
            "w apiterapii polecany jako dodatek do diety przy dolegliwościach pęcherza i dróg moczowych.",
        },
        {
          heading: "Wsparcie odporności",
          description: "zawiera naturalne związki przeciwutleniające.",
        },
        {
          heading: "Ochrona przed stresem oksydacyjnym",
          description:
            "właściwość wiązana z obecnością naturalnych antyoksydantów.",
        },
        {
          heading: "Właściwości przeciwzapalne",
          description:
            "w literaturze apiterapeutycznej wiązane z obecnością flawonoidów i kwasów fenolowych.",
        },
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
        {
          heading: "Układ pokarmowy",
          description:
            "w apiterapii polecany jako uzupełnienie diety przy dolegliwościach trawiennych.",
        },
        {
          heading: "Gardło i kaszel",
          description: "stosowany podczas przeziębienia i podrażnienia gardła.",
        },
        {
          heading: "Naturalna energia",
          description:
            "dostarcza naturalnych cukrów, pomagając uzupełnić zapotrzebowanie energetyczne.",
        },
        {
          heading: "Łagodny smak",
          description: "często wybierany przez rodziny ze starszymi dziećmi.",
        },
        {
          heading: "Wyjątkowa delikatność",
          description:
            "długo zachowuje płynną konsystencję, jasną barwę i subtelny aromat.",
        },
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
      traditionalUse: [
        {
          heading: "Górne drogi oddechowe",
          description:
            "surowiec wykorzystywany do przygotowywania preparatów stosowanych w apiterapii podczas infekcji dróg oddechowych.",
        },
        {
          heading: "Działanie przeciwbakteryjne",
          description:
            "ekstrakty propolisowe wykazują aktywność przeciwdrobnoustrojową.",
        },
        {
          heading: "Działanie przeciwgrzybicze",
          description:
            "ekstrakty propolisu wykazują aktywność wobec wybranych grzybów.",
        },
        {
          heading: "Stany zapalne",
          description:
            "preparaty propolisowe stosowane są w apiterapii przy dolegliwościach skóry i błon śluzowych.",
        },
        {
          heading: "Właściwości antyoksydacyjne",
          description: "związane z obecnością flawonoidów i kwasów fenolowych.",
        },
      ],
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
      traditionalUse: [
        {
          heading: "Infekcje górnych dróg oddechowych",
          description:
            "preparaty propolisowe wykorzystywane są w apiterapii jako uzupełnienie postępowania podczas infekcji.",
        },
        {
          heading: "Gardło i jama ustna",
          description:
            "odpowiednie preparaty propolisowe stosowane są przy dolegliwościach gardła, dziąseł i błon śluzowych.",
        },
        {
          heading: "Właściwości przeciwbakteryjne i przeciwgrzybicze",
          description: "charakterystyczne dla ekstraktów propolisowych.",
        },
        {
          heading: "Właściwości przeciwzapalne i antyoksydacyjne",
          description:
            "wiązane z obecnością naturalnych związków fenolowych i flawonoidów.",
        },
      ],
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
      traditionalUse: [
        {
          heading: "Odporność organizmu",
          description:
            "w apiterapii polecana jako uzupełnienie codziennej diety.",
        },
        {
          heading: "Osłabienie i rekonwalescencja",
          description:
            "wykorzystywana w poradnictwie apiterapeutycznym w okresie powrotu do sił.",
        },
        {
          heading: "Układ pokarmowy",
          description:
            "wymieniana w literaturze apiterapeutycznej w kontekście funkcjonowania przewodu pokarmowego.",
        },
        {
          heading: "Uzupełnienie składników odżywczych",
          description:
            "zawiera naturalne białka, aminokwasy, witaminy, minerały i kwasy organiczne.",
        },
        {
          heading: "Aktywność fizyczna",
          description:
            "polecana jako urozmaicenie diety w okresach zwiększonego wysiłku.",
        },
      ],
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
    },
    tags: ["produkt pszczeli", "pierzga", "koreczki"],
    image: pierzga_koreczki,
    imageAlt: "Słoiki pierzgi pszczelej i wysypane koreczki",
    packaging: { netQuantity: 150, unit: "g", priceGrosze: 4500 },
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
      traditionalUse: [
        {
          heading: "Osłabienie organizmu",
          description:
            "połączenie miodu i pierzgi stosowane w apiterapii jako uzupełnienie diety.",
        },
        {
          heading: "Odporność i rekonwalescencja",
          description:
            "produkty te wymieniane są w poradnictwie apiterapeutycznym w kontekście powrotu do sił.",
        },
        {
          heading: "Naturalna energia",
          description: "zawiera naturalne cukry miodowe.",
        },
        {
          heading: "Uzupełnienie diety",
          description:
            "łączy składniki miodu z białkami, aminokwasami, witaminami i minerałami pierzgi.",
        },
      ],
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
      traditionalUse: [
        {
          heading: "Odporność organizmu",
          description:
            "w poradnictwie apiterapeutycznym polecany jako uzupełnienie diety.",
        },
        {
          heading: "Osłabienie i zmęczenie",
          description:
            "wykorzystywany w okresach zwiększonego wysiłku i rekonwalescencji.",
        },
        {
          heading: "Układ pokarmowy i wątroba",
          description:
            "wymieniany w literaturze apiterapeutycznej w kontekście żywienia przy dolegliwościach tych narządów.",
        },
        {
          heading: "Właściwości antyoksydacyjne",
          description:
            "związane z obecnością flawonoidów, karotenoidów i kwasów fenolowych.",
        },
        {
          heading: "Uzupełnienie składników odżywczych",
          description:
            "zawiera białka, aminokwasy, witaminy, minerały oraz kwasy tłuszczowe.",
        },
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
      traditionalUse: [
        {
          heading: "Okres przeziębień",
          description:
            "polecany jako dodatek do ciepłych napojów podczas chłodniejszych miesięcy.",
        },
        {
          heading: "Naturalna energia",
          description: "dostarcza naturalnych cukrów.",
        },
        {
          heading: "Osłabienie organizmu",
          description: "stanowi urozmaicenie diety w okresie powrotu do sił.",
        },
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
      traditionalUse: [
        {
          heading: "Układ moczowy",
          description:
            "w poradnictwie zielarskim i apiterapeutycznym wymieniany w kontekście dolegliwości dróg moczowych.",
        },
        {
          heading: "Osłabienie organizmu",
          description: "polecany jako urozmaicenie codziennej diety.",
        },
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
    },
    tags: ["jabłko", "mięta", "kremowa konsystencja"],
    image: liofiliz_jablko,
    imageAlt: "Słoik miodu kremowanego z jabłkiem i miętą",
    packaging: { netQuantity: 400, unit: "g", priceGrosze: 2500 },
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
    },
    tags: ["cytryna", "cytrusowy aromat", "kremowa konsystencja"],
    image: liofiliz_cytryna,
    imageAlt: "Słoik miodu kremowanego z cytryną",
    packaging: { netQuantity: 400, unit: "g", priceGrosze: 2500 },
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
    },
    tags: ["malina", "owocowy aromat", "kremowa konsystencja"],
    image: liofiliz_malina,
    imageAlt: "Słoik miodu kremowanego z maliną",
    packaging: { netQuantity: 400, unit: "g", priceGrosze: 2500 },
  },
];

export const products: Product[] = productEntries.map((product) => ({
  ...product,
  description: product.content.introduction.join(" "),
}));
