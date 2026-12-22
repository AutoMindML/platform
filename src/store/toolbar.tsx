import { create } from "zustand";

/** Layout of an item list. */
export type ViewStatus = "grid" | "list";
/** Field that sorts an item list. */
export type SortAction = "name" | "created_at" | "updated_at" | "id";
/** Layout, order and filters of an item list. */
export type ToolbarState = {
  view: ViewStatus;
  sortBy: SortAction;
  isDescending: boolean;
  search: string;
  filterType: string;
};

interface ToolbarStoreProps extends ToolbarState {
  setActions: (
    v: {
      view: ViewStatus;
      sortBy: SortAction;
      isDescending: boolean;
      search: string;
      filterType: string;
    },
  ) => void;
}

/** Store of the list toolbar. All item pages share it. */
export const useToolbarStore = create<
  ToolbarStoreProps
>()((set) => ({
  view: "list",
  sortBy: "created_at",
  isDescending: true,
  search: "",
  filterType: "all",

  setActions(v) {
    set({
      view: v.view,
      sortBy: v.sortBy,
      isDescending: v.isDescending,
      search: v.search,
      filterType: v.filterType,
    });
  },
}));
