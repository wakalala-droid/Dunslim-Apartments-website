import { money } from "./format";

/**
 * DUNSLIM APARTMENTS: SINGLE SOURCE OF CONTENT
 * ---------------------------------------------------------------------------
 * Everything a non-developer needs to change lives in this one file.
 *
 * Anything marked `CONFIRM:` is a placeholder taken from the Growth Proposal
 * (July 2026) or left deliberately blank. The Growth Proposal, Section 2.1,
 * records that Dunslim's existing listings disagree with each other on amenities,
 * room counts, prices and distances. Phase 0 of that proposal is to settle one
 * confirmed answer per unit. This file is where those answers go, once.
 *
 * Nothing in this file is invented as fact. Where a real number is not yet known,
 * the value is marked and the UI is written to degrade honestly rather than guess.
 */

// ---------------------------------------------------------------------------
// The business
// ---------------------------------------------------------------------------

export const business = {
  name: "Dunslim Apartments",
  /** Fixed by the brand guidelines (p.3). Never rewritten. */
  brandLine: "Architectural by nature. Hospitality by choice.",
  parent: "Dunslim Group, Hospitality Division",

  street: "Makeni Road",
  city: "Lusaka",
  country: "Zambia",

  /*
    Confirmed by the owner. Two lines: the first is the one shown, called and
    used for WhatsApp; the second is listed beside it so a guest who cannot get
    through has somewhere else to go rather than giving up.

    Written here in international form. Zambian numbers are often given locally
    as 0XX XXX XXXX; the leading zero is dropped and +260 takes its place, which
    is what both a `tel:` link and wa.me require.
  */
  phone: "+260 77 870 7540",
  whatsapp: "260778707540", // digits only, international format, no +
  phoneAlt: "+260 76 760 0735",
  whatsappAlt: "260767600735",
  /*
    The reservations inbox, confirmed by the owner on 11 September 2026. It
    replaces stay@dunslim-apartments.com, which was a placeholder on a domain
    with no mailbox behind it, so anything a guest sent there bounced.
  */
  email: "dunslimapartments03@gmail.com",

  /** Growth Proposal §2: licence runs through 30 June 2028. */
  licence: {
    label: "Zambia Tourism Accommodation Licence",
    validUntil: "30 June 2028",
    // CONFIRM: the licence number itself, so it can be shown in full.
    number: "",
  },

  /*
    Taken from the property's own Google Maps listing, which is where a guest
    following a link will end up, so the pin on this site and the pin they land
    on are the same place. The placeholder these replace sat 9.3km away, across
    Lusaka. A guest driving to it at night would not have found the gate.
  */
  coords: { lat: -15.4640271, lng: 28.2024538 },
  /**
   * The property's listing on Google Maps, by its permanent listing ID (cid).
   *
   * Was the app's share link, maps.app.goo.gl/PBRGcWupxdCYe8ys8, until 25
   * September 2026. That redirects to the right place but through an address
   * the Google Maps website does not always read, and in some browsers it
   * opened a blank map with no listing on it. The cid form opens the listing
   * itself, on the website and in the app.
   */
  mapsUrl: "https://maps.google.com/?cid=5083806722093660146",
  /** Plus Code, which works as an address on its own anywhere Maps is used. */
  plusCode: "G6P2+9XP",
} as const;

// ---------------------------------------------------------------------------
// Who this is for: Growth Proposal §3.1
// ---------------------------------------------------------------------------

export const audience = [
  "Corporate consultants",
  "NGO and development sector staff",
  "Relocation-phase professionals",
  "Diplomatic-adjacent visitors",
  "Returning families",
] as const;

// ---------------------------------------------------------------------------
// Self-drive car hire
// ---------------------------------------------------------------------------

/**
 * SELF-DRIVE HIRE FROM THE PROPERTY'S OWN POOL OF CARS. NOT IN THE RATE.
 *
 * The one extra service with a confirmed price, so it keeps a block of its own:
 * the rate card's converter, the FAQ and the terms all quote the figure and none
 * of them may disagree.
 *
 * HISTORY, SO NOBODY RESTORES AN OLD VERSION. Until 24 September 2026 this was
 * `fleet`: three Toyota Mark X, one tied to each apartment, "not a pool and not
 * shared", with no driver and no airport run. The owner reversed all three on
 * 24 September. The cars are a pool, a driver can be hired with one and
 * pick-ups are offered at a fee. See `extraServices` below, which is now where
 * a car is described.
 *
 * CONFIRMED BY THE OWNER: self-drive hire is K1,000 a day (8 September 2026).
 * Every car in the pool is a Toyota Mark X and the cars are for Lusaka only
 * (24 September), which REVERSES "within Lusaka or beyond" (11 September).
 * A car with a driver has no price yet: "K1,000 for all" was set on 24
 * September and withdrawn on 25 September.
 *
 * CONFIRM. Until each of these is answered the site says nothing about it. Every
 * one is a question a guest will ask before they take the keys and inventing an
 * answer would be worse than the silence:
 *   - what licence is needed and whether an international permit is asked for
 *   - insurance: who is covered and the excess on a claim
 *   - fuel: handed over full and returned full, or metered
 *   - a minimum driver age
 *   - whether a second guest on the booking may drive it
 * The terms page carries the same list. Answer them there first.
 */
