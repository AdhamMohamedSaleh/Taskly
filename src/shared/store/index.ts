import { configureStore } from '@reduxjs/toolkit';
import activeProject from '@/features/projects/store/active-project.slice';
import projectsList from '@/features/projects/store/projects-list.slice';
import epicsList from '@/features/epics/store/epics-list.slice';

export const makeStore = () =>
  configureStore({ reducer: { activeProject, projectsList, epicsList } });

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];
