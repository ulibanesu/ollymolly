export const artist = {
  name: "Olly Molly",
  wordmark: ["OLLY", "MOLLY"] as const,
  tagline: "Make Great Music Again",
  email: "mgmt@ollymollymusic.com",
  website: "https://ollymollymusic.com/",
  origin: "Corsica / London",
  label: "Olly Molly Records",
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/ollymollymusic/" },
    { label: "SoundCloud", href: "https://soundcloud.com/ollymolly" },
    { label: "Spotify", href: "https://open.spotify.com/artist/49NM3ZUA11lYmtQeDoQkDV" },
    { label: "Apple Music", href: "https://music.apple.com/us/artist/olly-molly/1631046954" },
  ],
};

export type Release = {
  slug: string;
  title: string;
  type: "Album" | "Single";
  year: string;
  date: string;
  cover: string;
  genre: string;
  blurb: string;
  tracks: { n: string; title: string; time?: string }[];
  links?: { label: string; href: string; logo?: string }[];
};

export const releases: Release[] = [
  {
    slug: "the-homecoming",
    title: "The Homecoming",
    type: "Album",
    year: "2026",
    date: "16.12.2026",
    cover: "/images/covers/the-homecoming.jpg",
    genre: "Deep House",
    blurb:
      "The new album. Twenty-three tracks, out now — from In the Dark to Coming Home.",
    tracks: [
      { n: "01", title: "In the Dark", time: "04:09" },
      { n: "02", title: "Move with Me", time: "03:30" },
      { n: "03", title: "Back and Forth", time: "03:11" },
      { n: "04", title: "Through Me", time: "04:27" },
      { n: "05", title: "Keep the Fire Within", time: "03:43" },
      { n: "06", title: "Unlatched", time: "03:57" },
      { n: "07", title: "Strike It Up", time: "04:01" },
      { n: "08", title: "Into the Fade", time: "04:43" },
      { n: "09", title: "Echoes", time: "04:02" },
      { n: "10", title: "Awake Inside the Dream", time: "04:28" },
      { n: "11", title: "Until the Room Turns", time: "03:43" },
      { n: "12", title: "Stay with Me After Midnight", time: "02:03" },
      { n: "13", title: "After Midnight", time: "04:59" },
      { n: "14", title: "Say It Again", time: "05:10" },
      { n: "15", title: "For a Minute", time: "04:12" },
      { n: "16", title: "Late Night Heat", time: "03:07" },
      { n: "17", title: "Black Glass Pulse", time: "04:44" },
      { n: "18", title: "Sirens", time: "04:29" },
      { n: "19", title: "Stay a Little", time: "03:08" },
      { n: "20", title: "Paper Cup Parade", time: "03:34" },
      { n: "21", title: "One Small Sound Remains", time: "03:12" },
      { n: "22", title: "Out of Habit", time: "04:28" },
      { n: "23", title: "Coming Home", time: "04:08" },
    ],
    links: [
      {
        label: "Beatport",
        href: "https://www.beatport.com/release/the-homecoming/7839609",
        logo: "/images/platforms/beatport.png",
      },
      {
        label: "TIDAL",
        href: "https://tidal.com/album/the-homecoming/588682132",
        logo: "/images/platforms/tidal.png",
      },
      {
        label: "Spotify",
        href: "https://open.spotify.com/album/56ihbrRlfzOOb5v2rqaCx7",
        logo: "/images/platforms/spotify.png",
      },
      {
        label: "Apple Music",
        href: "https://music.apple.com/us/album/the-homecoming/6848646314",
        logo: "/images/platforms/apple-music.png",
      },
      {
        label: "YouTube Music",
        href: "https://music.youtube.com/playlist?list=OLAK5uy_lLpIIGnlpHWqQw8V9Bi14ELVSMIeEF8IM",
        logo: "/images/platforms/youtube-music.png",
      },
      {
        label: "Deezer",
        href: "https://www.deezer.com/en/album/1172093242",
        logo: "/images/platforms/deezer.png",
      },
      {
        label: "Amazon Music UK",
        href: "https://music.amazon.co.uk/albums/B0HWL9JZKC",
        logo: "/images/platforms/amazon-music.png",
      },
      {
        label: "Amazon Music US",
        href: "https://music.amazon.com/albums/B0HWL6R6FJ",
        logo: "/images/platforms/amazon-music.png",
      },
    ],
  },
  {
    slug: "the-monopoly-of-heart",
    title: "The Monopoly of Heart",
    type: "Album",
    year: "2022",
    date: "01.12.2022",
    cover: "/images/covers/tmoh.png",
    genre: "Deep House",
    blurb:
      "Seventeen tracks from a Corsica-born, London-based producer who treats house as a meeting place. Capri for the floor. Habibi for the memory. Riviera for the long way home.",
    tracks: [
      { n: "01", title: "Intro" },
      { n: "02", title: "Capri" },
      { n: "03", title: "Love Empire" },
      { n: "04", title: "Bella Hadid" },
      { n: "05", title: "Afromolly" },
      { n: "06", title: "Mina" },
      { n: "07", title: "Uncuff It" },
      { n: "08", title: "Moonrise" },
      { n: "09", title: "Fantasy" },
      { n: "10", title: "Interlude" },
      { n: "11", title: "Riviera" },
      { n: "12", title: "Africa" },
      { n: "13", title: "Habibi" },
      { n: "14", title: "Neo" },
      { n: "15", title: "Jungle" },
      { n: "16", title: "Requiem" },
      { n: "17", title: "Legacy" },
    ],
  },
  {
    slug: "bella-hadid",
    title: "Bella Hadid",
    type: "Single",
    year: "2022",
    date: "24.09.2022",
    cover: "/images/covers/bella.png",
    genre: "Deep House",
    blurb:
      "A single that looks at the contemporary fashion industry — glamour, vogue, and the expensive hush of a backseat after midnight.",
    tracks: [{ n: "01", title: "Bella Hadid", time: "04:12" }],
  },
  {
    slug: "habibi",
    title: "Habibi",
    type: "Single",
    year: "2022",
    date: "2022",
    cover: "/images/covers/habibi.png",
    genre: "Deep House",
    blurb:
      "For Umm Kulthum, the Queen of Arabic music. Her voice, held inside a deep-house frame — memory as a dancefloor.",
    tracks: [{ n: "01", title: "Habibi", time: "04:04" }],
  },
  {
    slug: "africa",
    title: "Africa",
    type: "Single",
    year: "2022",
    date: "2022",
    cover: "/images/covers/africa.png",
    genre: "Deep House",
    blurb: "African sounds for a deep music. Percussion first. The night second.",
    tracks: [{ n: "01", title: "Africa" }],
  },
  {
    slug: "jungle",
    title: "Jungle",
    type: "Single",
    year: "2022",
    date: "2022",
    cover: "/images/covers/jungle.png",
    genre: "Deep House",
    blurb: "Welcome to the jungle — Olly Molly’s first released song, still the door he opened.",
    tracks: [{ n: "01", title: "Jungle" }],
  },
  {
    slug: "mina",
    title: "Mina",
    type: "Single",
    year: "2022",
    date: "2022",
    cover: "/images/covers/mina.jpeg",
    genre: "Deep House",
    blurb: "Black-and-white chic. A profile in a car window. City light, no hurry.",
    tracks: [{ n: "01", title: "Mina" }],
  },
  {
    slug: "first-light",
    title: "First Light",
    type: "Single",
    year: "2022",
    date: "2022",
    cover: "/images/covers/first-light.jpeg",
    genre: "Deep House",
    blurb: "The hour when the sky still owes the night a favour.",
    tracks: [{ n: "01", title: "First Light" }],
  },
  {
    slug: "africa-ep",
    title: "Africa EP",
    type: "Single",
    year: "2022",
    date: "2022",
    cover: "/images/covers/africa-ep.png",
    genre: "Deep House",
    blurb: "The extended Africa cut — percussion first, the night second.",
    tracks: [{ n: "01", title: "Africa" }],
  },
];

