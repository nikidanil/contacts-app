import { ACTION } from '../constantsActions';
import { SetErrorAction, SetLoadingAction } from './types';

export const SetLoadingActionCreator = (loading: boolean): SetLoadingAction => ({
	type: ACTION.SET_LOADING,
	payload: loading,
});

export const SetErrorActionCreator = (error: string | null): SetErrorAction => ({
	type: ACTION.SET_ERROR,
	payload: error,
});
