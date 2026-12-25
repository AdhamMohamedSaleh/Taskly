import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { getProjects } from '@/features/projects/services/get-project.service';
import type { Project, ProjectsPage } from '@/features/projects/types/project';
import { PROJECTS_PAGE_SIZE } from '@/features/projects/utils/pagination';

type ProjectsListState = {
  projects: Project[];
  currentPage: number;
  limit: number;
  totalCount: number;
  status: 'idle' | 'loading' | 'success' | 'error';
  errorStatus: number | null;
  loadingMore: boolean;
  loadMoreFailed: boolean;
  requestId: string | null;
};

const initialState: ProjectsListState = {
  projects: [],
  currentPage: 1,
  limit: PROJECTS_PAGE_SIZE,
  totalCount: 0,
  status: 'idle',
  errorStatus: null,
  loadingMore: false,
  loadMoreFailed: false,
  requestId: null,
};

type ProjectsListRootState = { projectsList: ProjectsListState };
type ThunkConfig = { state: ProjectsListRootState; rejectValue: number | null };

function getErrorStatus(error: unknown) {
  return error instanceof Error &&
    'status' in error &&
    typeof error.status === 'number'
    ? error.status
    : null;
}

export const fetchProjectsPage = createAsyncThunk<
  ProjectsPage,
  number,
  ThunkConfig
>(
  'projectsList/fetchPage',
  async (page, { getState, rejectWithValue }) => {
    const { limit } = getState().projectsList;
    try {
      return await getProjects({ limit, offset: (page - 1) * limit });
    } catch (error) {
      return rejectWithValue(getErrorStatus(error));
    }
  },
  {
    condition: (page, { getState }) => {
      const { status, currentPage } = getState().projectsList;
      return !(status === 'loading' && currentPage === page);
    },
  },
);

export const selectHasMoreProjects = (state: ProjectsListRootState) => {
  const { currentPage, limit, totalCount } = state.projectsList;
  return currentPage * limit < totalCount;
};

export const fetchMoreProjects = createAsyncThunk<
  ProjectsPage,
  void,
  ThunkConfig
>(
  'projectsList/fetchMore',
  async (_, { getState, rejectWithValue }) => {
    const { currentPage, limit } = getState().projectsList;
    try {
      return await getProjects({ limit, offset: currentPage * limit });
    } catch (error) {
      return rejectWithValue(getErrorStatus(error));
    }
  },
  {
    condition: (_, { getState }) => {
      const { status, loadingMore } = getState().projectsList;
      return (
        status === 'success' &&
        !loadingMore &&
        selectHasMoreProjects(getState())
      );
    },
  },
);

const projectsListSlice = createSlice({
  name: 'projectsList',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProjectsPage.pending, (state, action) => {
        state.status = 'loading';
        state.currentPage = action.meta.arg;
        state.errorStatus = null;
        state.loadingMore = false;
        state.loadMoreFailed = false;
        state.requestId = action.meta.requestId;
      })
      .addCase(fetchProjectsPage.fulfilled, (state, action) => {
        if (state.requestId !== action.meta.requestId) {
          return;
        }
        state.projects = action.payload.projects;
        state.totalCount = action.payload.totalCount;
        state.status = 'success';
      })
      .addCase(fetchProjectsPage.rejected, (state, action) => {
        if (state.requestId !== action.meta.requestId) {
          return;
        }
        state.status = 'error';
        state.errorStatus = action.payload ?? null;
      })
      .addCase(fetchMoreProjects.pending, (state, action) => {
        state.loadingMore = true;
        state.loadMoreFailed = false;
        state.requestId = action.meta.requestId;
      })
      .addCase(fetchMoreProjects.fulfilled, (state, action) => {
        if (state.requestId !== action.meta.requestId) {
          return;
        }
        const loadedIds = new Set(state.projects.map((project) => project.id));
        state.projects.push(
          ...action.payload.projects.filter(
            (project) => !loadedIds.has(project.id),
          ),
        );
        state.totalCount = action.payload.totalCount;
        state.currentPage += 1;
        state.loadingMore = false;
      })
      .addCase(fetchMoreProjects.rejected, (state, action) => {
        if (state.requestId !== action.meta.requestId) {
          return;
        }
        state.loadingMore = false;
        state.loadMoreFailed = true;
        state.errorStatus = action.payload ?? null;
      });
  },
});

export default projectsListSlice.reducer;
