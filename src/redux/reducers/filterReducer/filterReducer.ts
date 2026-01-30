import { FilterActions } from 'src/redux/actions/filterActions';
import { FilterState } from './types';
import { ACTION } from 'src/redux/actions/constantsActions';

const initialState: FilterState = {
	searchQuery: '',
	filterContactsByGroup: null,
};

export const filterReducer = (state = initialState, action: FilterActions) => {
	switch (action.type) {
		case ACTION.SET_SEARCH_QUERY:
			return {
				...state,
				searchQuery: action.payload,
			};

		case ACTION.SET_FILTER_CONTACTS_BY_GROUP:
			return {
				...state,
				filterContactsByGroup: action.payload,
			};

		default:
			return state;
	}
};
