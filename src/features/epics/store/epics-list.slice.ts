import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { getProjectEpics } from '@/features/epics/services/get-project-epics.service';
import type { Epic, EpicsPage } from '@/features/epics/types/epic';
import { EPICS_PAGE_SIZE } from '@/features/epics/utils/pagination';

type EpicsListState = {
  projectId: string | null;
  searchTerm: string;
  epics: Epic[];
  currentPage: number;
  limit: number;
  totalCount: number;
  status: 'idle' | 'loading' | 'success' | 'error';
  errorStatus: number | null;
  loadingMore: boolean;
  loadMoreFailed: boolean;
  requestId: string | null;
};

const initialState: EpicsListState = {
  projectId: null,
  searchTerm: '',
  epics: [],
  currentPage: 1,
  limit: EPICS_PAGE_SIZE,
  totalCount: 0,
  status: 'idle',
  errorStatus: null,
  loadingMore: false,
  loadMoreFailed: false,
  requestId: null,
};

type EpicsListRootState = { epicsList: EpicsListState };
type ThunkConfig = { state: EpicsListRootState; rejectValue: number | null };

type FetchEpicsPageArg = {
  projectId: string;
  page: number;
  search: string;
};

function getErrorStatus(error: unknown) {
  return error instanceof Error &&
    'status' in error &&
    typeof error.status === 'number'
    ? error.status
    : null;
}

export const fetchEpicsPage = createAsyncThunk<
  EpicsPage,
  FetchEpicsPageArg,
  ThunkConfig
>(
  'epicsList/fetchPage',
  async ({ projectId, page, search }, { getState, rejectWithValue }) => {
    const { limit } = getState().epicsList;
    try {
      return await getProjectEpics({
        projectId,
        limit,
        offset: (page - 1) * limit,
        search,
      });
    } catch (error) {
      return rejectWithValue(getErrorStatus(error));
    }
  },
  {
    condition: ({ projectId, page, search }, { getState }) => {
      const state = getState().epicsList;
      return !(
        state.status === 'loading' &&
        state.projectId === projectId &&
        state.currentPage === page &&
        state.searchTerm === search
      );
    },
  },
);

export const selectHasMoreEpics = (state: EpicsListRootState) => {
  const { currentPage, limit, totalCount } = state.epicsList;
  return currentPage * limit < totalCount;
};

export const fetchMoreEpics = createAsyncThunk<EpicsPage, string, ThunkConfig>(
  'epicsList/fetchMore',
  async (projectId, { getState, rejectWithValue }) => {
    const { currentPage, limit, searchTerm } = getState().epicsList;
    try {
      return await getProjectEpics({
        projectId,
        limit,
        offset: currentPage * limit,
        search: searchTerm,
      });
    } catch (error) {
      return rejectWithValue(getErrorStatus(error));
    }
  },
  {
    condition: (projectId, { getState }) => {
      const state = getState().epicsList;
      return (
        state.projectId === projectId &&
        state.status === 'success' &&
        !state.loadingMore &&
        selectHasMoreEpics(getState())
      );
    },
  },
);

const epicsListSlice = createSlice({
  name: 'epicsList',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchEpicsPage.pending, (state, action) => {
        const { projectId, page, search } = action.meta.arg;
        if (state.projectId !== projectId) {
          state.projectId = projectId;
          state.epics = [];
          state.totalCount = 0;
        }
        state.searchTerm = search;
        state.status = 'loading';
        state.currentPage = page;
        state.errorStatus = null;
        state.loadingMore = false;
        state.loadMoreFailed = false;
        state.requestId = action.meta.requestId;
      })
      .addCase(fetchEpicsPage.fulfilled, (state, action) => {
        if (state.requestId !== action.meta.requestId) {
          return;
        }
        state.epics = action.payload.epics;
        state.totalCount = action.payload.totalCount;
        state.status = 'success';
      })
      .addCase(fetchEpicsPage.rejected, (state, action) => {
        if (state.requestId !== action.meta.requestId) {
          return;
        }
        state.status = 'error';
        state.errorStatus = action.payload ?? null;
      })
      .addCase(fetchMoreEpics.pending, (state, action) => {
        state.loadingMore = true;
        state.loadMoreFailed = false;
        state.requestId = action.meta.requestId;
      })
      .addCase(fetchMoreEpics.fulfilled, (state, action) => {
        if (state.requestId !== action.meta.requestId) {
          return;
        }
        const loadedIds = new Set(state.epics.map((epic) => epic.id));
        state.epics.push(
          ...action.payload.epics.filter((epic) => !loadedIds.has(epic.id)),
        );
        state.totalCount = action.payload.totalCount;
        state.currentPage += 1;
        state.loadingMore = false;
      })
      .addCase(fetchMoreEpics.rejected, (state, action) => {
        if (state.requestId !== action.meta.requestId) {
          return;
        }
        state.loadingMore = false;
        state.loadMoreFailed = true;
        state.errorStatus = action.payload ?? null;
      });
  },
});

export default epicsListSlice.reducer;
