export type VehicleCategory = "Passenger Car" | "SUV" | "Van";
export type SeasonCategory = "Summer" | "All-Season" | "Winter";
export type ProductFamily = "Qirin" | "Seasonsdragon" | "Winterdragon";

export interface TyreProduct {
  id: string;
  name: string;
  family: ProductFamily;
  season: SeasonCategory;
  vehicleCategories: VehicleCategory[];
  applicationLabel: string;
  rimRange: string;
  shortDescription: string;
  features: string[];
  sampleSizes: string[];
  sizeNote?: string;
  image: string;
  officialUrl: string;
  highlighted?: boolean;
  evAdapted?: boolean;
}

export const TYRE_PRODUCTS: TyreProduct[] = [
  {
    id: "qirin-990",
    name: "Qirin 990",
    family: "Qirin",
    season: "Summer",
    vehicleCategories: ["Passenger Car"],
    applicationLabel: "Passenger Car",
    rimRange: "15″ to 20″",
    shortDescription:
      "Asymmetric summer passenger car tyre engineered for quick steering response, water drainage, and wet grip.",
    features: [
      "Asymmetric design for quick response and steering performance.",
      "Four wide main grooves provide water drainage and improved wet weather grip.",
      "Wide shoulder blocks designed for grip, traction, and fuel efficiency.",
    ],
    sampleSizes: ["195/65R15", "205/55R16", "225/45R17", "225/45R18", "235/55R19"],
    sizeNote: "Official brochure range: 15″ to 20″ (additional 13″–14″ sizes listed in EPREL table).",
    image: "/images/products/qirin-990.png",
    officialUrl: "https://sentury-tyres.com/en/summer-tyres/qirin-990/",
    highlighted: true,
  },
  {
    id: "qirin-990-ev",
    name: "Qirin 990 EV",
    family: "Qirin",
    season: "Summer",
    vehicleCategories: ["Passenger Car"],
    applicationLabel: "Electric Vehicles / Passenger Car",
    rimRange: "16″ to 20″",
    shortDescription:
      "Summer tyre specially designed for electric cars, delivering adapted grip, safety, and stable high-speed handling.",
    features: [
      "Specially designed for electric cars.",
      "Improved grip and safety adapted to electric vehicle torque and weight.",
      "Stable handling at high speeds.",
    ],
    sampleSizes: ["205/55R17", "215/55R17", "215/60R17", "255/45R19", "245/45R20"],
    image: "/images/products/qirin-990-ev.png",
    officialUrl: "https://sentury-tyres.com/en/summer-tyres/qirin-990-ev/",
    highlighted: true,
    evAdapted: true,
  },
  {
    id: "qirin-990-suv",
    name: "Qirin 990 SUV",
    family: "Qirin",
    season: "Summer",
    vehicleCategories: ["SUV"],
    applicationLabel: "SUV",
    rimRange: "15″ to 20″",
    shortDescription:
      "Summer tyre specially designed for SUVs with silica-enriched compound for wet and dry traction.",
    features: [
      "Specially designed for SUVs.",
      "Improved water drainage for safe driving on wet roads.",
      "Silica-enriched rubber compound enhances traction and grip on dry and wet roads.",
    ],
    sampleSizes: ["235/65R17", "215/60R17", "235/60R17", "225/60R18", "235/60R18"],
    image: "/images/products/qirin-990-suv.png",
    officialUrl: "https://sentury-tyres.com/en/summer-tyres/qirin-990-suv/",
    highlighted: true,
  },
  {
    id: "qirin-v88-plus",
    name: "Qirin V88+",
    family: "Qirin",
    season: "Summer",
    vehicleCategories: ["Van"],
    applicationLabel: "Van / Light Commercial",
    rimRange: "14″ to 16″",
    shortDescription:
      "Extra-reinforced and robust summer tyre designed for commercial vans with deep zigzag grooves.",
    features: [
      "Extra-reinforced and robust summer tyre specially designed for vans.",
      "Improved water drainage thanks to specialized groove geometry.",
      "Deep zigzag grooves with abrasion resistance for extended service life.",
    ],
    sampleSizes: ["185/80R14", "195/70R15", "215/70R15", "195/65R16", "195/75R16"],
    image: "/images/products/qirin-v88.png",
    officialUrl: "https://sentury-tyres.com/en/summer-tyres/qirin-v88/",
  },
  {
    id: "seasonsdragon-2",
    name: "Seasonsdragon 2",
    family: "Seasonsdragon",
    season: "All-Season",
    vehicleCategories: ["Passenger Car", "SUV"],
    applicationLabel: "Passenger Car / SUV",
    rimRange: "14″ to 21″",
    shortDescription:
      "All-season tyre featuring multi-3D sipes for rapid water evacuation and reduced rolling noise.",
    features: [
      "Wide grooves for confident driving on wet and snowy roads.",
      "Contains multi 3D sipes that ensure rapid water drainage.",
      "Tread design engineered to reduce rolling noise and support stable handling.",
    ],
    sampleSizes: ["165/70R14", "175/65R14", "185/65R15", "205/55R16", "225/45R17"],
    image: "/images/products/seasonsdragon-2.png",
    officialUrl: "https://sentury-tyres.com/en/all-season-tyres/seasonsdragon-2/",
    highlighted: true,
  },
  {
    id: "seasonsdragon-3",
    name: "Seasonsdragon 3",
    family: "Seasonsdragon",
    season: "All-Season",
    vehicleCategories: ["Passenger Car", "SUV"],
    applicationLabel: "Passenger Car / SUV",
    rimRange: "13″ to 22″",
    shortDescription:
      "Latest-generation all-season tyre spanning 13″ to 22″ with wide grooves and multiple 3D sipes.",
    features: [
      "Wide grooves for safe driving on wet and snow-covered roads.",
      "Features multiple 3D sipes for rapid water evacuation.",
      "Tread pattern design helps reduce road noise across broad rim fitments.",
    ],
    sampleSizes: [],
    sizeNote: "Specific individual size sheet available via official catalogue or B2B enquiry.",
    image: "/images/products/seasonsdragon-3.png",
    officialUrl: "https://sentury-tyres.com/en/all-season-tyres/seasonsdragon-3/",
    highlighted: true,
  },
  {
    id: "seasonsdragon-van-2",
    name: "Seasonsdragon VAN 2",
    family: "Seasonsdragon",
    season: "All-Season",
    vehicleCategories: ["Van"],
    applicationLabel: "Van / Light Commercial",
    rimRange: "15″ to 17″",
    shortDescription:
      "All-season commercial van tyre built for heavy loads with wide tread design and specialized notches.",
    features: [
      "Specially developed for vans.",
      "Safe year-round driving enabled by a dedicated rubber compound.",
      "Improved braking performance on wet, muddy, and snowy roads via special notches.",
      "Wide tread design suited for carrying heavy commercial loads.",
    ],
    sampleSizes: ["195/70R15", "215/70R15", "205/65R16", "215/65R16", "215/75R16"],
    image: "/images/products/seasonsdragon-van-2.png",
    officialUrl: "https://sentury-tyres.com/en/all-season-tyres/seasonsdragon-van-2/",
  },
  {
    id: "seasonsdragon-van-3",
    name: "Seasonsdragon VAN 3",
    family: "Seasonsdragon",
    season: "All-Season",
    vehicleCategories: ["Van"],
    applicationLabel: "Van / Light Commercial",
    rimRange: "15″ to 17″",
    shortDescription:
      "Updated all-season light commercial tyre with reinforced casing construction and year-round grip.",
    features: [
      "Specifically developed for light commercial vehicles.",
      "Safe year-round driving thanks to a unique rubber compound.",
      "Enhanced braking on wet, muddy, and snow-covered roads through specialized grooves.",
      "Reinforced casing construction engineered for heavy payloads.",
    ],
    sampleSizes: ["195/60R16", "215/60R16", "215/60R17", "195/65R16", "205/65R16"],
    image: "/images/products/seasonsdragon-van-3.png",
    officialUrl: "https://sentury-tyres.com/en/all-season-tyres/seasonsdragon-van-3/",
    highlighted: true,
  },
  {
    id: "winterdragon",
    name: "Winterdragon",
    family: "Winterdragon",
    season: "Winter",
    vehicleCategories: ["Passenger Car"],
    applicationLabel: "Passenger Car",
    rimRange: "13″ to 19″",
    shortDescription:
      "Winter passenger car tyre formulated to stay flexible in extreme cold with a 3D traction structure.",
    features: [
      "Winter tyre for passenger cars.",
      "Remains flexible in extreme cold weather conditions.",
      "Excellent grip on snow and wet roads.",
      "Improved traction through 3D tread structure.",
    ],
    sampleSizes: [],
    sizeNote: "Available in 13″ to 19″; full SKU list available on request.",
    image: "/images/products/winterdragon.png",
    officialUrl: "https://sentury-tyres.com/en/winter-tyres/winterdragon/",
    highlighted: true,
  },
  {
    id: "winterdragon-van",
    name: "Winterdragon VAN",
    family: "Winterdragon",
    season: "Winter",
    vehicleCategories: ["Van"],
    applicationLabel: "Van / Light Commercial",
    rimRange: "15″ & 16″",
    shortDescription:
      "Winter light commercial vehicle tyre designed for long service life, even wear, and snow traction.",
    features: [
      "Winter tyre for light commercial vehicles.",
      "Long service life and even wear pattern.",
      "Excellent grip on snow and wet roads.",
      "Enhanced traction thanks to a 3D tread structure.",
    ],
    sampleSizes: [],
    sizeNote: "Available in 15″ & 16″; full SKU list available on request.",
    image: "/images/products/winterdragon-van.png",
    officialUrl: "https://sentury-tyres.com/en/winter-tyres/winterdragon-van/",
  },
];

export const OFFICIAL_BROCHURE_URL = "https://sentury-tyres.com/brochures/Sentury-brochure-EN.pdf";
export const OFFICIAL_SITE_URL = "https://sentury-tyres.com/en/";
export const BUSINESS_EMAIL = "admin@toumitrading.org";
