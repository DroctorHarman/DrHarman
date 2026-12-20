export const clinic = {
  doctor: {
    en: "Dr. Harman Saber Nanekeli",
    ar: "د. هەرمان صابر نانەکەلی",
    ku: "د. هەرمان صابر نانەکەلی",
  },
  phone: "+964 750 357 7951",
  phoneHref: "+9647503577951",
  whatsappNumber: "9647503577951",
  hospitalWebsite: "https://www.cmcph.net",
  googleBusinessUrl: "https://share.google/Z4LCv21y8dwWzAICk",
  portrait: "/images/dr-harman-portrait.jpg",
  instagram: "doctorharman",
  instagramUrl: "https://instagram.com/doctorharman",
  facebookUrl: "https://www.facebook.com/DrHarmanClinic/",
  orcid: "0009-0005-2460-2297",
  orcidUrl: "https://orcid.org/0009-0005-2460-2297",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=CMC+Private+Hospital+Koya+Street+Erbil",
  hours: [
    { day: "Saturday", open: "16:00", close: "19:30" },
    { day: "Sunday", open: "16:00", close: "19:30" },
    { day: "Monday", open: "16:00", close: "19:30" },
    { day: "Tuesday", open: "16:00", close: "19:30" },
    { day: "Wednesday", open: "16:00", close: "19:30" },
    { day: "Thursday", open: null, close: null },
    { day: "Friday", open: null, close: null },
  ],
};

const WEEKDAY_BY_INDEX = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
] as const;

export type ClinicDay = (typeof clinic.hours)[number]["day"];

export type SpecialHoursEntry = {
  /** First YYYY-MM-DD the override applies (inclusive). */
  validFrom: string;
  /** Last YYYY-MM-DD the override applies (inclusive). */
  validThrough: string;
  /** Displayed on the site in all three languages. */
  label: { en: string; ku: string; ar: string };
  /** English weekday names the override covers; omit = every day in the range. */
  days?: ClinicDay[];
  /** null = closed on covered days; otherwise the temporary open/close times. */
  opens: string | null;
  closes: string | null;
};

/**
 * Holiday / Ramadan hour overrides (P3). EMPTY = normal Sat–Wed 16:00–19:30 schedule.
 * Add entries when Dr. Harman provides dates — on-page notice, booking validation,
 * live open/closed status and JSON-LD all pick them up automatically.
 */
export const SPECIAL_HOURS: SpecialHoursEntry[] = [];

/** Override in effect for a YYYY-MM-DD date + weekday, or null when the normal schedule applies. */
export function specialHoursFor(
  dateStr: string,
  day: ClinicDay,
  entries: SpecialHoursEntry[] = SPECIAL_HOURS,
): SpecialHoursEntry | null {
  for (const s of entries) {
    if (dateStr < s.validFrom || dateStr > s.validThrough) continue;
    if (s.days && !s.days.includes(day)) continue;
    return s;
  }
  return null;
}

const ALL_DAYS: ClinicDay[] = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

/** JSON-LD OpeningHoursSpecification entries for timed overrides (closures are shown on-page only). */
export function specialHoursSpecs(entries: SpecialHoursEntry[] = SPECIAL_HOURS) {
  return entries
    .filter((s): s is SpecialHoursEntry & { opens: string; closes: string } =>
      Boolean(s.opens && s.closes),
    )
    .map((s) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: (s.days ?? ALL_DAYS).map((d) => `https://schema.org/${d}`),
      opens: s.opens,
      closes: s.closes,
      validFrom: s.validFrom,
      validThrough: s.validThrough,
    }));
}

/** WhatsApp deep link to the clinic number, with optional localized prefilled message. */
export function whatsappUrl(message?: string): string {
  const base = `https://wa.me/${clinic.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** Returns the weekday for a YYYY-MM-DD string, or null if the date is invalid. */
export function getClinicDayForDate(dateStr: string): ClinicDay | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return null;
  const [year, month, day] = dateStr.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    return null;
  }
  return WEEKDAY_BY_INDEX[date.getUTCDay()];
}

/** True when the clinic sees patients on the given YYYY-MM-DD date (Saturday–Wednesday, or an override). */
export function isClinicOpenOn(
  dateStr: string,
  entries: SpecialHoursEntry[] = SPECIAL_HOURS,
): boolean {
  const day = getClinicDayForDate(dateStr);
  if (!day) return false;
  const override = specialHoursFor(dateStr, day, entries);
  if (override) return Boolean(override.opens && override.closes);
  return Boolean(clinic.hours.find((h) => h.day === day)?.open);
}

export const SERVICE_KEYS = [
  "laparoscopy",
  "gallbladder",
  "hernia",
  "thyroid",
  "breast",
  "colorectal",
  "gi",
  "hpb",
  "bariatric",
  "wounds",
  "skin",
  "endoscopy",
] as const;

export type ServiceKey = (typeof SERVICE_KEYS)[number];
