// ─────────────────────────────────────────────────────────────
//  Colour variations guests can pick from. Each pick goes in their
//  cart, so you know exactly which colours & quantities to prepare.
//
//  • Each entry uses a photo from public/colorways/. To add a colour, drop a
//    transparent PNG/WebP there and add an entry below (a new unique `id`).
//  • `id`s are saved with every RSVP — don't rename them after people book.
// ─────────────────────────────────────────────────────────────

export const PRODUCTS = {
  bouquet:  { id: "bouquet",  label: "Flower Bouquet", plural: "Flower Bouquets" },
};

const BG = ["#DDE1D4", "#EFE2D2", "#E3E6DA", "#F1D7D6", "#EADFD2", "#DCE0D1"]; // soft panel tints behind the photos

const make = (product, list) =>
  list.map(([id, name, note, swatches], i) => ({
    id, name, note, swatches, bg: BG[i % BG.length],
    image: `/colorways/${product}-${id}.webp`,
  }));

export const bouquetColorways = make("bouquet", [
  ["soft-pink",        "Soft Pink",        "Pink lily with white peonies",        ["#F08DB2", "#FFFFFF", "#F4B9A3"]],
  ["ruby-red",         "Ruby Red",         "Deep red lily with white peonies",    ["#B3122E", "#FFFFFF", "#F4B9A3"]],
  ["snow-white",       "Snow White",       "All-white lily and peonies",          ["#FFFFFF", "#EFE9E0", "#F4B9A3"]],
  ["golden-yellow",    "Golden Yellow",    "Sunny yellow lily with white peonies",["#F5B820", "#FFFFFF", "#F4B9A3"]],
  ["lavender",         "Lavender",         "Soft purple lily with white peonies", ["#9B7FD0", "#FFFFFF", "#F4B9A3"]],
  ["tangerine-orange", "Tangerine Orange", "Bright orange lily with white peonies",["#F26A1B", "#FFFFFF", "#F4B9A3"]],
]);

export const colorways = { bouquet: bouquetColorways };

export function findColorway(product, id) {
  return (colorways[product] || []).find((c) => c.id === id);
}
