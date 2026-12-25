/**
 * Places recorded in the foundation's programmes.
 *
 * `coords` place a marker on the schematic map (viewBox 0 0 1000 420); they are
 * approximate and only mark a point, never an administrative boundary.
 */

import { placePageList } from "./place-pages";

export type PlaceCoord = { x: number; y: number };

export const placeCoords: Record<string, PlaceCoord> = {
  "Banda Aceh": { x: 39.3, y: 40.3 },
  Lhokseumawe: { x: 76.6, y: 48.3 },
  Padang: { x: 143.3, y: 181.7 },
  "Padang Pariaman": { x: 137.2, y: 174.7 },
  "Kota Bengkulu": { x: 180.9, y: 243.6 },
  Banjarbaru: { x: 437.4, y: 236.0 },
  "Penajam Paser Utara": { x: 471.5, y: 189.2 },
  Jakarta: { x: 274.5, y: 296.2 },
  "Tangerang Selatan": { x: 271.8, y: 297.9 },
  Lebak: { x: 262.3, y: 303.9 },
  Bandung: { x: 290.2, y: 311.6 },
  Cikarang: { x: 280.7, y: 297.3 },
  Purwakarta: { x: 286.7, y: 303.7 },
  Tasikmalaya: { x: 302.5, y: 320.5 },
  Yogyakarta: { x: 346.4, y: 330.7 },
  Klaten: { x: 351.2, y: 328.8 },
  Banjarnegara: { x: 332.6, y: 321.4 },
  Wonosobo: { x: 336.8, y: 321.3 },
  Pasuruan: { x: 398.2, y: 327.5 },
  Bangkalan: { x: 394.6, y: 314.4 },
  Palu: { x: 539.7, y: 180.4 },
  Poso: { x: 558.3, y: 191.3 },
  Baubau: { x: 596.3, y: 280.1 },
  Mataram: { x: 463.7, y: 347.8 },
  Kupang: { x: 616.5, y: 382.5 },
  Ambon: { x: 709.9, y: 241.5 },
  Ternate: { x: 693.5, y: 143.8 },
  Galela: { x: 701.1, y: 121.2 },
  Tobelo: { x: 706.4, y: 123.4 },
  Bacan: { x: 695.6, y: 174.5 },
  Jailolo: { x: 695.4, y: 137.8 },
  Tual: { x: 803.1, y: 283.6 },
  Nabire: { x: 859.4, y: 234.0 },
  // Places that appear in programme records but not in the 33-place list.
  Aceh: { x: 68.4, y: 58.9 },
  Bitung: { x: 647.4, y: 129.7 },
  Cisarua: { x: 276.2, y: 306.4 },
  Lombok: { x: 463.7, y: 347.8 },
  Buton: { x: 603.5, y: 276.0 },
};

export const placeRegions = [
  {
    name: "Sumatra & Kalimantan",
    slug: "sumatra-kalimantan",
    places: ["Banda Aceh", "Lhokseumawe", "Padang", "Padang Pariaman", "Kota Bengkulu", "Banjarbaru", "Penajam Paser Utara"],
    count: 7,
  },
  {
    name: "Jawa",
    slug: "jawa",
    places: [
      "Jakarta", "Tangerang Selatan", "Lebak", "Bandung", "Cikarang", "Purwakarta",
      "Tasikmalaya", "Yogyakarta", "Klaten", "Banjarnegara", "Wonosobo", "Pasuruan", "Bangkalan",
    ],
    count: 13,
  },
  {
    name: "Sulawesi & Nusa Tenggara",
    slug: "sulawesi-nusa-tenggara",
    places: ["Palu", "Poso", "Baubau", "Mataram", "Kupang"],
    count: 5,
  },
  {
    name: "Maluku & Papua",
    slug: "maluku-papua",
    places: ["Ambon", "Ternate", "Galela", "Tobelo", "Bacan", "Jailolo", "Tual", "Nabire"],
    count: 8,
  },
];

/** Flat place vocabulary shared by the overview's map and list. */
export const places = placeRegions.flatMap((region) => region.places);

/** URL slug for a place name: "Banda Aceh" → "banda-aceh". */
export function placeSlug(name: string): string {
  return name.toLowerCase().replace(/\s+/g, "-");
}

/** Only places with authored content have a detail page. */
export const placePages: Record<string, string> = Object.fromEntries(
  placePageList.map((place) => [place.name, `/wilayah/${place.slug}/`]),
);

/** Place → region group, including the wider labels used by programme records. */
export const placeRegion: Record<string, string> = {
  ...Object.fromEntries(placeRegions.flatMap((region) => region.places.map((place) => [place, region.name]))),
  Aceh: "Sumatra & Kalimantan",
  Bitung: "Sulawesi & Nusa Tenggara",
  Buton: "Sulawesi & Nusa Tenggara",
  Cisarua: "Jawa",
  Lombok: "Sulawesi & Nusa Tenggara",
  Indonesia: "Nasional",
};
