import { ACTION } from 'src/store/actions/constantsActions';
import { AppActions } from 'src/store/actions/appActions';

export type AppState = {
	loading: boolean;
	error: string | null;
};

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
