import { ACTION } from '../constantsActions';
import { SetErrorAction, SetLoadingAction } from './types';

export const setLoadingActionCreator = (loading: boolean): SetLoadingAction => ({
	type: ACTION.SET_LOADING,
	payload: loading,
});

export const setErrorActionCreator = (error: string | null): SetErrorAction => ({
	type: ACTION.SET_ERROR,
	payload: error,
});
