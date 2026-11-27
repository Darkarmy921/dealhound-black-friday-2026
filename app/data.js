// DealHound data: every deal below was re-checked live in the build session
// on 27 Nov 2026 against the roundup source named in `src`. Prices are the
// sale price and the usual (list / was) price exactly as that source showed
// them. `checked` is the build session's own check time, in WIB.
export const CHECKED = "27 Nov 2026, 15:00 WIB";
export const CHECKED_NOTE =
  "Every price re-checked live on 27 Nov 2026 against the source named on each deal. Prices move during Black Friday — confirm the price on the store page before you buy.";

export const SOURCES = [
  { name: "TechSpot", url: "https://www.techspot.com/news/114707-best-black-friday-2026-deals-tech-pc-hardware.html" },
  { name: "TopSave", url: "https://topsave.org/black-friday-2026-deals/" },
  { name: "TradingView / Benzinga", url: "https://www.tradingview.com/news/benzinga:4abf2922c094b:0-black-friday-2026-tech-deals-airpods-pro-3-for-149-65-inch-tvs-for-228-and-laptops-under-450-at-major-retailers/" },
  { name: "Best Buy roundup", url: "https://montgomerydailynews.com/stories/21-top-deals-from-the-best-buy-black-friday-sale-hp-laptops-lg-oled-tvs-cheap-ps5-games,2274801" },
  { name: "Pete Matheson", url: "https://www.petematheson.com/black-friday-tech-deals-2026/" },
];

