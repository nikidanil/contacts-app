import { RootState } from 'src/store/store';

export const selectLoading = (state: RootState) => state.app.loading;

export const selectError = (state: RootState) => state.app.error;