export const carHire = {
  /** Every car in the pool. Owner, 24 September 2026. */
  model: "Toyota Mark X",
  /** Self-drive, a day, on top of the room. Owner, 8 September 2026. */
  selfDriveZmw: 1000,
  unit: "day",
  /** Where the cars may be driven. Lusaka only, owner, 24 September 2026. */
  area: "Lusaka",
} as const;

// ---------------------------------------------------------------------------
// Rates
// ---------------------------------------------------------------------------

/**
 * Kwacha is the base currency of this site and the only one. Every amount
 * stored anywhere in the codebase is in Kwacha, because that is what the
 * business sets its prices in and what a guest is charged.
 *
 * There is no stored dollar rate any more. One lived here, was marked as
 * needing confirmation every budgeting cycle and went stale exactly as that
 * note predicted. See the header of lib/format.ts.
 *
 * The nightly rate is confirmed: K2,000 a night, booked direct. It replaces
 * three placeholders (USD 57, 72 and 87) taken from the very platform
 * inconsistency the Growth Proposal was written to fix.
 */
export const rates = {
  currencyBase: "ZMW" as const,

  /**
   * The book-direct promise and the ONLY discount setting on the site.
   *
   * It does three jobs and they cannot disagree: it derives the published rate
   * from the direct one, it is the figure every line of copy quotes and it is
   * the saving shown at checkout. A second setting used to add a further twelve
   * per cent on top of this to invent a platform price, which made the site
   * display a nineteen per cent saving beside a ten per cent promise. Removed.
   */
  directDiscountPct: 10,

  /** Long-stay ladder. Applied automatically, shown before payment. */
  /*
    Set by the owner, 11 September 2026: one to five nights at the flat rate,
    ten per cent off from six nights and fifteen per cent from fifteen. Each
    band comes off the direct rate, not off the band above it.

    ELEVEN TO FOURTEEN NIGHTS sits in the gap the owner left between "6 to 10
    days, 10%" and "15+ days, 15%". It takes ten per cent, because a stay is
    never charged more per night for being longer.
  */
  longStay: [
    { minNights: 6, discountPct: 10, label: "Six nights or more" },
    { minNights: 15, discountPct: 15, label: "Fifteen nights or more" },
  ],

  /**
   * Drip pricing is prohibited (Elite Builder System, conversion_psychology.md).
   * Everything below is included in the displayed nightly rate. There are no
   * fees added at the payment step. If a real fee is ever introduced it must be
   * declared here and shown from the first price the guest ever sees.
   */
  included: [
    /*
      ONE POOL, ON THE PROPERTY, SHARED BY THE THREE APARTMENTS.

      Confirmed by the owner, 7 September 2026, including that it is shared
      rather than one each. It sits in `included` and not in any apartment's
      amenity list for exactly that reason: those lists are headed "With this
      residence" and a guest reading three of them would otherwise count three
      pools. The wording carries "shared" so nobody arrives expecting their own.

      CONFIRM, and worth having before the summer: whether it is heated, whether
      it is fenced or gated (the first thing a family with a small child asks),
      and the hours it can be used. The site says none of these yet.
    */
    "The swimming pool, shared with the other apartments",
    "Housekeeping",
    "Linen and towels",
    "Water and electricity",
    "Wi-Fi",
    "Secure parking",
  ],
} as const;

// ---------------------------------------------------------------------------
// The grounds: outside the apartments and the pool
// ---------------------------------------------------------------------------

/**
 * The owner's photographs of the outside, sent 14 September 2026.
 *
 * Shared by all three apartments, so they live here and not in any one
 * residence's `photos`. That list feeds the card cover, the checkout thumbnail
 * and the WhatsApp share image and a building shot there would make three
 * different apartments look identical.
 *
 * Captions say only what is in the frame. The pool shots show a lit section in
 * red and another in blue; that is not written up as a children's pool or a
 * second pool, because nobody has said so. One pool, shared, is what is
 * confirmed (see `rates.included`).
 */
export const grounds = [
  { id: "grounds-front", caption: "The apartments from the courtyard" },
  { id: "grounds-pool-1", caption: "The pool at night, shared by the apartments" },
  { id: "grounds-terrace", caption: "Tables outside, for eating in the open air" },
  { id: "grounds-lawn", caption: "The lawn in front of the apartments" },
  { id: "grounds-pool-2", caption: "The pool, lit up after dark" },
  { id: "grounds-pool-3", caption: "The water feature at the edge of the pool" },
] as const;

// ---------------------------------------------------------------------------
// The residences
// ---------------------------------------------------------------------------

