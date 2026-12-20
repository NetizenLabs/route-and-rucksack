// Card photography: real photos from Wikimedia Commons, licence-checked
// 2026-12-20. Served as DIRECT thumb.wikimedia.org URLs (resolved via the
// Commons API imageinfo thumburl) — Special:FilePath redirects failed to
// load in some browsers/regions, so do not reintroduce them.
// Wikimedia only serves standard thumbnail widths (500/960/1280px etc.);
// arbitrary widths return 400. Use thumbAt() with a standard width only.
// Credits are listed on /about/#photo-credits — keep this list in sync.
const THUMBS: Record<string, string> = {
  "Backpackers following a dirt trail (Unsplash).jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Backpackers_following_a_dirt_trail_%28Unsplash%29.jpg/960px-Backpackers_following_a_dirt_trail_%28Unsplash%29.jpg",
  "Trek From Lake Saif-Ul-Malook to Ansoo Lake, Naraan, Pakistan.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Trek_From_Lake_Saif-Ul-Malook_to_Ansoo_Lake%2C_Naraan%2C_Pakistan.jpg/960px-Trek_From_Lake_Saif-Ul-Malook_to_Ansoo_Lake%2C_Naraan%2C_Pakistan.jpg",
  "Hike To The Sky (Unsplash).jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Hike_To_The_Sky_%28Unsplash%29.jpg/960px-Hike_To_The_Sky_%28Unsplash%29.jpg",
  "Snow-covered mittens (4229023687).jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Snow-covered_mittens_%284229023687%29.jpg/960px-Snow-covered_mittens_%284229023687%29.jpg",
  "Winter Hikers (Unsplash).jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/Winter_Hikers_%28Unsplash%29.jpg/960px-Winter_Hikers_%28Unsplash%29.jpg",
  "Skarpety funkcyjne polskiej marki HiMountain.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/Skarpety_funkcyjne_polskiej_marki_HiMountain.jpg/960px-Skarpety_funkcyjne_polskiej_marki_HiMountain.jpg",
  "Walenpfad (DSC 5907).jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Walenpfad_%28DSC_5907%29.jpg/960px-Walenpfad_%28DSC_5907%29.jpg",
  "Alps Wanderrucks\u00e4cke.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Alps_Wanderrucks%C3%A4cke.jpg/960px-Alps_Wanderrucks%C3%A4cke.jpg",
  "Annapurna Conservation Area Trekking.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Annapurna_Conservation_Area_Trekking.jpg/960px-Annapurna_Conservation_Area_Trekking.jpg",
  "Hiker descending from the Aiguillette du Br\u00e9vent.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Hiker_descending_from_the_Aiguillette_du_Br%C3%A9vent.jpg/960px-Hiker_descending_from_the_Aiguillette_du_Br%C3%A9vent.jpg",
  "Wanderlust.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Wanderlust.jpg/960px-Wanderlust.jpg",
  "Mountain hiker in a helmet and glacier glasses.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Mountain_hiker_in_a_helmet_and_glacier_glasses.jpg/960px-Mountain_hiker_in_a_helmet_and_glacier_glasses.jpg",
  "View of Nanga Parbat and Rakhiot Glacier from Fairy Meadows.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/View_of_Nanga_Parbat_and_Rakhiot_Glacier_from_Fairy_Meadows.jpg/960px-View_of_Nanga_Parbat_and_Rakhiot_Glacier_from_Fairy_Meadows.jpg",
  "Fairy Meadows Camps.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Fairy_Meadows_Camps.jpg/960px-Fairy_Meadows_Camps.jpg",
  "K2 2006b.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/K2_2006b.jpg/960px-K2_2006b.jpg",
  "Baltoro Pakistan.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Baltoro_Pakistan.jpg/960px-Baltoro_Pakistan.jpg",
  "Hunza Valley, view from Eagle's Nest.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Hunza_Valley%2C_view_from_Eagle%27s_Nest.jpg/960px-Hunza_Valley%2C_view_from_Eagle%27s_Nest.jpg",
  "Rakaposhi view.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Rakaposhi_view.jpg/960px-Rakaposhi_view.jpg",
  "Alone in the unspoilt wilderness (Unsplash).jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Alone_in_the_unspoilt_wilderness_%28Unsplash%29.jpg/960px-Alone_in_the_unspoilt_wilderness_%28Unsplash%29.jpg",
  "Filignano hikes (Unsplash).jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Filignano_hikes_%28Unsplash%29.jpg/960px-Filignano_hikes_%28Unsplash%29.jpg",
  "These boots are made for walking - Flickr - brewbooks (1).jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/These_boots_are_made_for_walking_-_Flickr_-_brewbooks_%281%29.jpg/960px-These_boots_are_made_for_walking_-_Flickr_-_brewbooks_%281%29.jpg",
  "Pink Socks Brown Boots (27506069530).jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Pink_Socks_Brown_Boots_%2827506069530%29.jpg/960px-Pink_Socks_Brown_Boots_%2827506069530%29.jpg",
  "Tent, sleeping bag, and backpack.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Tent%2C_sleeping_bag%2C_and_backpack.jpg/960px-Tent%2C_sleeping_bag%2C_and_backpack.jpg",
  "A backpack with trekking poles and shoes.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/A_backpack_with_trekking_poles_and_shoes.jpg/960px-A_backpack_with_trekking_poles_and_shoes.jpg",
  "Hiking in the rain (27629749921).jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Hiking_in_the_rain_%2827629749921%29.jpg/960px-Hiking_in_the_rain_%2827629749921%29.jpg",
  "Hiking in the rain on Svalbard.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Hiking_in_the_rain_on_Svalbard.jpg/960px-Hiking_in_the_rain_on_Svalbard.jpg",
  "December snow! (5411503193).jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/December_snow%21_%285411503193%29.jpg/960px-December_snow%21_%285411503193%29.jpg",
  "Leather gloves and ear warmers.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Leather_gloves_and_ear_warmers.jpg/960px-Leather_gloves_and_ear_warmers.jpg",
  "Nanga Parbat (Fairy Meadows).jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Nanga_Parbat_%28Fairy_Meadows%29.jpg/960px-Nanga_Parbat_%28Fairy_Meadows%29.jpg",
  "Beyal Camp, Nanga Parbat.JPG": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Beyal_Camp%2C_Nanga_Parbat.JPG/960px-Beyal_Camp%2C_Nanga_Parbat.JPG",
  "Passu Cones and the Hunza River.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Passu_Cones_and_the_Hunza_River.jpg/960px-Passu_Cones_and_the_Hunza_River.jpg",
  "Hussaini Suspension Bridge-Gojal Upper Hunza.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Hussaini_Suspension_Bridge-Gojal_Upper_Hunza.jpg/960px-Hussaini_Suspension_Bridge-Gojal_Upper_Hunza.jpg",
  "Baltit Fort, Karimabad, Hunza, Gilgit Baltistan.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/Baltit_Fort%2C_Karimabad%2C_Hunza%2C_Gilgit_Baltistan.jpg/960px-Baltit_Fort%2C_Karimabad%2C_Hunza%2C_Gilgit_Baltistan.jpg",
  "Attabad Lake, Hunza Pakistan.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Attabad_Lake%2C_Hunza_Pakistan.jpg/960px-Attabad_Lake%2C_Hunza_Pakistan.jpg",
  "Hopar Glacier, Nagar Valley.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Hopar_Glacier%2C_Nagar_Valley.jpg/960px-Hopar_Glacier%2C_Nagar_Valley.jpg",
};

