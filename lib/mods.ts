/**
 * Die Tikiz-Mods. Quelle: READMEs der Mod-Repos (Stand 05.12.2026).
 * Neue Version oder neue Mod: hier eintragen, sonst ist nichts zu ändern.
 */

export type Mod = {
  name: string;
  /** Ein Satz aus Spielersicht (Englisch, wie auf Nexus). */
  summary: string;
  version: string;
  nexusId: number;
};

export type Game = {
  slug: string;
  title: string;
  nexusGame: string;
  steamUrl: string;
  /** Was man zum Installieren braucht, ein Satz. */
  requires: string;
  repo: string;
  mods: Mod[];
};

export const NEXUS_PROFILE = "https://www.nexusmods.com/profile/MematiX";

export function nexusUrl(game: Game, mod: Mod): string {
  return `https://www.nexusmods.com/${game.nexusGame}/mods/${mod.nexusId}`;
}

export const GAMES: Game[] = [
  {
    slug: "pc-store-together",
    title: "PC Store Together",
    nexusGame: "pcstoretogether",
    steamUrl: "https://store.steampowered.com/app/4990940/PC_Store_Together/",
    requires: "BepInEx 5. Each mod is a single DLL in BepInEx/plugins. Settings in the game with F8.",
    repo: "https://github.com/tikiz-dev/tikiz-mods-pc-store-together",
    mods: [
      { name: "Bench Autopilot", version: "1.4.0.0", nexusId: 18, summary: "Builds, rebuilds and repairs PCs on your workbench with one key press, down to the system install and the stress test." },
      { name: "Branch Manager", version: "1.4.0.2", nexusId: 20, summary: "An employee to hire: accepts repair jobs, buys trade-in PCs with haggling, orders parts and stock, and always leaves your cash buffer." },
      { name: "Stock Manager", version: "1.4.0.0", nexusId: 19, summary: "A new app on the shop computer: best sellers, reorder list, price help and lost sales." },
      { name: "Auto Day", version: "1.4.0.0", nexusId: 22, summary: "Opens the shop in the morning, ends the day after the last customer, and changes the speed of the clock." },
      { name: "Smart Helpers", version: "1.4.0.1", nexusId: 31, summary: "Rules for your stock helpers: they pack loose items into a new carton, fetch the trolley for deliveries, and you decide how they use the storage racks." },
      { name: "Tablet", version: "1.4.0.1", nexusId: 32, summary: "The shop computer from anywhere: one key raises it as a tablet, and your shop stays visible around it." },
      { name: "Crate", version: "1.4.0.0", nexusId: 21, summary: "A carry crate for ten different items, next to your normal hotbar." },
      { name: "Screw Helper", version: "1.4.0.0", nexusId: 23, summary: "Finishes the remaining screws for you, tightens all screws, removes parts from a checklist." },
      { name: "Real Names", version: "1.4.0.0", nexusId: 24, summary: "Real brand and product names for 214 products, plus real socket names." },
      { name: "Quick Sell", version: "1.4.0.0", nexusId: 25, summary: "Two buttons in the workshop storage to sell all broken or all used parts." },
      { name: "Rack Signs", version: "1.4.0.0", nexusId: 26, summary: "Your own signs above the PC storage shelves, with text and colour." },
      { name: "Rack Fix", version: "1.4.0.0", nexusId: 30, summary: "Pick up a storage rack even when every bay is full, and cartons land in the bay you aim at." },
      { name: "Trolley Bay", version: "1.4.0.0", nexusId: 44, summary: "Two parking bays for the trolleys: push a trolley over one and let go, and it glides into place." },
      { name: "Skip Intro", version: "1.4.0.0", nexusId: 27, summary: "Skips the 9 seconds of logos before the main menu." },
    ],
  },
  {
    slug: "tcg-card-shop-simulator",
    title: "TCG Card Shop Simulator",
    nexusGame: "tcgcardshopsimulator",
    steamUrl: "https://store.steampowered.com/app/3070070/TCG_Card_Shop_Simulator/",
    requires: "BepInEx 5. Each mod is a single DLL in BepInEx/plugins.",
    repo: "https://github.com/tikiz-dev/tikiz-mods-tcg-card-shop-simulator",
    mods: [
      { name: "Rival Shop", version: "1.7.0.2", nexusId: 2198, summary: "A second card shop opens in town. It makes a move every week, you answer, and the better shop wins customers." },
      { name: "Haggle", version: "1.7.0.1", nexusId: 2200, summary: "Customers who find a single card too expensive make an offer. You set the lowest price you accept." },
      { name: "Supplier Deals", version: "1.7.0.2", nexusId: 2201, summary: "Every day your supplier puts a few goods on offer, 10 to 30 % cheaper in the restock app." },
      { name: "Bank", version: "1.7.0.2", nexusId: 2203, summary: "A bank for your shop: savings account with daily interest, fixed deposits and a loan." },
      { name: "Auto Day", version: "1.7.0.1", nexusId: 2197, summary: "Opens the shop, pays the bills, switches the lights on in the evening and ends the day once the shop is empty." },
    ],
  },
  {
    slug: "schedule-i",
    title: "Schedule I",
    nexusGame: "schedule1",
    steamUrl: "https://store.steampowered.com/app/3164500/Schedule_I/",
    requires: "MelonLoader. The package already brings XUnity.AutoTranslator.",
    repo: "https://github.com/tikiz-dev/tikiz-mods-schedule-i",
    mods: [
      { name: "German Translation", version: "1.0.0", nexusId: 3365, summary: "A complete German translation, written from scratch: about 3,300 entries from menus to phone apps and dialogue." },
    ],
  },
];

export const MOD_COUNT = GAMES.reduce((n, g) => n + g.mods.length, 0);
