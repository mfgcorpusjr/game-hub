import { create } from "zustand";

type Query = {
  genreId?: number;
  platformId?: number;
  ordering?: string;
  search?: string;
};

type GameQueryStore = {
  query: Query;
  setGenreId: (genreId?: number) => void;
  setPlatformId: (platformId?: number) => void;
  setOrdering: (ordering?: string) => void;
  setSearch: (search?: string) => void;
  reset: () => void;
};

const useGameQueryStore = create<GameQueryStore>((set) => ({
  query: {} as Query,

  setGenreId: (genreId) =>
    set((state) => ({ query: { ...state.query, genreId } })),

  setPlatformId: (platformId) =>
    set((state) => ({ query: { ...state.query, platformId } })),

  setOrdering: (ordering) =>
    set((state) => ({ query: { ...state.query, ordering } })),

  setSearch: (search) => set({ query: { search } }),

  reset: () => set({ query: {} }),
}));

export default useGameQueryStore;
