/**
 * Set 19 unit portraits.
 *
 * Community Dragon has no Set 19 asset tree yet (checked 17 November 2026: the
 * PBE payload still stops at Set 18, and there is no `tft19_` folder under
 * `assets/characters/` or `assets/ux/tft/championsplashes/`), so a catalogue load
 * for this set resolves nothing and every unit would render as an empty tile.
 *
 * This is the artwork that does exist: the square unit portraits shipped with the
 * 19.0 PBE build, addressed by the same `DA_<Champion>19` ids the client uses.
 * The copy lives on tactics.tools' asset host (`/img/s99/face/`, its slot for the
 * set that is not live yet), as `da_<champion>19.jpg` (Ahri and Seraphine keep
 * their own file names, see `PORTRAIT_FILES`). It is a portrait and nothing more —
 * no cost, trait or unlock is read from it — and it is a fallback, not a source:
 * the moment `load-assets --set 19` fills real catalogue rows, those win and this
 * file is not consulted.
 *
 * Fetched through `/api/image` like the Community Dragon tree, so a slow or
 * failing request is retried and cached instead of leaving a blank tile.
 */

const PORTRAIT_ROOT = "https://ap.tft.tools/img/s99/face/";

/** The three units whose file name does not follow `da_<champion>19.jpg`. */
const PORTRAIT_FILES: Record<string, string> = {
  ahri: "da_19_ahri.png",
  akalitruedamage: "da_akali_truedamage19.jpg",
  seraphine: "da_seraphine19_indie.jpg",
};

/** Roster name -> asset name, lowercased. Two Akalis, two portraits. */
const PORTRAIT_SLUGS: Record<string, string> = {
  "Ahri": "ahri",
  "Akali (K|DA)": "akalikda",
  "Akali (True Damage)": "akalitruedamage",
  "Alistar": "alistar",
  "Alune": "alune",
  "Amumu": "amumu",
  "Annie": "annie",
  "Aphelios": "aphelios",
  "Ashe": "ashe",
  "Aurora": "aurora",
  "Bard": "bard",
  "Baron Nashor": "baronnashor",
  "Braum": "braum",
  "Briar": "briar",
  "Camille": "camille",
  "Dr. Mundo": "drmundo",
  "Draven": "draven",
  "Ekko": "ekko",
  "Elise": "elise",
  "Evelynn": "evelynn",
  "Ezreal": "ezreal",
  "Galio": "galio",
  "Garen": "garen",
  "Gnar": "gnar",
  "Gragas": "gragas",
  "Graves": "graves",
  "Gwen": "gwen",
  "Illaoi": "illaoi",
  "Janna": "janna",
  "Jax": "jax",
  "Jhin": "jhin",
  "Jinx": "jinx",
  "K'Sante": "ksante",
  "Kai'Sa": "kaisa",
  "Karthus": "karthus",
  "Katarina": "katarina",
  "Kayle": "kayle",
  "Kayn": "kayn",
  "Kennen": "kennen",
  "Kobuko": "kobuko",
  "Lee Sin": "leesin",
  "Leona": "leona",
  "Lillia": "lillia",
  "Locke": "locke",
  "Lucian": "lucian",
  "Lulu": "lulu",
  "Lux": "lux",
  "Malzahar": "malzahar",
  "Mel": "mel",
  "Miss Fortune": "missfortune",
  "Mordekaiser": "mordekaiser",
  "Nasus": "nasus",
  "Neeko": "neeko",
  "Nidalee": "nidalee",
  "Nunu & Willump": "nunu",
  "Olaf": "olaf",
  "Pyke": "pyke",
  "Qiyana": "qiyana",
  "Rakan": "rakan",
  "Rell": "rell",
  "Renata Glasc": "renataglasc",
  "Renekton": "renekton",
  "Samira": "samira",
  "Senna": "senna",
  "Seraphine": "seraphine",
  "Sett": "sett",
  "Shyvana": "shyvana",
  "Smeech": "smeech",
  "Sona": "sona",
  "Swain": "swain",
  "Syndra": "syndra",
  "Taliyah": "taliyah",
  "Taric": "taric",
  "Teemo": "teemo",
  "Thresh": "thresh",
  "Tibbers": "tibbers",
  "Tristana": "tristana",
  "Twisted Fate": "twistedfate",
  "Varus": "varus",
  "Vayne": "vayne",
  "Vi": "vi",
  "Viego": "viego",
  "Vladimir": "vladimir",
  "Wukong": "wukong",
  "Xayah": "xayah",
  "Yasuo": "yasuo",
  "Yone": "yone",
  "Yorick": "yorick",
  "Yunara": "yunara",
  "Yuumi": "yuumi",
  "Zac": "zac",
  "Zeri": "zeri",
  "Ziggs": "ziggs",
  "Zoe": "zoe",
};

/** How many of the roster's units this file can picture. */
export const set19PortraitCount = Object.keys(PORTRAIT_SLUGS).length;

/** Portrait URL for a roster name, or null when there is no art for it. */
export function portraitFor(unitName: string): string | null {
  const slug = PORTRAIT_SLUGS[unitName];
  if (!slug) return null;
  const file = PORTRAIT_FILES[slug] ?? `da_${slug}19.jpg`;
  return `${PORTRAIT_ROOT}${file}?w=116`;
}