export type Residence = {
  slug: string;
  name: string;
  /** One line, ranged left, no marketing adjectives. */
  summary: string;
  bedrooms: number;
  sleeps: number;
  /** Square metres. 0 = not yet measured. */
  area: number;
  /**
   * THE PRICE A GUEST PAYS, per night, booking direct, in Kwacha.
   *
   * Deliberately the direct price and not the headline one. The owner sets what
   * a guest actually hands over; the higher published rate that the ten per cent
   * book-direct discount comes off is derived from this in pricing.ts. Storing
   * it the other way round meant the round number was the one nobody pays, and
   * the discount maths landed on K1,999.80 for a night that is advertised at
   * K2,000.
   */
  directNightlyZmw: number;
  /**
   * The person the apartment is named for. Optional: Mulima has none yet.
   *
   * Kept short on purpose. This is a serviced apartment, not a museum label.
   * A guest choosing where to stay will read three sentences about a president
   * and will not read twelve.
   */
  namedAfter?: { person: string; lived: string; note: string };
  /**
   * The one thing this apartment has that the other two do not.
   *
   * All three are two bedrooms, sleep four and cost K2,000, so on the residence
   * step of checkout they rendered as three identical cards and the guest was
   * asked to choose with nothing to choose on. This is the line that answers it,
   * and it is deliberately one concrete object rather than an adjective.
   */
  standout: string;
  /** Longest-form description. Two or three sentences, plainly written. */
  description: string[];
  /**
   * What comes with this residence.
   *
   * Only what is in or attached to this apartment. The car used to lead every
   * list, back when each apartment had one of its own; since 24 September 2026
   * the cars are a shared pool hired as an extra, so it sits with the other
   * extras in `extraServices` and not here. These are written into each
   * residence so that the machine-readable description of each apartment
   * carries them too: search engines read `amenityFeature` per unit.
   */
  amenities: string[];
  /**
   * THE PHOTOGRAPH THAT OPENS THE APARTMENT'S OWN PAGE.
   *
   * A key in the photo manifest, exactly like the entries in `photos`, but held
   * apart from them because it does a different job. Each of the three doors
   * carries a brass plaque with the apartment's name on it, and that is the
   * frame the owner asked to lead with: a guest arriving on
   * /residences/rupiah-banda sees the door they will actually stand in front
   * of, with RUPIAH BANDA on it, before they see a single room. (That plaque
   * read KAUNDA when it was photographed; scripts/repaint-door-plaque.py.)
   *
   * It is a separate field rather than simply the first entry in `photos`
   * because `photos[0]` is not only the page hero. It is also the cover on
   * every residence card, the thumbnail in the booking flow and the picture
   * that renders when a link is pasted into WhatsApp, which is how this
   * property spreads in Lusaka. Three cards side by side, each showing a
   * close-up of a door, would give a guest choosing between them nothing to
   * choose on. The door opens the page; a room still sells the card.
   *
   * Optional. Leave it out and the page falls back to `photos[0]`, exactly as
   * it behaved before, so a fourth apartment added without a door photograph
   * still renders.
   */
  hero?: string;
  /**
   * Photo slots. `id` is a key in the photo manifest (src/lib/photos.ts),
   * which maps to a file in /public/photos. Replace the file, keep the key.
   */
  photos: { id: string; caption: string }[];
};

/**
 * CONFIRM: areas and amenities. Bedrooms, sleeps and rates are confirmed:
 * two bedrooms in every apartment, four guests maximum, K2,000 a night direct.
 *
 * The names are confirmed: Mandela, Mulima and Rupiah Banda. They replace the
 * placeholder Residence One / Two / Three and the slugs follow them, so the
 * addresses read /residences/mandela rather than /residences/residence-one.
 *
 * The third was Kaunda until 22 October 2026, when the owner renamed it Rupiah
 * Banda. The site was already open to Google by then, so /residences/kaunda
 * redirects (next.config.mjs), and the slug is also the handle AI-BOS knows the
 * unit by: its "Web address on your own site" must read rupiah-banda too.
 */