export const gallery = [
  { src: "/images/gallery/merch-4.png", alt: "Olly Molly tee hangout" },
  { src: "/images/gallery/merch-2.png", alt: "Olly Molly tees at the club" },
  { src: "/images/gallery/merch-3.png", alt: "Olly Molly on the floor" },
  { src: "/images/gallery/merch-1.png", alt: "Olly Molly headwear" },
  { src: "/images/gallery/merch-5.png", alt: "Olly Molly caps and beanies" },
];

export type NewsItem = {
  slug: string;
  kicker: string;
  title: string;
  excerpt: string;
  body: string;
  date: string;
  image: string;
  href?: string;
  cta?: string;
};

export const news: NewsItem[] = [
  {
    slug: "the-homecoming-out-now",
    kicker: "Releases",
    title: "The Homecoming is out now",
    excerpt:
      "Twenty-three tracks. The new album is on Spotify, Apple Music, Beatport, and the rest of the floor.",
    body: "The Homecoming is out now on Olly Molly Records. Twenty-three tracks, from In the Dark to Coming Home. Stream it on Beatport, TIDAL, Spotify, Apple Music, YouTube Music, Deezer, and Amazon Music.",
    date: "16.12.2026",
    image: "/images/covers/the-homecoming.jpg",
    href: "/listen/the-homecoming",
    cta: "Listen",
  },
  {
    slug: "radio-bella-hadid",
    kicker: "Radio",
    title: "Olly Molly Radio is live — Bella Hadid on the A-side",
    excerpt:
      "Open the radio. The first hour belongs to the fashion-house cut that still sounds like a midnight drive through the 8th.",
    body: "A label can also be a station. Olly Molly Radio is one room, one record, no algorithm. Bella Hadid opens — a song about vogue that refuses to be background. Stay for the guest hours as they land.",
    date: "28.08.2026",
    image: "/images/covers/bella.png",
    cta: "Open radio",
  },
  {
    slug: "ibiza-closing",
    kicker: "Dates",
    title: "Riviera closing — Pacha, Ibiza, 3 October",
    excerpt:
      "A sunset-into-dark set on the island. Deep house, Arabic memory, and the last warm air of the season.",
    body: "Ibiza gets a lot of noise. This one is meant to feel like a room: Capri, Habibi, Jungle, and whatever the night asks for after that. Tickets through the usual doors.",
    date: "12.08.2026",
    image: "/images/atmosphere/tour.jpg",
    href: "/dates",
    cta: "See dates",
  },
  {
    slug: "monopoly-repress",
    kicker: "Releases",
    title: "The Monopoly of Heart — first vinyl pressing",
    excerpt:
      "Seventeen tracks. First album. Now a record you can hold: black vinyl, cream inner, the studio-at-sunset sleeve.",
    body: "The Monopoly of Heart was always meant to live off the laptop. The first pressing is limited, numbered on the inner sleeve, and available from the shop this Friday.",
    date: "02.08.2026",
    image: "/images/covers/tmoh.png",
    href: "/shop",
    cta: "Visit shop",
  },
  {
    slug: "habibi-umm-kulthum",
    kicker: "Releases",
    title: "Habibi still belongs to Umm Kulthum",
    excerpt:
      "The single that put the Queen of Arabic music inside a deep-house frame remains the record people ask for first.",
    body: "Olly Molly grew up between a Lebanese father and a French mother. Habibi is that childhood, arranged for a club: respect without museum glass. Listen, then listen again in the dark.",
    date: "18.07.2026",
    image: "/images/covers/habibi.png",
    href: "/releases/habibi",
    cta: "Listen",
  },
  {
    slug: "printworks",
    kicker: "Dates",
    title: "Printworks, London — 12 September",
    excerpt:
      "Home city. Concrete, river air, and a 3-hour slot built for the long blend.",
    body: "London is where the records get finished. Printworks is where they get tested. Support to be announced. Tickets on sale now.",
    date: "09.07.2026",
    image: "/images/atmosphere/stage.jpg",
    href: "/dates",
    cta: "Tickets",
  },
  {
    slug: "store-drop",
    kicker: "Shop",
    title: "New embroidery — Riviera tee and Monopoly cap",
    excerpt:
      "Heavyweight cotton, hand-feel type, no tourist print. Made to look right at 6am.",
    body: "The shop is not a merch afterthought. It is the same house as the records: East, West, and the floor in between. Limited runs. When a size is gone, it stays gone.",
    date: "21.06.2026",
    image: "/images/shop/merch-5.png",
    href: "/shop",
    cta: "Shop the drop",
  },
];