// One deal: id, name, store, category, sale, usual, src (index into SOURCES),
// note (optional condition or record-low evidence).
export const DEALS = [
  { id: "airpods-pro-3", name: "Apple AirPods Pro 3", store: "Amazon", cat: "Audio", sale: 149, usual: 250, src: 0, note: "Lowest price seen this season" },
  { id: "sony-xm6", name: "Sony WH-1000XM6 wireless headset", store: "Amazon", cat: "Audio", sale: 348, usual: 460, src: 0 },
  { id: "sony-xm5", name: "Sony WH-1000XM5 wireless headphones", store: "Best Buy", cat: "Audio", sale: 169.99, usual: 398, src: 3, note: "Record-low price at Best Buy" },
  { id: "beats-solo-4", name: "Beats Solo 4 on-ear headphones", store: "Target", cat: "Audio", sale: 79.99, usual: 199.99, src: 2 },
  { id: "macbook-air-m5", name: "Apple MacBook Air 13 M5, 512GB / 16GB", store: "Amazon", cat: "Laptops", sale: 999, usual: 1299, src: 0, note: "Same laptop is $1,049 at Best Buy — see comparison below" },
  { id: "dell-xps-13", name: "Dell XPS 13, Core 5 320, 8GB / 256GB", store: "Dell", cat: "Laptops", sale: 549, usual: 750, src: 0 },
  { id: "hp-omnibook-5", name: "HP OmniBook 5 14-inch 2K OLED touchscreen", store: "Best Buy", cat: "Laptops", sale: 449, usual: 800, src: 0 },
  { id: "macbook-neo", name: "Apple MacBook Neo 256GB, 8GB", store: "Amazon", cat: "Laptops", sale: 599, usual: 700, src: 0 },
  { id: "galaxy-s26-ultra", name: "Samsung Galaxy S26 Ultra 256GB unlocked", store: "Amazon", cat: "Phones", sale: 1049, usual: 1400, src: 0 },
  { id: "ipad-11", name: "Apple iPad 11-inch (11th-gen) 128GB Wi-Fi", store: "Amazon", cat: "Tablets", sale: 379, usual: 450, src: 0 },
  { id: "apple-watch-12", name: "Apple Watch Series 12", store: "Amazon", cat: "Wearables", sale: 299, usual: 400, src: 0 },
  { id: "airtag-4pack", name: "Apple AirTag 4-pack (2nd gen)", store: "Amazon", cat: "Accessories", sale: 79, usual: 100, src: 0 },
  { id: "logitech-g502", name: "Logitech G502 Lightspeed wireless mouse", store: "Amazon", cat: "Accessories", sale: 74, usual: 150, src: 0 },
  { id: "fire-tv-4k", name: "Amazon Fire TV Stick 4K", store: "Amazon", cat: "Streaming", sale: 19, usual: 60, src: 0 },
  { id: "hisense-65", name: "Hisense 65-inch H5R1 4K Roku TV", store: "Walmart", cat: "TVs", sale: 228, usual: 398, src: 2 },
  { id: "tcl-65", name: "TCL 65-inch 4K TV", store: "Best Buy", cat: "TVs", sale: 229.99, usual: 469.99, src: 2 },
  { id: "onn-43", name: "onn 43-inch 1080p Smart TV powered by VIZIO", store: "Walmart", cat: "TVs", sale: 89, usual: 178, src: 1 },
  { id: "switch2-bundle", name: "Nintendo Switch 2 + Mario Kart World bundle", store: "Best Buy", cat: "Gaming", sale: 499, usual: 550, src: 0, note: "Rare cut on a new console — small %, real saving" },
  { id: "switch2", name: "Nintendo Switch 2 console", store: "Woot", cat: "Gaming", sale: 469, usual: 500, src: 0, note: "Rare cut on a new console — small %, real saving" },
  { id: "dualsense", name: "PlayStation DualSense controller, Midnight Black", store: "Walmart", cat: "Gaming", sale: 54, usual: 74.99, src: 1 },
  { id: "pokemon-z-a", name: "Pokémon Legends: Z-A (Switch)", store: "Walmart", cat: "Gaming", sale: 39.88, usual: 59.88, src: 1 },
  { id: "ring-doorbell-2k", name: "Ring Battery Doorbell 2K", store: "Amazon", cat: "Smart Home", sale: 39.99, usual: 99.99, src: 4, note: "Needs a Ring plan ($4.99/mo) for recorded video" },
  { id: "ring-indoor-cam", name: "Ring Indoor Cam plug-in", store: "Target", cat: "Smart Home", sale: 24.99, usual: 49.99, src: 1 },
  { id: "eero-7", name: "eero 7 Mesh Wi-Fi 7 system", store: "Amazon", cat: "Smart Home", sale: 229, usual: 300, src: 0 },
  { id: "ninja-dualzone", name: "Ninja DualZone 8-Qt air fryer DZ801", store: "Kohl's", cat: "Kitchen", sale: 129.99, usual: 219.99, src: 1, note: "+$30 Kohl's Cash with purchase" },
  { id: "kitchenaid-mixer", name: "KitchenAid Classic 4.5-Qt stand mixer", store: "Target", cat: "Kitchen", sale: 279.99, usual: 399.99, src: 1 },
  { id: "ninja-woodfire", name: "Ninja Woodfire 8-in-1 outdoor pizza oven", store: "Walmart", cat: "Kitchen", sale: 299.95, usual: 399.99, src: 1 },
  { id: "delonghi-stilosa", name: "De'Longhi Stilosa espresso machine", store: "Walmart", cat: "Kitchen", sale: 79, usual: 149.95, src: 1 },
  { id: "gourmia-airfryer", name: "Gourmia 8-Qt digital window air fryer", store: "Walmart", cat: "Kitchen", sale: 39, usual: 119, src: 1 },
  { id: "shark-hydrovac", name: "Shark HydroVac MessMaster WD260 3-in-1 vacuum / mop", store: "Walmart", cat: "Home", sale: 129, usual: 299, src: 1 },
  { id: "shark-detect", name: "Shark Detect Lift-Away ADV upright vacuum", store: "Walmart", cat: "Home", sale: 144, usual: 379.99, src: 1 },
  { id: "holiday-tree", name: "Holiday Aisle 7.5-ft black pre-lit Christmas tree", store: "Wayfair", cat: "Home", sale: 163.99, usual: 237.99, src: 1 },
  { id: "lego-red-panda", name: "LEGO Creator 3-in-1 Red Panda 31394", store: "Walmart", cat: "Toys", sale: 15, usual: 29.99, src: 1 },
  { id: "lego-grogu", name: "LEGO Star Wars Grogu Hover Pram 75403", store: "Walmart", cat: "Toys", sale: 64.99, usual: 99.99, src: 1 },
  { id: "barbie-playsets", name: "Barbie playsets (Newborn Pets / Stroll & Play Pups / Skipper Babysitters)", store: "Walmart", cat: "Toys", sale: 10, usual: 26.99, src: 1 },
  { id: "toniebox-2", name: "Toniebox 2 Bluey / Pikachu starter set", store: "Walmart", cat: "Toys", sale: 99.97, usual: 149.99, src: 1 },
];

// Same product at two stores, both prices verified live in the build session:
// TechSpot lists the MacBook Air M5 at $999 on Amazon; the Best Buy roundup
// and TradingView list the identical 13-inch M5 512GB/16GB at $1,049.
export const COMPARE = {
  title: "Same laptop, two stores",
  product: "Apple MacBook Air 13 M5, 512GB / 16GB",
  rows: [
    { store: "Amazon", sale: 999, usual: 1299, src: 0 },
    { store: "Best Buy", sale: 1049, usual: 1299, src: 3 },
  ],
};

export const CATEGORIES = [...new Set(DEALS.map((d) => d.cat))].sort();
export const STORES = [...new Set(DEALS.map((d) => d.store))].sort();