export const residences: Residence[] = [
  {
    slug: "mandela",
    name: "Mandela",
    summary: "Two bedrooms, and a table long enough to work at.",
    standout: "A table for six a step inside the front door, with the living room beyond it",
    bedrooms: 2,
    sleeps: 4,
    area: 0,
    directNightlyZmw: 2000,
    namedAfter: {
      person: "Nelson Mandela",
      lived: "1918 to 2013",
      note: "South Africa's first democratically elected president. Before that, twenty-seven years a prisoner. Lusaka gave the African National Congress a home through its long years in exile. Mandela came here within weeks of walking free in 1990.",
    },
    description: [
      "The front door opens onto the dining table, with the living room beyond it. The table seats six, which is where anyone here to work ends up spreading out, and the kitchen handles a good deal more than coffee.",
      "Housekeeping comes on set days, so you know when to expect us. The entrance is your own.",
    ],
    amenities: [
      "Two bedrooms",
      "Dining table, seats six",
      "Full kitchen",
      "Air conditioning",
      "In-room safe",
      "Secure parking, one vehicle",
    ],
    hero: "r1-door",
    photos: [
      { id: "r1-living-1", caption: "Living room, from the entrance" },
      { id: "r1-living-2", caption: "Living room" },
      { id: "r1-living-3", caption: "The coffee table" },
      { id: "r1-living-4", caption: "The armchairs, by the window" },
      { id: "r1-living-5", caption: "The armchairs, closer" },
      { id: "r1-living-6", caption: "The television wall" },
      { id: "r1-dining-1", caption: "Dining table, through to the living room" },
      { id: "r1-dining-2", caption: "Dining table, seats six" },
      { id: "r1-dining-3", caption: "Dining table, by the window" },
      { id: "r1-kitchen-1", caption: "Kitchen, fridge and microwave" },
      { id: "r1-kitchen-2", caption: "Worktop and extractor" },
      { id: "r1-kitchen-3", caption: "Oven and hob" },
      { id: "r1-kitchen-4", caption: "Kitchen sink" },
      { id: "r1-kitchen-5", caption: "Crockery, and the microwave" },
      { id: "r1-bedroom-1", caption: "Main bedroom" },
      { id: "r1-bedroom-2", caption: "Main bedroom, the bed" },
      { id: "r1-bedroom-3", caption: "Second bedroom" },
      { id: "r1-bath-1", caption: "Main bathroom" },
      { id: "r1-bath-2", caption: "Main bathroom, the shower" },
      { id: "r1-bath-3", caption: "Main bathroom, the basin" },
      { id: "r1-bath-4", caption: "Main bathroom, closer" },
      { id: "r1-bath-5", caption: "Second bathroom, shower and basin" },
      { id: "r1-bath-6", caption: "Second bathroom" },
      { id: "r1-bath-7", caption: "Second bathroom, the bath" },
      { id: "r1-hall-1", caption: "The hall to the bedrooms" },
      { id: "r1-hall-2", caption: "Through to the bedrooms" },
      { id: "r1-detail-1", caption: "Linen shelf, and the safe" },
      { id: "r1-detail-2", caption: "The safe" },
      { id: "r1-detail-3", caption: "On the table" },
    ],
  },
  {
    slug: "mulima",
    name: "Mulima",
    summary: "Two bedrooms. Works for two colleagues, or a family.",
    standout: "A cot fits in the second bedroom and the living room holds a meeting",
    bedrooms: 2,
    sleeps: 4,
    area: 0,
    directNightlyZmw: 2000,
    description: [
      "Two bedrooms off a shared living room. It works just as well for two colleagues travelling together as for a family back in Lusaka.",
      "We can put a cot in the second bedroom if you need one. The living room is big enough to hold a meeting without shifting furniture.",
    ],
    amenities: [
      "Two bedrooms",
      "Dining table, seats six",
      "Full kitchen",
      "Air conditioning",
      "In-room safe",
      "Secure parking, one vehicle",
    ],
    hero: "r2-door",
    photos: [
      { id: "r2-living-1", caption: "Living room" },
      { id: "r2-living-2", caption: "Living room, from the dining end" },
      { id: "r2-living-3", caption: "The armchairs, in the afternoon" },
      { id: "r2-living-4", caption: "The armchairs" },
      { id: "r2-living-5", caption: "The coffee table" },
      { id: "r2-living-6", caption: "The sofa" },
      { id: "r2-living-7", caption: "On the coffee table" },
      { id: "r2-living-8", caption: "The lit wall panel" },
      { id: "r2-dining-1", caption: "Dining table, seats six" },
      { id: "r2-dining-2", caption: "Dining table, closer" },
      { id: "r2-kitchen-1", caption: "Kitchen" },
      { id: "r2-kitchen-2", caption: "Fridge and microwave" },
      { id: "r2-kitchen-3", caption: "Kitchen sink" },
      { id: "r2-kitchen-4", caption: "The extractor" },
      { id: "r2-kitchen-5", caption: "Oven and extractor" },
      { id: "r2-kitchen-6", caption: "The oven" },
      { id: "r2-bedroom-1", caption: "Main bedroom" },
      { id: "r2-bedroom-2", caption: "Main bedroom, the bed" },
      { id: "r2-bedroom-3", caption: "Main bedroom, the window" },
      { id: "r2-bedroom-4", caption: "Second bedroom" },
      { id: "r2-bath-1", caption: "The marble bathroom" },
      { id: "r2-bath-2", caption: "The marble bathroom, the shower" },
      { id: "r2-bath-4", caption: "The marble bathroom, and the bath" },
      { id: "r2-bath-5", caption: "The marble bathroom, the bath" },
      { id: "r2-bath-6", caption: "The marble bathroom, the basin" },
      { id: "r2-bath-3", caption: "The second shower room" },
      { id: "r2-hall-1", caption: "The hall to the bedrooms" },
      { id: "r2-detail-1", caption: "The safe" },
    ],
  },
  {
    slug: "rupiah-banda",
    name: "Rupiah Banda",
    summary: "Two bedrooms. Room for a team, or family visiting.",
    standout: "Parking for two vehicles and a wall of open shelving between the dining table and the hall",
    bedrooms: 2,
    sleeps: 4,
    area: 0,
    directNightlyZmw: 2000,
    namedAfter: {
      person: "Rupiah Banda",
      lived: "1937 to 2022",
      note: "Zambia's fourth president, from 2008 to 2011. A diplomat before he was a politician, he was Zambia's first ambassador to Egypt at twenty-seven, then ambassador in Washington and the country's voice at the United Nations. When he lost the 2011 election he accepted the result and handed over power peacefully.",
    },
    description: [
      "Two bedrooms and a living room that seats everyone, whether that is a work team or family.",
      "Best value on a longer stay, where the weekly and monthly rates really start to count.",
    ],
    amenities: [
      "Two bedrooms",
      "Dining table, seats six",
      "Full kitchen",
      "Air conditioning",
      "In-room safe",
      "Secure parking, two vehicles",
    ],
    hero: "r3-door",
    photos: [
      { id: "r3-living-1", caption: "Living room" },
      { id: "r3-living-2", caption: "Living room, the coffee table" },
      { id: "r3-living-3", caption: "Living room, from the dining end" },
      { id: "r3-living-4", caption: "On the coffee table" },
      { id: "r3-living-5", caption: "The coffee table" },
      { id: "r3-dining-1", caption: "Dining table, and the shelving" },
      { id: "r3-dining-2", caption: "Dining table, through to the hall" },
      { id: "r3-dining-3", caption: "Dining table, seats six" },
      { id: "r3-dining-4", caption: "The shelving" },
      { id: "r3-kitchen-1", caption: "Kitchen" },
      { id: "r3-kitchen-2", caption: "Fridge and microwave" },
      { id: "r3-kitchen-3", caption: "Oven and extractor" },
      { id: "r3-kitchen-4", caption: "The extractor" },
      { id: "r3-kitchen-5", caption: "Kitchen sink" },
      { id: "r3-bedroom-1", caption: "Main bedroom" },
      { id: "r3-bedroom-2", caption: "Main bedroom, the bed" },
      { id: "r3-bedroom-3", caption: "Second bedroom" },
      { id: "r3-bedroom-4", caption: "Second bedroom, from the door" },
      { id: "r3-bedroom-5", caption: "Second bedroom, the wardrobes" },
      { id: "r3-bedroom-6", caption: "Second bedroom, the bed" },
      { id: "r3-bath-1", caption: "Main bathroom" },
      { id: "r3-bath-2", caption: "Second bathroom, shower and basin" },
      { id: "r3-bath-3", caption: "Second bathroom, the basin" },
      { id: "r3-bath-4", caption: "Second bathroom" },
      { id: "r3-bath-5", caption: "Second bathroom, with a bath" },
      { id: "r3-detail-1", caption: "The safe" },
    ],
  },
];

