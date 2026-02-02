import { ACTION } from '../constantsActions';

export type SetSearchQueryAction = {
	type: typeof ACTION.SET_SEARCH_QUERY;
	payload: string | '';
};

export type SetFilterContactsByGroup = {
	type: typeof ACTION.SET_FILTER_CONTACTS_BY_GROUP;
	payload: string | null;
};

export type FilterActions = SetSearchQueryAction | SetFilterContactsByGroup;
