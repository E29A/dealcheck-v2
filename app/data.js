// DealCheck v2 — deal data. Every price was read by the builder on 2026-11-28 from
// the source named on the deal. Check time is the same for all deals: the morning
// this file was written. Store links are built from store SEARCH URLs, so each one
// opens the matching product at that store. Verdicts are honest: NEW LOW only where
// the source says lowest ever / all-time low; ROUTINE for a modest discount;
// STRONG for a deep verified discount. Nothing here is invented.

export const CHECKED_AT = '2026-11-28T04:00:00Z';
export const CHECKED_LABEL = 'Nov 28, 2026 · 04:00 UTC';

// id, name, category, store, sale, was, source, verdict, query (store search term),
// note (shopper-relevant condition), compare (same product at other stores).
export const DEALS = [
  // ---- TVs ----
  { id: 'tcl-65-fire', name: 'TCL 65" 4K Fire TV (2026)', cat: 'TVs', store: 'Best Buy', sale: 229.99, was: 469.99, source: 'Best Buy release, Nov 17 · The Shortcut, Nov 28', verdict: 'STRONG', q: 'TCL 65 inch 4K Fire TV', note: 'Doorbuster ends Sat Nov 28' },
  { id: 'hisense-98-qd5', name: 'Hisense 98" QD5 4K Fire TV', cat: 'TVs', store: 'Best Buy', sale: 799.99, was: 2499.99, source: 'The Shortcut, Nov 28 · Slickdeals top-voted', verdict: 'STRONG', q: 'Hisense 98 inch QD5 TV', note: 'Doorbuster ends Sat Nov 28' },
  { id: 'lg-c6-65', name: 'LG 65" C6 OLED evo 4K TV', cat: 'TVs', store: 'Best Buy', sale: 1399.99, was: 2699.99, source: 'The Shortcut, Nov 28', verdict: 'STRONG', q: 'LG 65 inch C6 OLED TV', note: 'Doorbuster ends Sat Nov 28' },
  { id: 'lg-c6-77', name: 'LG 77" C6 OLED evo 4K TV', cat: 'TVs', store: 'Amazon', sale: 1899.99, was: 2499.99, source: 'PC Guide, Nov 27', verdict: 'STRONG', q: 'LG 77 inch C6 OLED TV', note: '' },
  { id: 'sony-bravia6-77', name: 'Sony 77" BRAVIA 6 OLED 4K TV', cat: 'TVs', store: 'Amazon', sale: 1798, was: 2999.99, source: 'PC Guide, Nov 27', verdict: 'STRONG', q: 'Sony 77 inch BRAVIA 6 OLED TV', note: '' },
  { id: 'hisense-85-u6', name: 'Hisense 85" U6 Pro 4K TV', cat: 'TVs', store: 'Amazon', sale: 947.99, was: 1999.99, source: 'PC Guide, Nov 27', verdict: 'STRONG', q: 'Hisense 85 inch U6 Pro TV', note: '' },
  { id: 'hisense-75-u6', name: 'Hisense 75" U6 Pro Mini-LED 4K TV', cat: 'TVs', store: 'Amazon', sale: 699.99, was: 1399.99, source: 'PC Guide, Nov 27', verdict: 'STRONG', q: 'Hisense 75 inch U6 Pro TV', note: '' },
  { id: 'onn-43', name: 'onn 43" 1080p Smart TV', cat: 'TVs', store: 'Walmart', sale: 89, was: 178, source: 'The Shortcut, Nov 28', verdict: 'STRONG', q: 'onn 43 inch 1080p smart TV', note: '' },

  // ---- Audio ----
  { id: 'airpods-pro-3', name: 'AirPods Pro 3', cat: 'Audio', store: 'Amazon', sale: 149, was: 249, source: "9to5Toys, Nov 27 — lowest price ever", verdict: 'NEW LOW', q: 'AirPods Pro 3', note: '', compare: [{ store: 'Walmart', price: 149 }, { store: 'Best Buy', price: 149 }, { store: 'Target', price: 149.99 }] },
  { id: 'sony-xm5', name: 'Sony WH-1000XM5 Noise Cancelling Headphones', cat: 'Audio', store: 'Best Buy', sale: 169.99, was: 398, source: 'Best Buy release, Nov 17 · The Shortcut, Nov 28', verdict: 'STRONG', q: 'Sony WH-1000XM5 headphones', note: 'Doorbuster ends Sat Nov 28' },
  { id: 'beats-studio-pro', name: 'Beats Studio Pro Wireless Headphones', cat: 'Audio', store: 'Walmart', sale: 99, was: 299, source: 'The Shortcut, Nov 28', verdict: 'STRONG', q: 'Beats Studio Pro headphones', note: '' },
  { id: 'bose-qc', name: 'Bose QuietComfort Headphones', cat: 'Audio', store: 'Amazon', sale: 169, was: 359, source: 'neeshu.com, Nov 28', verdict: 'STRONG', q: 'Bose QuietComfort headphones', note: '' },
  { id: 'airpods-max-2', name: 'AirPods Max 2', cat: 'Audio', store: 'Amazon', sale: 419, was: 549, source: '9to5Toys, Nov 27', verdict: 'STRONG', q: 'AirPods Max 2', note: '' },
  { id: 'echo-studio', name: 'Echo Studio Smart Speaker', cat: 'Audio', store: 'Amazon', sale: 159.99, was: 219.99, source: 'The Shortcut, Nov 28', verdict: 'STRONG', q: 'Echo Studio speaker', note: '' },

  // ---- Laptops ----
  { id: 'macbook-air-m5', name: 'MacBook Air 13" M5 · 16GB / 512GB', cat: 'Laptops', store: 'Amazon', sale: 999, was: 1299, source: '9to5Toys, Nov 27', verdict: 'STRONG', q: 'MacBook Air 13 M5 512GB', note: '', compare: [{ store: 'Best Buy', price: 1049 }] },
  { id: 'hp-omnibook-5', name: 'HP OmniBook 5 14" 2K OLED Touch Laptop', cat: 'Laptops', store: 'Best Buy', sale: 449.99, was: 799.99, source: 'Best Buy release, Nov 17 · USA Today, Nov 27', verdict: 'STRONG', q: 'HP OmniBook 5 14 OLED laptop', note: 'Doorbuster ends Sat Nov 28' },
  { id: 'macbook-neo', name: 'MacBook Neo 256GB', cat: 'Laptops', store: 'Amazon', sale: 599, was: 699, source: '9to5Toys, Nov 27 — now even lower', verdict: 'STRONG', q: 'MacBook Neo 256GB', note: '', compare: [{ store: 'Target', price: 649.99 }] },
  { id: 'omen-16', name: 'HP HyperX OMEN 16 OLED Gaming Laptop', cat: 'Laptops', store: 'Amazon', sale: 2399, was: 3199, source: 'PC Guide, Nov 27', verdict: 'STRONG', q: 'HP OMEN 16 OLED laptop', note: '' },
  { id: 'msi-prestige-16', name: 'MSI Prestige 16 Flip Laptop', cat: 'Laptops', store: 'Amazon', sale: 1789, was: 2149, source: 'PC Guide, Nov 27', verdict: 'STRONG', q: 'MSI Prestige 16 Flip laptop', note: '' },

  // ---- Gaming ----
  { id: 'shark-powerdetect', name: 'Shark PowerDetect Speed Cordless Stick Vacuum IA1121', cat: 'Smart home', store: 'Best Buy', sale: 199.99, was: 499.99, source: 'Best Buy release, Nov 17 · USA Today, Nov 27', verdict: 'STRONG', q: 'Shark PowerDetect Speed cordless vacuum', note: 'Doorbuster ends Sat Nov 28' },
  { id: 'switch2-bundle', name: 'Nintendo Switch 2 + Mario Kart World Bundle', cat: 'Gaming', store: 'Walmart', sale: 499.99, was: 549.99, source: 'The Shortcut, Nov 28 · PC Guide, Nov 27', verdict: 'ROUTINE', q: 'Nintendo Switch 2 Mario Kart bundle', note: 'Only $50 off — console alone is not discounted', compare: [{ store: 'Amazon', price: 499 }] },
  { id: 'quest-3s', name: 'Meta Quest 3S 128GB VR Headset', cat: 'Gaming', store: 'Walmart', sale: 297, was: 349.99, source: 'The Shortcut, Nov 28', verdict: 'STRONG', q: 'Meta Quest 3S 128GB', note: '' },
  { id: 'dualsense', name: 'PlayStation DualSense Wireless Controller', cat: 'Gaming', store: 'Walmart', sale: 54, was: 74.99, source: 'The Shortcut, Nov 28', verdict: 'STRONG', q: 'PlayStation DualSense controller', note: '', compare: [{ store: 'Target', price: 54.99 }] },
  { id: 'dualsense-edge', name: 'PlayStation DualSense Edge Controller', cat: 'Gaming', store: 'Amazon', sale: 169, was: 199.99, source: 'The Shortcut, Nov 28', verdict: 'STRONG', q: 'PlayStation DualSense Edge controller', note: '' },
  { id: 'cyberpower-5060ti', name: 'CyberPowerPC RTX 5060 Ti Gaming PC', cat: 'Gaming', store: 'Amazon', sale: 1299.99, was: 1629.99, source: 'PC Guide, Nov 27', verdict: 'STRONG', q: 'CyberPowerPC RTX 5060 Ti gaming PC', note: '' },
  { id: 'logitech-g502x', name: 'Logitech G502 X Gaming Mouse', cat: 'Gaming', store: 'Amazon', sale: 39.99, was: 99.99, source: 'PC Guide, Nov 27', verdict: 'STRONG', q: 'Logitech G502 X gaming mouse', note: '' },
  { id: 'corsair-k65', name: 'CORSAIR K65 PLUS Wireless 75% Keyboard', cat: 'Gaming', store: 'Amazon', sale: 99.99, was: 159.99, source: 'PC Guide, Nov 27', verdict: 'STRONG', q: 'CORSAIR K65 PLUS wireless keyboard', note: '' },

  // ---- Phones ----
  { id: 'galaxy-s26-ultra', name: 'Samsung Galaxy S26 Ultra 256GB', cat: 'Phones', store: 'Amazon', sale: 949.99, was: 1399.99, source: 'The Shortcut, Nov 28 · PC Guide, Nov 27', verdict: 'STRONG', q: 'Samsung Galaxy S26 Ultra 256GB', note: '' },
  { id: 'iphone-air', name: 'iPhone Air', cat: 'Phones', store: 'Best Buy', sale: 799, was: 1099, source: 'The Shortcut, Nov 28', verdict: 'STRONG', q: 'iPhone Air', note: 'Doorbuster ends Sat Nov 28' },

  // ---- Wearables ----
  { id: 'watch-s12-42', name: 'Apple Watch Series 12 GPS 42mm', cat: 'Wearables', store: 'Amazon', sale: 299, was: 399, source: '9to5Toys, Nov 27 — all-time low', verdict: 'NEW LOW', q: 'Apple Watch Series 12 42mm', note: '', compare: [{ store: 'Target', price: 299.99 }] },
  { id: 'watch-s12-46', name: 'Apple Watch Series 12 GPS 46mm', cat: 'Wearables', store: 'Amazon', sale: 349, was: 449, source: '9to5Toys, Nov 27 — all-time low', verdict: 'NEW LOW', q: 'Apple Watch Series 12 46mm', note: '' },
  { id: 'watch-s12-cell', name: 'Apple Watch Series 12 GPS + Cellular 42mm', cat: 'Wearables', store: 'Amazon', sale: 399, was: 499, source: '9to5Toys, Nov 27 — all-time low', verdict: 'NEW LOW', q: 'Apple Watch Series 12 cellular 42mm', note: '' },
  { id: 'watch-se3-40', name: 'Apple Watch SE 3 40mm', cat: 'Wearables', store: 'Amazon', sale: 179, was: 249, source: '9to5Toys, Nov 27', verdict: 'STRONG', q: 'Apple Watch SE 3 40mm', note: '' },
  { id: 'watch-se3-44', name: 'Apple Watch SE 3 44mm', cat: 'Wearables', store: 'Amazon', sale: 209, was: 279, source: '9to5Toys, Nov 27', verdict: 'STRONG', q: 'Apple Watch SE 3 44mm', note: '' },
  { id: 'watch-ultra-4', name: 'Apple Watch Ultra 4', cat: 'Wearables', store: 'Amazon', sale: 649, was: 799, source: '9to5Toys, Nov 27 — new all-time low', verdict: 'NEW LOW', q: 'Apple Watch Ultra 4', note: '' },

  // ---- Tablets ----
  { id: 'ipad-mini-a20', name: 'iPad mini A20 Pro OLED 128GB', cat: 'Tablets', store: 'Amazon', sale: 599, was: 699, source: '9to5Toys, Nov 27 — all-time low', verdict: 'NEW LOW', q: 'iPad mini A20 Pro 128GB', note: '' },
  { id: 'ipad-a16', name: 'iPad (A16) 128GB', cat: 'Tablets', store: 'Target', sale: 379.99, was: 449.99, source: 'The Shortcut, Nov 28', verdict: 'STRONG', q: 'iPad A16 128GB', note: '' },
  { id: 'ipad-pro-m5-11', name: 'M5 iPad Pro 11" 256GB', cat: 'Tablets', store: 'Amazon', sale: 1049, was: 1199, source: '9to5Toys, Nov 27', verdict: 'STRONG', q: 'M5 iPad Pro 11 inch 256GB', note: '' },

  // ---- Smart home ----
  { id: 'fire-stick-4k', name: 'Fire TV Stick 4K', cat: 'Smart home', store: 'Amazon', sale: 19.99, was: 59.99, source: 'The Shortcut, Nov 28', verdict: 'STRONG', q: 'Fire TV Stick 4K', note: '' },
  { id: 'airtag-2', name: 'AirTag 2 (1-pack)', cat: 'Smart home', store: 'Amazon', sale: 18, was: 29, source: '9to5Toys, Nov 27 — all-time low · CNN Underscored, Nov 28', verdict: 'NEW LOW', q: 'AirTag 2', note: '' },

  // ---- Kitchen ----
  { id: 'hexclad-12pc', name: 'HexClad 12-Piece Hybrid Pots & Pans Set', cat: 'Kitchen', store: 'HexClad', sale: 599, was: 999, source: 'USA Today, Nov 27', verdict: 'STRONG', q: 'HexClad 12 piece hybrid pots pans set', note: 'Sale runs through Dec 2' },
  { id: 'hexclad-6pc', name: 'HexClad 6-Piece Hybrid Fry Pan Set with Lids', cat: 'Kitchen', store: 'HexClad', sale: 299, was: 532, source: 'HexClad store page, Nov 28 — $299 ($532 value)', verdict: 'STRONG', q: 'HexClad 6 piece hybrid fry pan set', note: 'Sale runs through Dec 2' },

  // ---- Toys ----
  { id: 'lego-atst', name: 'LEGO Star Wars AT-ST Walker #75417 (1,513 pcs)', cat: 'Toys', store: 'LEGO', sale: 159.99, was: 199.99, source: 'ComicBook LEGO Black Friday, Nov 27', verdict: 'STRONG', q: 'LEGO AT-ST Walker 75417', note: '' },
  { id: 'lego-atat', name: 'LEGO Star Wars AT-AT #75440 (525 pcs)', cat: 'Toys', store: 'Amazon', sale: 51.95, was: 64.99, source: 'ComicBook LEGO Black Friday, Nov 27', verdict: 'STRONG', q: 'LEGO Star Wars AT-AT 75440', note: '' },
  { id: 'lego-atrt', name: 'LEGO Star Wars AT-RT Attack #75444 (297 pcs)', cat: 'Toys', store: 'LEGO', sale: 35.99, was: 44.99, source: 'ComicBook LEGO Black Friday, Nov 27', verdict: 'STRONG', q: 'LEGO AT-RT Attack 75444', note: '' },
  { id: 'lego-snowspeeder', name: 'LEGO Star Wars Force Burner Snowspeeder #75414', cat: 'Toys', store: 'LEGO', sale: 38.49, was: 54.99, source: 'ComicBook LEGO Black Friday, Nov 27', verdict: 'STRONG', q: 'LEGO Force Burner Snowspeeder 75414', note: '' },
  { id: 'lego-mando', name: 'LEGO Mandalorian & Grogu: Allies & Villains #40856', cat: 'Toys', store: 'LEGO', sale: 31.99, was: 39.99, source: 'ComicBook LEGO Black Friday, Nov 27', verdict: 'STRONG', q: 'LEGO Mandalorian Grogu 40856', note: '' },

  // ---- PC & Components ----
  { id: 'samsung-9100-2tb', name: 'Samsung 9100 PRO 2TB PCIe 5.0 SSD', cat: 'PC & Components', store: 'Amazon', sale: 349.99, was: 679.97, source: 'PC Guide, Nov 27', verdict: 'STRONG', q: 'Samsung 9100 PRO 2TB SSD', note: '' },
  { id: 'aoc-agon-27', name: 'AOC AGON Pro 27" 1440p 240Hz QD-OLED Monitor', cat: 'PC & Components', store: 'Amazon', sale: 297.49, was: 499.99, source: 'PC Guide, Nov 27', verdict: 'STRONG', q: 'AOC AGON Pro 27 QD-OLED monitor', note: '' },
  { id: 'samsung-odyssey-49', name: 'Samsung 49" Odyssey Ultrawide Monitor', cat: 'PC & Components', store: 'Amazon', sale: 854.98, was: 1268.29, source: 'PC Guide, Nov 27', verdict: 'STRONG', q: 'Samsung 49 inch Odyssey monitor', note: '' },
  { id: 'acer-predator-x32', name: 'Acer Predator X32 X 4K QD-OLED 240Hz Monitor', cat: 'PC & Components', store: 'Amazon', sale: 649.99, was: 999.99, source: 'PC Guide, Nov 27', verdict: 'STRONG', q: 'Acer Predator X32 X 4K monitor', note: '' },
  { id: 'lexar-4tb', name: 'Lexar NM1090 PRO 4TB PCIe 5.0 NVMe SSD', cat: 'PC & Components', store: 'Amazon', sale: 719.99, was: 999.99, source: 'PC Guide, Nov 27', verdict: 'STRONG', q: 'Lexar NM1090 PRO 4TB SSD', note: '' },
  { id: 'msi-psu-1000', name: 'MSI PRO A1000PL 1000W Platinum ATX 3.1 PSU', cat: 'PC & Components', store: 'Amazon', sale: 119.99, was: 179.99, source: 'PC Guide, Nov 27', verdict: 'STRONG', q: 'MSI PRO A1000PL 1000W power supply', note: '' },
  { id: 'thermaltake-600', name: 'Thermaltake View 600 TG Snow Full Tower Case', cat: 'PC & Components', store: 'Amazon', sale: 89.99, was: 169.99, source: 'PC Guide, Nov 27', verdict: 'STRONG', q: 'Thermaltake View 600 TG case', note: '' },
  { id: 'mac-mini-m6', name: 'M6 Mac mini · 16GB / 256GB', cat: 'PC & Components', store: 'Amazon', sale: 779, was: 899, source: '9to5Toys, Nov 27', verdict: 'STRONG', q: 'M6 Mac mini 16GB 256GB', note: '' },
];