export const getResidence = (slug: string) => residences.find((r) => r.slug === slug);

/**
 * The largest party the property will take, in any apartment. Four.
 *
 * Derived from the apartments rather than written down beside them, so it can
 * never disagree with them. Every guest selector on the site counts up to this,
 * which is what stops a guest choosing six, walking through the dates step, and
 * being told at the end that nothing here sleeps six, a dead end the form used
 * to allow because its options were hardcoded 1 to 6 in two separate files.
 */
export const maxGuests = Math.max(...residences.map((r) => r.sleeps));

// ---------------------------------------------------------------------------
// What decides the booking
//
// Research finding: in Lusaka, backup power, water and security are conversion
// features, not footnotes. Competing listings lead with them.
// CONFIRM: every claim below must be true of all three units before launch.
// ---------------------------------------------------------------------------

/**
 * The four things a guest asks about before anything else.
 *
 * All four are CONFIRMED TRUE by the owner. They were written before that and
 * carried a warning not to publish them unverified, which has now been lifted.
 *
 * `detail` is an internal note, never rendered. What it asks for is no longer
 * whether the claim holds but the specifics behind it, which are worth having
 * because a number always outsells an adjective: "eight hours of backup" beats
 * "we have backup power" and a measured speed beats "fast enough".
 */
export const assurances = [
  {
    title: "The power stays on",
    body: "We have backup power. When the grid goes down, the lights, the fridge and the Wi-Fi keep running.",
    detail: "Confirmed. Still worth having: what the backup is and how many hours it holds.",
  },
  {
    title: "We store our own water",
    body: "There is a tank on the property. If the council supply is cut, you can still shower and cook.",
    detail: "Confirmed. Still worth having: tank size, or whether it is a borehole.",
  },
  {
    title: "Gated, with a guard at night",
    body: "The gate is manned overnight and you park inside it, not out on the road.",
    detail: "Confirmed. Still worth having: guarding hours and which company.",
  },
  {
    title: "Wifi that caters for all needs",
    body: "Reliable, high-speed Wi-Fi throughout the apartment.",
    detail: "Confirmed. Still worth having: the measured speed, up and down.",
  },
] as const;

// ---------------------------------------------------------------------------
// Arrival
// ---------------------------------------------------------------------------

export const arrival = {
  checkIn: "14:00",
  checkOut: "10:00",
  /** Direct-booking perk, honoured at checkout. */
  lateCheckOut: "12:00",
  /*
    CONFIRM: the free-cancellation window was withdrawn 8 September 2026 and no
    replacement figure has been set. Do not put an hours number back here, or
    on any page that used to read one from here, until the owner gives one.
    Until then the terms page says plainly that cancellation terms are agreed
    in writing at confirmation, which needs no number to be true.
  */
  /*
    CONFIRM: is self check-in available, or is it always a met-on-arrival
    handover? An airport pick-up is an extra a guest may not book (24
    September 2026), so a late arrival who comes by taxi still needs whatever
    this answers.
  */
  selfCheckIn: false,
} as const;

// ---------------------------------------------------------------------------
// How a guest actually pays
// ---------------------------------------------------------------------------