export type DateItem = {
  id: string;
  day: string;
  weekday: string;
  month: string;
  year: string;
  city: string;
  venue: string;
  country: string;
  status: "Tickets" | "Sold out" | "Free" | "Soon";
  image: string;
};

export const dates: DateItem[] = [
  {
    id: "london",
    day: "12",
    weekday: "Sat",
    month: "Sep",
    year: "2026",
    city: "London",
    venue: "Printworks",
    country: "United Kingdom",
    status: "Tickets",
    image: "/images/atmosphere/stage.jpg",
  },
  {
    id: "manchester",
    day: "19",
    weekday: "Sat",
    month: "Sep",
    year: "2026",
    city: "Manchester",
    venue: "The Warehouse Project",
    country: "United Kingdom",
    status: "Tickets",
    image: "/images/gallery/merch-1.png",
  },
  {
    id: "paris",
    day: "26",
    weekday: "Sat",
    month: "Sep",
    year: "2026",
    city: "Paris",
    venue: "Rex Club",
    country: "France",
    status: "Sold out",
    image: "/images/gallery/merch-2.png",
  },
  {
    id: "ibiza",
    day: "03",
    weekday: "Sat",
    month: "Oct",
    year: "2026",
    city: "Ibiza",
    venue: "Pacha",
    country: "Spain",
    status: "Tickets",
    image: "/images/covers/first-light.jpeg",
  },
  {
    id: "berlin",
    day: "17",
    weekday: "Sat",
    month: "Oct",
    year: "2026",
    city: "Berlin",
    venue: "://about blank",
    country: "Germany",
    status: "Tickets",
    image: "/images/covers/jungle.png",
  },
  {
    id: "amsterdam",
    day: "24",
    weekday: "Sat",
    month: "Oct",
    year: "2026",
    city: "Amsterdam",
    venue: "De School",
    country: "Netherlands",
    status: "Soon",
    image: "/images/gallery/merch-3.png",
  },
  {
    id: "saopaulo",
    day: "07",
    weekday: "Sat",
    month: "Nov",
    year: "2026",
    city: "São Paulo",
    venue: "D-Edge",
    country: "Brazil",
    status: "Tickets",
    image: "/images/covers/africa.png",
  },
  {
    id: "cairo",
    day: "21",
    weekday: "Sat",
    month: "Nov",
    year: "2026",
    city: "Cairo",
    venue: "The Garden",
    country: "Egypt",
    status: "Tickets",
    image: "/images/covers/habibi.png",
  },
];

