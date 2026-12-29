import seedJson from "@/data/seed.json";
import type { YoutubeRef } from "@/lib/youtube";

export type CardChannel = {
  id: string;
  name: string;
  country: string;
  categories: string[];
  quality?: string;
  logo?: string;
};

export type Channel = CardChannel & {
  url?: string;
  youtube?: YoutubeRef | null;
};

export type CountryInfo = { code: string; name: string; flag: string; count: number };
export type CategoryInfo = { id: string; name: string; count: number };

export type ExploreSearch = {
  q: string;
  country: string;
  category: string;
  page: number;
};

export const emptySearch: ExploreSearch = { q: "", country: "", category: "", page: 1 };

type SeedFile = {
  total: number;
  countryTotal: number;
  categoryTotal: number;
  countries: CountryInfo[];
  categories: CategoryInfo[];
  shelves: Record<string, CardChannel[]>;
};

export const seed = seedJson as SeedFile;

const countryByCode = new Map(seed.countries.map((c) => [c.code, c]));
const categoryById = new Map(seed.categories.map((c) => [c.id, c]));

export function countryName(code: string): string {
  return countryByCode.get(code)?.name ?? code;
}

export function countryFlag(code: string): string {
  return countryByCode.get(code)?.flag ?? "";
}

export function categoryName(id: string): string {
  if (id === "youtube") return "YouTube";
  return categoryById.get(id)?.name ?? id;
}

export type CatalogFile = { v: number; channels: string[][] };

let pending: Promise<CatalogFile> | null = null;
let index: Map<string, string[]> | null = null;

export function loadCatalog(): Promise<CatalogFile> {
  if (!pending) {
    pending = import("@/data/catalog.json").then((mod) => {
      const file = mod.default as CatalogFile;
      index = new Map(file.channels.map((row) => [row[0], row]));
      return file;
    });
  }
  return pending;
}

export function rowToChannel(row: string[]): Channel {
  return {
    id: row[0] ?? "",
    name: row[1] ?? row[0] ?? "",
    country: row[2] ?? "",
    categories: row[3] ? row[3].split("|").filter(Boolean) : [],
    quality: row[4] ?? "",
    logo: row[5] ?? "",
    url: row[6] ?? "",
  };
}

export async function findCatalogChannel(id: string): Promise<Channel | null> {
  await loadCatalog();
  const row = index?.get(id);
  return row ? rowToChannel(row) : null;
}

export function formatCount(n: number): string {
  return new Intl.NumberFormat("en-US").format(n);
}