export type MobileMoneyAccount = {
  /** As a guest would recognise it: "MTN Mobile Money", "Airtel Money". */
  network: string;
  /** International form, spaced for reading: "+260 76 760 0735". */
  number: string;
  /**
   * The name that comes up on the payer's screen before they confirm.
   *
   * Optional, and not set yet. When it is, the panel prints it and tells the
   * guest to stop if the screen says anything else, which is the cheapest fraud
   * check this site has. Until then the panel still tells them to check the
   * name, it just cannot say what to expect.
   */
  accountName?: string;
};

export type BankAccount = {
  /** ISO code, for the guest: "ZMW", "USD". */
  currency: string;
  /** How it reads on screen: "Kwacha account". */
  label: string;
  number: string;
};

/**
 * WHERE THE MONEY GOES, AND WHY THIS IS EMPTY UNTIL THE OWNER FILLS IT
 * ---------------------------------------------------------------------------
 * Until 12 September 2026 a guest finished the booking form and was told that
 * payment instructions would follow "within a few hours". A guest ready to pay
 * at midnight could not, and every booking needed the owner awake to progress.
 * The confirmation screen and /pay now show exactly how to pay, the moment the
 * request is sent.
 *
 * THE ACCOUNTS BELOW CAME FROM THE OWNER ON 12 SEPTEMBER 2026. The bank lines
 * are quoted exactly as they were sent. A wrong account number is not a typo on
 * a website: it is a guest's money gone to a stranger, unrecoverable, with the
 * business named on the receipt. Change nothing here from memory or inference.
 *
 * STILL CONFIRM, and the panel is written so that none of it is asserted until
 * it is:
 *   - the registered name on each mobile money wallet, so the panel can tell a
 *     guest what name to expect before they press confirm
 *   - which network each of the two numbers is really on. The networks below
 *     are read off the Zambian prefixes (076 MTN, 077 Airtel) and a ported
 *     number would make that wrong
 *   - the swift code, for a guest paying the dollar account from abroad
 *   - the exact registered account name, if it is not plain "Dunslim Apartments"
 */
export const payments = {
  mobileMoney: [
    { network: "MTN Mobile Money", number: business.phoneAlt },
    { network: "Airtel Money", number: business.phone },
  ] as MobileMoneyAccount[],

  bank: {
    /* Atlas Mara Zambia became Access Bank Zambia in 2022. Both names are here
       because the branch, the paperwork and half of Lusaka still say the first
       one, while a guest searching their banking app needs the second. */
    bankName: "Access Bank Zambia, formerly Atlas Mara",
    branch: "001, Lusaka Corporate",
    accountName: business.name,
    accounts: [
      { currency: "ZMW", label: "Kwacha account", number: "0016170469013" },
      { currency: "USD", label: "US dollar account", number: "0016170469024" },
    ] as BankAccount[],
    /** For a guest paying the dollar account from abroad. CONFIRM with the bank. */
    swift: "",
  },

  /**
   * The full amount, before the stay. Set by the owner, 12 September 2026.
   *
   * This is why "Pay on arrival" is no longer one of the payment choices: it
   * contradicted this policy on the same screen that states it.
   */
  fullAmountUpFront: true,
};

/** Is there anything real to show a guest yet? */
export const canPayNow = () =>
  payments.mobileMoney.length > 0 || payments.bank.accounts.length > 0;

/**
 * Road time from the airport, in minutes.
 *
 * Derived from the measured neighbourhood entry rather than stored beside it.
 * There was an `arrival.airportMinutes: 0` here carrying a CONFIRM while the
 * real figure sat thirty lines below in `neighbourhood`, measured by road and
 * already rendered on the location page. Two homes for one number, one of them
 * a placeholder that would have been read as "we do not know".
 *
 * A function rather than a constant because `neighbourhood` is declared after
 * this point in the file and the value is only ever needed at render time.
 */
export const airportMinutes = () =>
  neighbourhood.find((p) => p.kind === "Airport")?.minutes ?? 0;

// ---------------------------------------------------------------------------
// The neighbourhood. Growth Proposal §2.1 records that distances currently
// disagree across listings. One confirmed set of numbers replaces them.
// ---------------------------------------------------------------------------

export type Place = {
  name: string;
  kind: string;
  /** Road distance from the gate, in kilometres. A fact that does not change. */
  km: number;
  /** Typical driving time. An estimate that does change. See the note below. */
  minutes: number;
  mode: "drive" | "walk";
};

/*
 * Measured by road from the property's own map pin, not guessed and not copied
 * from the old listings, which is what the Growth Proposal found disagreeing
 * with each other in the first place.
 *
 * Both numbers are shown deliberately. The kilometres are a fact and stay put;
 * the minutes are free-flowing driving time and Lusaka traffic does what it
 * likes with them, so they are rounded to five minutes rather than presented
 * as though anyone could hold them to the minute.
 *
 * Leave `km: 0` and the place renders as "distance to confirm".
 */