export type Product = {
  slug: string;
  title: string;
  price: number;
  category: "Vinyl" | "Cassette" | "Apparel" | "Object";
  image: string;
  tag?: string;
  description: string;
};

export const products: Product[] = [
  {
    slug: "monopoly-vinyl",
    title: "The Monopoly of Heart — Vinyl",
    price: 36,
    category: "Vinyl",
    image: "/images/covers/tmoh.png",
    tag: "First press",
    description:
      "Black 12\" in a cream inner sleeve. The studio-at-sunset painting on the front. Seventeen tracks, one sitting.",
  },
  {
    slug: "bella-vinyl",
    title: "Bella Hadid — 12\"",
    price: 22,
    category: "Vinyl",
    image: "/images/covers/bella.png",
    description: "The fashion cut on wax. One sided, because some records should not have a B.",
  },
  {
    slug: "castlemania-vinyl",
    title: "Castlemania — Vinyl",
    price: 32,
    category: "Vinyl",
    image: "/images/shop/product-7.jpg",
    tag: "Limited",
    description: "Terracotta disc, checkered sleeve. A colourway for the late room.",
  },
  {
    slug: "habibi-cassette",
    title: "Habibi — Cassette",
    price: 18,
    category: "Cassette",
    image: "/images/covers/habibi.png",
    description:
      "Peach shell, white type, Arabic title on the spine. Made to live in a car from 1998.",
  },
  {
    slug: "another-one-cassette",
    title: "Another One — Cassette",
    price: 16,
    category: "Cassette",
    image: "/images/shop/product-2.jpg",
    description: "Clear shell, portrait J-card. The one you leave in a borrowed car.",
  },
  {
    slug: "skull-cassette",
    title: "Raw Language — Cassette",
    price: 16,
    category: "Cassette",
    image: "/images/shop/product-8.jpg",
    description: "Coral insert, sliced skull. For decks that still eat tape.",
  },
  {
    slug: "monopoly-cap",
    title: "Designed Retro Cap",
    price: 42,
    category: "Apparel",
    image: "/images/shop/merch-5.png",
    tag: "New",
    description: "Forest six-panel. Gold knot embroidery. The one from the shop window.",
  },
  {
    slug: "riviera-longsleeve",
    title: "Riviera long sleeve",
    price: 68,
    category: "Apparel",
    image: "/images/shop/merch-4.png",
    description:
      "White ringer, forest collar and cuffs. Vintage kids graphic at the heart.",
  },
  {
    slug: "smoke-cd",
    title: "Afterhours — CD",
    price: 18,
    category: "Object",
    image: "/images/shop/product-16.jpg",
    description: "Jewel case, grain portrait, the smoke still in the room.",
  },
  {
    slug: "raw-language-cd",
    title: "Raw Language — CD",
    price: 18,
    category: "Object",
    image: "/images/shop/product-18.jpg",
    description: "Ochre digipak, pink figure, teal tray. A physical for the long blend.",
  },
  {
    slug: "how-we-got-by",
    title: "How We Got By — Print",
    price: 40,
    category: "Object",
    image: "/images/shop/product-9.jpg",
    description: "Skate, grain, yellow type. 40 × 40 cm, unframed.",
  },
  {
    slug: "curtain-print",
    title: "Red Room — Print",
    price: 45,
    category: "Object",
    image: "/images/shop/product-3.jpg",
    tag: "Limited",
    description: "Curtains, tub, a cigarette. Numbered to 50.",
  },
  {
    slug: "carnival-print",
    title: "Carnival — Print",
    price: 40,
    category: "Object",
    image: "/images/shop/product-6.jpg",
    description: "Halftone beach, oversized heads. The surrealist shop poster.",
  },
  {
    slug: "artist-print",
    title: "Artist — Print",
    price: 40,
    category: "Object",
    image: "/images/shop/product-17.jpg",
    description: "Teal grain portrait. The cover they keep asking for.",
  },
  {
    slug: "smoke-print",
    title: "Smoke — Print",
    price: 40,
    category: "Object",
    image: "/images/shop/product-1.jpg",
    description: "Low angle, film grain, the exhale. 40 × 40 cm.",
  },
  {
    slug: "mina-print",
    title: "Mina — Print",
    price: 40,
    category: "Object",
    image: "/images/covers/mina.jpeg",
    description: "Black-and-white chic. A profile in a car window.",
  },
  {
    slug: "jungle-print",
    title: "Jungle — Print",
    price: 40,
    category: "Object",
    image: "/images/covers/jungle.png",
    description: "The first door he opened. Heavy stock, 40 × 40 cm.",
  },
  {
    slug: "africa-print",
    title: "Africa — Studio print",
    price: 45,
    category: "Object",
    image: "/images/covers/africa.png",
    tag: "Limited",
    description: "Giclée on heavy stock. 40 × 40 cm. Numbered to 100.",
  },
  {
    slug: "first-light-print",
    title: "First Light — Print",
    price: 40,
    category: "Object",
    image: "/images/covers/first-light.jpeg",
    description: "The red sun, the black water. 50 × 50 cm, unframed.",
  },
];

