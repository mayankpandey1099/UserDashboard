import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

export type SortOrder = "asc" | "desc" | null;

interface CommentsState {
  data: any[];
  loading: boolean;
  page: number;
  pageSize: number;
  searchText: string;
  sortKey: "postId" | "name" | "email" | null;
  sortOrder: SortOrder;
}

const STORAGE_KEY = "comments_dashboard_state";

const loadStateFromStorage = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const saveStateToStorage = (state: CommentsState) => {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      page: state.page,
      pageSize: state.pageSize,
      searchText: state.searchText,
      sortKey: state.sortKey,
      sortOrder: state.sortOrder,
    }),
  );
};

const persistedState = loadStateFromStorage();

const initialState: CommentsState = {
  data: [],
  loading: false,

  page: persistedState?.page ?? 1,
  pageSize: persistedState?.pageSize ?? 10,

  searchText: persistedState?.searchText ?? "",

  sortKey: persistedState?.sortKey ?? null,
  sortOrder: persistedState?.sortOrder ?? null,
};

const commentsSlice = createSlice({
  name: "comments",
  initialState,
  reducers: {
    setComments(state, action: PayloadAction<any[]>) {
      state.data = action.payload;
    },
    setCommentsLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },
    setPage(state, action: PayloadAction<number>) {
      state.page = action.payload;
      saveStateToStorage(state);
    },
    setPageSize(state, action: PayloadAction<number>) {
      state.pageSize = action.payload;
      state.page = 1;
      saveStateToStorage(state);
    },
    setSearchText(state, action: PayloadAction<string>) {
      state.searchText = action.payload;
      state.page = 1;
      saveStateToStorage(state);
    },
    setSort(
      state,
      action: PayloadAction<{
        key: "postId" | "name" | "email";
        order: SortOrder;
      }>,
    ) {
      state.sortKey = action.payload.key;
      state.sortOrder = action.payload.order;
      state.page = 1;
      saveStateToStorage(state);
    },

    clearSort(state) {
      state.sortKey = null;
      state.sortOrder = null;
      saveStateToStorage(state);
    },
  },
});

export const {
  setComments,
  setCommentsLoading,
  setPage,
  setPageSize,
  setSearchText,
  setSort,
  clearSort,
} = commentsSlice.actions;

export default commentsSlice.reducer;