export const neighbourhood: Place[] = [
  { name: "Kenneth Kaunda International Airport", kind: "Airport", km: 37.6, minutes: 55, mode: "drive" },
  { name: "Lusaka city centre", kind: "Business district", km: 12.4, minutes: 25, mode: "drive" },
  { name: "Makeni Mall", kind: "Shops and pharmacy", km: 8.7, minutes: 20, mode: "drive" },
  { name: "Lusaka Golf Club", kind: "Club", km: 17.1, minutes: 30, mode: "drive" },
  { name: "Lusaka National Museum", kind: "Museum", km: 13.9, minutes: 25, mode: "drive" },
  { name: "Levy Junction", kind: "Shopping and dining", km: 13.4, minutes: 25, mode: "drive" },
];

// ---------------------------------------------------------------------------
// Extra services
// ---------------------------------------------------------------------------

/**
 * EVERYTHING A GUEST CAN ADD TO A STAY, EACH AT A FEE ON TOP OF THE ROOM.
 *
 * The owner's list, 24 September 2026. It replaced the homepage band "A Toyota
 * Mark X, yours to hire", which the owner turned down: the band said the car
 * was not a pool and that there was "no driver either way". Neither is
 * true any more. The owner asked for its own tab instead, so this list feeds
 * the /extra-services page, the homepage band that points to it and the tick
 * boxes on the booking form, which send the guest's choices with the request.
 *
 * Declared after `neighbourhood` because the airport line reads the measured
 * drive time from it. A `const` cannot be read before it is declared.
 *
 * THE LIST IS THE OWNER'S OWN, AS WRITTEN IN THEIR MESSAGE, AND NOTHING ELSE.
 * On 25 September 2026 the owner said "we aren't sure about those services"
 * and "just do as the screenshots say". So the eight services are the eight
 * in that message, in its order and as near its wording as reads cleanly, and
 * nothing is added to them. Laundry, which was added on the strength of an
 * older FAQ, came off. The owner's "car hire in all major cities of lusaka"
 * went back on as "Car hire across Lusaka", since the cars are Lusaka only.
 *
 * PRICES. The owner's message said pick-ups come "at an additional fee" and
 * gave no figures, so that is what the page says. A K1,000 flat fee was set
 * and then withdrawn on 24 and 25 September. The one price that stands is
 * self-drive hire at K1,000 a day, which the owner set on 8 September, before
 * any of this. Add `priceZmw` to a service only when the owner gives a figure
 * for it; the page picks it up with no other change.
 */
export type ExtraService = {
  /** Stable key. The page maps it to an icon. */
  id: string;
  title: string;
  body: string;
  /** Confirmed price in Kwacha. Leave out when the owner has not given one. */
  priceZmw?: number;
  /** What the price is for, as it reads after the figure: "a day". */
  priceLabel?: string;
};

export const extraServices: { heading: string; items: ExtraService[] }[] = [
  {
    heading: "Getting here and away",
    items: [
      {
        id: "airport",
        title: "Airport pick-up and drop-off",
        body: `We meet you at Kenneth Kaunda International, bring you to the apartment and take you back for your flight home. The drive is about ${airportMinutes()} minutes.`,
      },
      {
        id: "bus",
        title: "Inter-city bus station pick-up and drop-off",
        body: "We collect you from the inter-city bus station and take you back when you leave.",
      },
    ],
  },
  {
    heading: "Cars",
    items: [
      {
        id: "self-drive",
        title: "Car hire from our own pool of cars",
        body: `Every car is a ${carHire.model}, yours to drive around ${carHire.area} for as long as you hire it.`,
        priceZmw: carHire.selfDriveZmw,
        priceLabel: `a ${carHire.unit}`,
      },
      {
        id: "driver",
        title: "Car hire with a full-time driver",
        body: `A ${carHire.model} with a driver who stays with you for the whole hire, around ${carHire.area}.`,
      },
      {
        id: "across-lusaka",
        title: "Car hire across Lusaka",
        body: "We can arrange a car for you in any of the main parts of Lusaka.",
      },
    ],
  },
  {
    heading: "Seeing Lusaka and Zambia",
    items: [
      {
        id: "shopping",
        title: "Guided shopping trips within Lusaka",
        body: "Someone who knows the city takes you to the markets, malls and shops worth your time.",
      },
      {
        id: "tours",
        title: "Tailored tour packages of Lusaka and Zambia",
        body: "Tours of Lusaka and further into Zambia, planned around your dates and what you want to see.",
      },
      {
        id: "flights",
        title: "Domestic flights within Zambia",
        body: "We arrange flights within Zambia for you, for a trip to another city during your stay.",
      },
    ],
  },
];

/** Every service in one flat list, in page order. */
export const allExtraServices = extraServices.flatMap((g) => g.items);

/**
 * "K1,000 a day", or "Additional fee" when the owner has given no figure,
 * which is the owner's own wording for the pick-ups.
 */
export const extraPrice = (s: ExtraService) =>
  s.priceZmw ? `${money(s.priceZmw)} ${s.priceLabel ?? ""}`.trim() : "Additional fee";

// ---------------------------------------------------------------------------
// Reviews
//
// The Growth Proposal (§2.2) records that no listing currently carries a
// calculated review score. Not because reviews are bad, but because there are
// not yet enough verified bookings to produce one. Nothing is invented here.
// Add entries only when they are real and the guest has given permission.
// ---------------------------------------------------------------------------

