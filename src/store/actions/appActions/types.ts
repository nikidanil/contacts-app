import { ACTION } from '../constantsActions';

export type SetLoadingAction = {
	type: typeof ACTION.SET_LOADING;
	payload: boolean;
};

export type SetErrorAction = {
	type: typeof ACTION.SET_ERROR;
	payload: string | null;
};

export type AppActions = SetLoadingAction | SetErrorAction;
