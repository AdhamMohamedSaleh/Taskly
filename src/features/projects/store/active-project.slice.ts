import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from '@reduxjs/toolkit';
import { getProjectById } from '@/features/projects/services/get-project-by-id.service';

type ActiveProjectState = {
  id: string | null;
  name: string | null;
};

const initialState: ActiveProjectState = { id: null, name: null };

export const fetchActiveProject = createAsyncThunk(
  'activeProject/fetch',
  async (projectId: string) => {
    const project = await getProjectById(projectId);
    return project.name;
  },
);

const activeProjectSlice = createSlice({
  name: 'activeProject',
  initialState,
  reducers: {
    setActiveProjectName(state, action: PayloadAction<string>) {
      state.name = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchActiveProject.pending, (state, action) => {
        if (state.id !== action.meta.arg) {
          state.id = action.meta.arg;
          state.name = null;
        }
      })
      .addCase(fetchActiveProject.fulfilled, (state, action) => {
        if (state.id === action.meta.arg) {
          state.name = action.payload;
        }
      });
  },
});

export const { setActiveProjectName } = activeProjectSlice.actions;
export default activeProjectSlice.reducer;