export type Review = { quote: string; name: string; role: string; source: string };

export const reviews: Review[] = [];

// ---------------------------------------------------------------------------
// Questions guests actually ask before booking
// ---------------------------------------------------------------------------

/*
 * These answers are RENDERED TO GUESTS on /rates.
 *
 * Three of them shipped with editorial notes still attached, so the live page
 * told visitors "We have backup power... CONFIRM: say what the backup is", and
 * answered "Can you arrange an airport pick-up?" with nothing but the note. The
 * notes have been taken out of the copy; anything still unknown is now a
 * comment, which is the only place a note to ourselves belongs.
 *
 * The rule: never put a CONFIRM inside a string that reaches a page. Put it
 * above the line, where a guest cannot read it.
 */
export const faqs = [
  {
    q: "What happens if the power goes out?",
    // Worth adding once known: what the backup is and how many hours it holds.
    a: "We have backup power, so the lights, sockets and Wi-Fi stay on.",
  },
  {
    q: "How do I get in if I arrive late?",
    a: "Give us your rough arrival time when you book. Whatever time you land, someone will be at the apartment with the keys.",
  },
  {
    q: "How do I pay?",
    /*
      THE CARDS CAME OUT, 12 September 2026, when nothing on the site or behind
      it could take one. THEY CAME BACK, 29 November 2026: Dunslim's Lenco
      account went live in AI-BOS, and the screen after the booking form now
      takes an Airtel, MTN or Zamtel prompt and any bank's Visa or Mastercard
      (PAYMENTS.md, stage two). If the Lenco account is ever disconnected, the
      booking form stops offering them by itself but this answer does not, so
      change it back too. Same for `paymentAccepted` in StructuredData.tsx.
    */
    a: "Online, the moment you book: Airtel, MTN or Zamtel mobile money with a prompt on your phone, or a Visa or Mastercard from any bank. Your booking is confirmed as soon as the payment arrives. You can also pay by bank transfer, to the accounts on our payment page. The full amount is due up front and you see the whole total before you pay anything.",
  },
  /*
    Yes again, as of 24 September 2026. It was withdrawn on 8 September and the
    answer here was "No, there is no airport transfer"; the owner has since
    brought pick-ups back as a paid extra. See `extraServices`.
  */
  {
    q: "Can you pick me up from the airport?",
    a: `Yes, at an additional fee. Tick it when you book or send us a message and we will meet you at Kenneth Kaunda International. The drive to the apartment is about ${airportMinutes()} minutes. We collect from the inter-city bus station too.`,
  },
  {
    q: "Can I hire a car?",
    a: `Yes. Every car is a ${carHire.model}. Drive one yourself for ${money(carHire.selfDriveZmw)} a ${carHire.unit} or have one with a full-time driver, at an additional fee. The cars are for use in ${carHire.area} only and are not part of the nightly rate.`,
  },
  {
    q: "Is there a pool?",
    // Worth adding once known: heated or not, whether it is gated, and the
    // hours. A family with a small child asks the second of those first.
    a: "Yes. There is one pool on the property, shared by the apartments, and using it is included in your rate.",
  },
  {
    q: "Is there security at night?",
    // Worth adding once known: the exact guarding hours and which company.
    a: "Yes. The gate is manned overnight and you park inside it.",
  },
  {
    /*
      Replaced "Can I stay for a month or longer?" on the owner's instruction,
      14 September 2026. The long-stay ladder is already on the rate card and
      has its own page, so nothing a guest needs went with it. The owner's
      words: hand washing at a charge and laundry shops nearby. No price is
      given because none has been.
    */
    q: "Do you offer laundry services?",
    a: "Yes. We can hand wash your clothes for a charge. There are also laundry shops close by.",
  },
  {
    q: "Is it cheaper to book here than on other platforms?",
    a: `Yes. Booking here is ${rates.directDiscountPct}% cheaper than the platforms, every time. There is no booking fee.`,
  },
] as const;

// ---------------------------------------------------------------------------
// Navigation: fixed by the brand guidelines, p.16 (website header).
// ---------------------------------------------------------------------------

export const nav = [
  { href: "/residences", label: "Residences" },
  { href: "/rates", label: "Rates" },
  /*
    FOR THE BRAND CUSTODIAN TO CONFIRM.

    The guidelines fix the header at four items and this makes it five with the
    Book button. It was added because the homepage tells guests that most people
    who stay here are in Lusaka for work and the page written for exactly those
    guests was reachable only from the footer. If the four-item rule is to hold,
    the right move is to take this back out and give long stays a prominent link
    inside /rates instead, rather than leaving it where it was.
  */
  { href: "/long-stays", label: "Long stays" },
  /*
    Added on the owner's instruction, 24 September 2026 ("rather have another
    tab called extra services"). Six with the Book button, against the brand
    book's four: the same question for the custodian as the item above.
  */
  { href: "/extra-services", label: "Extra services" },
  { href: "/location", label: "Location" },
] as const;

/**
 * Secondary destinations. Not in the header, listed in the footer, linked in
 * context from wherever they are relevant.
 */
export const secondaryNav = [
  { href: "/terms", label: "Booking terms" },
] as const;