export const manifesto = {
  lede: "East is not a sample. West is not a template. The floor is the only border that matters.",
  paragraphs: [
    "Olly Molly has a knack for blurring the lines between cultures through music, seamlessly incorporating global sounds with house and electronic beats.",
    "The Corsica-born, London-based producer grew up with a Lebanese father and a French mother. Western records and Eastern records lived in the same room. He started on drums in a rock band, then guitar, then piano. At twenty he moved into production — not as a shortcut, but because a memorable song asks for patience.",
    "Daft Punk, Beethoven, Bob Marley, Michael Jackson. The through-line is not genre. It is the feeling that a record can rearrange a night.",
    "The Monopoly of Heart, his first album, is seventeen tracks of that idea: Capri for the dance, Habibi for Umm Kulthum, Africa and Jungle for the deeper weather. The Homecoming, out now, is twenty-three more — from In the Dark to Coming Home.",
    "This house is a label, a shop, a radio, and a calendar. Come for the records. Stay for the long blend.",
  ],
};

export const radioShows = [
  {
    id: "bella",
    title: "Olly Molly — Bella Hadid",
    host: "A-side",
    length: "04:12",
    src: "/audio/bella-hadid.mp3",
    cover: "/images/covers/bella.png",
  },
  {
    id: "riviera",
    title: "Riviera hour — guest mix",
    host: "Olly Molly",
    length: "Soon",
    cover: "/images/covers/tmoh.png",
  },
  {
    id: "cairo",
    title: "Cairo afterhours",
    host: "Olly Molly",
    length: "Soon",
    cover: "/images/covers/habibi.png",
  },
];

export const nav = [
  { to: "/about", label: "About" },
  { to: "/releases", label: "Releases" },
  { to: "/shop", label: "Shop" },
  { to: "/dates", label: "Dates" },
  { to: "/contact", label: "Contact" },
];
