// Card photography: real photos from Wikimedia Commons, licence-checked
// 2026-12-20. Served via Commons Special:FilePath thumbnails (stable URLs).
// Credits are listed on /about/#photo-credits — keep this list in sync.
const commons = (file: string, width = 900) =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=${width}`;

export interface CardImage {
  src: string;
  alt: string;
  credit: string;
  licence: string;
  source: string;
}

const img = (file: string, alt: string, credit: string, licence: string): CardImage => ({
  src: commons(file),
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
