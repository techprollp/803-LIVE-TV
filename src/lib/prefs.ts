import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Channel } from "@/lib/catalog";

export type RegionMode = "india" | "international";

type Prefs = {
  mode: RegionMode;
  favorites: string[];
  custom: Channel[];
  setMode: (mode: RegionMode) => void;
  toggleFavorite: (id: string) => void;
  addCustom: (channel: Channel) => void;
  removeCustom: (id: string) => void;
};

export const usePrefs = create<Prefs>()(
  persist(
    (set, get) => ({
      mode: "india",
      favorites: [],
      custom: [],
      setMode: (mode) => set({ mode }),
      toggleFavorite: (id) => {
        const current = get().favorites;
        set({
          favorites: current.includes(id) ? current.filter((item) => item !== id) : [id, ...current],
        });
      },
      addCustom: (channel) =>
        set({ custom: [channel, ...get().custom.filter((item) => item.id !== channel.id)] }),
      removeCustom: (id) => set({ custom: get().custom.filter((item) => item.id !== id) }),
    }),
    { name: "803-live-streem", skipHydration: true },
  ),
);