export const thumbAt = (src: string, width: 500 | 960 | 1280) =>
  src.replace(/\/\d+px-/, `/${width}px-`);

// Image delivery (2026-12-20): native Wikimedia WebP (appending .webp to a
// thumb URL) only saves ~8%, so images are proxied through images.weserv.nl
// as WebP q78 at exact display widths (~40% smaller at same width, plus
// right-sizing). If weserv is ever blocked/unavailable, every <img> carries
// data-fallback + IMG_ONERROR to swap back to the direct Wikimedia WebP.
// To disable weserv entirely, make optimized() return nativeWebp() instead.
export const nativeWebp = (src: string, width: 500 | 960 | 1280) =>
  `${thumbAt(src, width)}.webp`;

export const optimized = (src: string, width: number) => {
  const source = thumbAt(src, width > 960 ? 1280 : 960).replace(/^https:\/\//, '');
  return `https://images.weserv.nl/?url=${encodeURIComponent(source)}&w=${width}&output=webp&q=78`;
};

export const srcsetFor = (src: string, widths: number[]) =>
  widths.map((w) => `${optimized(src, w)} ${w}w`).join(', ');

export const IMG_ONERROR =
  "this.onerror=null;this.removeAttribute('srcset');this.src=this.dataset.fallback";

export interface CardImage {
  src: string;
  alt: string;
  credit: string;
  licence: string;
  source: string;
}

const img = (file: string, alt: string, credit: string, licence: string): CardImage => ({
  src: THUMBS[file],
  alt,
  credit,
  licence,
  source: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file)}`,
});

export const IMAGES = {
  gearReviews: img('Backpackers following a dirt trail (Unsplash).jpg', 'Backpackers with large packs following a dirt trail through open grassland', 'Austin Ban', 'CC0'),
  pakistanTreks: img('Trek From Lake Saif-Ul-Malook to Ansoo Lake, Naraan, Pakistan.jpg', 'Snow-covered peaks above the trek from Lake Saif-ul-Malook to Ansoo Lake, Pakistan', 'Waqasasheikh', 'CC BY-SA 4.0'),
  hikingTips: img('Hike To The Sky (Unsplash).jpg', 'Rocky hiking path climbing a grassy hillside into low cloud', 'Paul Gilmore', 'CC0'),
  gloves: img('Snow-covered mittens (4229023687).jpg', 'Red and purple mittens covered in fresh snow', 'Pink Sherbet Photography', 'CC BY 2.0'),
  winterHiker: img('Winter Hikers (Unsplash).jpg', 'Hiker in a winter jacket and beanie walking a snowy wooded trail', 'Kyle Peyton', 'CC0'),
  socks: img('Skarpety funkcyjne polskiej marki HiMountain.jpg', 'Grey cushioned hiking sock', 'WrS.tm.pl', 'CC0'),
  backpacksTrail: img('Walenpfad (DSC 5907).jpg', 'Hiker with a backpack crossing an alpine meadow beneath misty peaks', 'Trougnouf (Benoit Brummer)', 'CC BY 4.0'),
  backpacksPile: img('Alps Wanderrucksäcke.jpg', 'A row of hiking backpacks lined up indoors', 'Bbb / Josef Hochkofler', 'CC BY-SA 3.0'),
  poles: img('Annapurna Conservation Area Trekking.jpg', 'Trekkers with poles crossing a snowfield in the Annapurna Conservation Area', 'Manoj Bohara', 'CC BY-SA 4.0'),
  descent: img('Hiker descending from the Aiguillette du Brévent.jpg', 'Silhouette of a hiker descending a ridge beneath snow-covered peaks and cloud', 'Stephan Sprinz', 'CC BY 4.0'),
  boots: img('Wanderlust.jpg', 'Hiking boots standing on a rocky summit above fog', 'Amanda Sandlin', 'CC0'),
  jackets: img('Mountain hiker in a helmet and glacier glasses.jpg', 'Mountaineer in helmet, glacier glasses and layered clothing on a snowy slope', 'Siarhei Besarab', 'CC BY-SA 4.0'),
  fairyMeadows: img('View of Nanga Parbat and Rakhiot Glacier from Fairy Meadows.jpg', 'Nanga Parbat and the Rakhiot Glacier seen from Fairy Meadows, Pakistan', 'Fasih Orakzai', 'CC BY-SA 3.0'),
  fairyMeadowsCamps: img('Fairy Meadows Camps.jpg', 'Colourful tents camped at Fairy Meadows beneath Nanga Parbat', 'Fassi Farooq', 'CC BY-SA 4.0'),
  k2: img('K2 2006b.jpg', 'K2 rising above the Baltoro region, Karakoram, Pakistan', 'Svy123', 'CC BY 3.0'),
  baltoro: img('Baltoro Pakistan.jpg', 'Trekkers crossing the Baltoro Glacier on the approach to K2 Base Camp', 'Sallahuddin shah', 'CC BY-SA 4.0'),
  hunza: img("Hunza Valley, view from Eagle's Nest.jpg", 'Hunza Valley and its terraced fields seen from Eagle’s Nest, Pakistan', 'Alllexxxis', 'CC BY-SA 4.0'),
  rakaposhi: img('Rakaposhi view.jpg', 'Rakaposhi towering over the Hunza Valley, Pakistan', 'Maria Ly', 'CC BY 2.0'),
  wilderness: img('Alone in the unspoilt wilderness (Unsplash).jpg', 'Lone hiker standing on rocks above a sunlit mountain valley', 'David Marcu', 'CC0'),
  summitHikers: img('Filignano hikes (Unsplash).jpg', 'Hikers standing on a rocky mountain summit under a blue sky', 'Fabrizio Verrecchia', 'CC0'),
  bootsTrail: img('These boots are made for walking - Flickr - brewbooks (1).jpg', 'Worn hiking boots resting on a trail', 'brewbooks', 'CC BY-SA 2.0'),
  pinkSocks: img('Pink Socks Brown Boots (27506069530).jpg', 'Pink hiking socks worn with brown boots', 'Daniel Walker', 'CC BY-SA 2.0'),
  tentBackpack: img('Tent, sleeping bag, and backpack.jpg', 'Tent, sleeping bag and backpack laid out at camp', 'Steve Bittinger', 'CC BY 2.0'),
  backpackPoles: img('A backpack with trekking poles and shoes.jpg', 'Backpack with trekking poles and trail shoes leaning against it', 'SGrabarczuk (WMF)', 'CC BY-SA 4.0'),
  rainHiking: img('Hiking in the rain (27629749921).jpg', 'Hiker in a rain jacket walking a wet trail in the rain', 'k.isikawa_G3', 'CC BY 2.0'),
  rainSvalbard: img('Hiking in the rain on Svalbard.jpg', 'Hikers in waterproof shells crossing wet tundra in the rain on Svalbard', 'Christoph Strässler', 'CC BY-SA 2.0'),
  decemberSnow: img('December snow! (5411503193).jpg', 'Gloved hand holding fresh December snow', 'Savannah Lewis', 'CC BY 2.0'),
  leatherGloves: img('Leather gloves and ear warmers.jpg', 'Leather winter gloves with ear warmers', 'Kristin (Oslo)', 'CC BY 2.0'),
  fairyBaseCamp: img('Nanga Parbat (Fairy Meadows).jpg', 'Nanga Parbat rising above Fairy Meadows, Pakistan', 'Zaki Khan89', 'CC BY-SA 4.0'),
  beyalCamp: img('Beyal Camp, Nanga Parbat.JPG', 'Beyal Camp beneath Nanga Parbat, Pakistan', 'Qureshi', 'CC BY-SA 3.0'),
  passuCones: img('Passu Cones and the Hunza River.jpg', 'Passu Cones above the Hunza River, Pakistan', 'Aly Ahmad1991', 'CC BY-SA 4.0'),
  hussainiBridge: img('Hussaini Suspension Bridge-Gojal Upper Hunza.jpg', 'Hussaini suspension bridge over the Hunza River, Gojal', 'Fareena Khan', 'CC BY-SA 4.0'),
  baltitFort: img('Baltit Fort, Karimabad, Hunza, Gilgit Baltistan.jpg', 'Baltit Fort above Karimabad in Hunza, Pakistan', 'Fassifarooq', 'CC BY-SA 4.0'),
  attabadLake: img('Attabad Lake, Hunza Pakistan.jpg', 'Turquoise water of Attabad Lake in Hunza, Pakistan', 'Hassanzealous', 'CC BY-SA 4.0'),
  hoparGlacier: img('Hopar Glacier, Nagar Valley.jpg', 'Debris-covered Hopar Glacier in Nagar Valley, Pakistan', 'Mobeen Saeed', 'CC BY-SA 4.0'),
} as const;

export const PHOTO_CREDITS: CardImage[] = Object.values(IMAGES);
