// Postcode areas covered by each city landing page.
//
// Partners cover one or more 1–2 letter postcode areas (see the
// partner_postcode_areas table), so a city maps to the areas it spans. The
// build-time partner lookup walks this list in order and features the first
// partner it finds, so list the most central / most likely areas first.

export const CITY_POSTCODE_AREAS: Record<string, string[]> = {
  london: ['EC', 'WC', 'W', 'SW', 'SE', 'E', 'N', 'NW'],
  birmingham: ['B'],
  manchester: ['M'],
  leeds: ['LS'],
  liverpool: ['L'],
  bristol: ['BS'],
  sheffield: ['S'],
  newcastle: ['NE'],
  nottingham: ['NG'],
  leicester: ['LE'],
  glasgow: ['G'],
  edinburgh: ['EH'],
  cardiff: ['CF'],
  belfast: ['BT'],
  southampton: ['SO'],
};
