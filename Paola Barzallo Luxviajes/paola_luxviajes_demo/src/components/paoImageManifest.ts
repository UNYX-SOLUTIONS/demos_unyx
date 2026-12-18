export const paoImageWidths: Record<string, number[]> = {
  "hero-cafe": [640, 960, 1280, 1600, 1920],
  "about-newyork": [480, 720, 913],
  "about-dunes": [400, 640, 820],
  "advisory-laptop": [640, 960, 1400],
  "featured-newyork-guide": [600, 900, 1200],
  "shop-travel-guides": [480, 720, 896],
  "shop-travel-essentials": [480, 720, 896],
  "shop-everyday-lifestyle": [480, 720, 896],
  "shop-guide-new-york": [480, 720, 960, 1400, 1800],
  "shop-guide-eurotrip": [480, 720, 960, 1200, 1600],
  "shop-guide-panama": [480, 720, 960, 1400, 1800],
  "journal-01-paris": [400, 640, 760],
  "journal-02-embarque": [400, 640, 760],
  "journal-03-matcha": [400, 640, 820],
  "journal-04-west-village": [400, 640, 760],
  "journal-05-italia": [400, 600],
  "journal-06-nubes": [400, 640, 760],
  "journal-07-ideas": [400, 640, 760],
  "journal-08-ecuador": [400, 640],
};

export const paoImageDimensions: Record<string, [number, number]> = {
  "hero-cafe": [4850, 2475],
  "about-newyork": [913, 1235],
  "about-dunes": [820, 1118],
  "advisory-laptop": [1400, 905],
  "featured-newyork-guide": [1200, 896],
  "shop-travel-guides": [896, 1200],
  "shop-travel-essentials": [896, 1200],
  "shop-everyday-lifestyle": [896, 1200],
  "shop-guide-new-york": [1800, 1198],
  "shop-guide-eurotrip": [1600, 1200],
  "shop-guide-panama": [1800, 1190],
  "journal-01-paris": [760, 1018],
  "journal-02-embarque": [760, 760],
  "journal-03-matcha": [820, 612],
  "journal-04-west-village": [760, 1018],
  "journal-05-italia": [600, 800],
  "journal-06-nubes": [760, 760],
  "journal-07-ideas": [760, 570],
  "journal-08-ecuador": [640, 854],
};

export function getPaoImageKey(src: string) {
  return src.split("/").pop()?.replace(/\.[^.]+$/, "") ?? "";
}