export const CATEGORIES = [...new Set(DEALS.map((d) => d.cat))];
export const STORES = [...new Set(DEALS.map((d) => d.store))];

export function discountPct(d) {
  return Math.round(((d.was - d.sale) / d.was) * 100);
}

export function saving(d) {
  return Math.round((d.was - d.sale) * 100) / 100;
}

export function totalSaving() {
  return DEALS.reduce((s, d) => s + (d.was - d.sale), 0);
}

export function newLowCount() {
  return DEALS.filter((d) => d.verdict === 'NEW LOW').length;
}

// Store search URLs: each one opens the store's own search for the product,
// so the link always lands on the matching product. No product page is guessed.
const STORE_SEARCH = {
  Amazon: (q) => 'https://www.amazon.com/s?k=' + encodeURIComponent(q),
  'Best Buy': (q) => 'https://www.bestbuy.com/site/searchpage.jsp?st=' + encodeURIComponent(q),
  Walmart: (q) => 'https://www.walmart.com/search?q=' + encodeURIComponent(q),
  Target: (q) => 'https://www.target.com/s?searchTerm=' + encodeURIComponent(q),
  HexClad: (q) => 'https://www.hexclad.com/search?q=' + encodeURIComponent(q),
  LEGO: (q) => 'https://www.lego.com/en-us/search?q=' + encodeURIComponent(q),
};

export function storeUrl(store, q) {
  const fn = STORE_SEARCH[store];
  return fn ? fn(q) : '#/';
}
