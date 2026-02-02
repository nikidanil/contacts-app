import { FilterActions } from 'src/store/actions/filterActions';
import { ACTION } from 'src/store/actions/constantsActions';
import { Group } from '../types';

export type FilterState = {
	searchQuery: string;
	filterContactsByGroup: Group['id'] | '';
};

const initialState: FilterState = {
	searchQuery: '',
	filterContactsByGroup: '',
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
