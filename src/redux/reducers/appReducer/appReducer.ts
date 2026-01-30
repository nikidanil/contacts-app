import { ACTION } from 'src/redux/actions/constantsActions';
import { AppState } from './types';
import { AppActions } from 'src/redux/actions/appActions';

const initialState: AppState = {
	loading: false,
	error: null,
};

export const appReducer = (state = initialState, action: AppActions): AppState => {
	switch (action.type) {
		case ACTION.SET_LOADING:
			return {
				...state,
				loading: action.payload,
			};

		case ACTION.SET_ERROR:
			return {
				...state,
				error: action.payload,
			};

		default:
			return state;
	}
};
