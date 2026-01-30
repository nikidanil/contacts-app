import { ACTION } from '../constantsActions';
import { SetFilterContactsByGroup, SetSearchQueryAction } from './types';

export const setSearchQuery = (query: string | ''): SetSearchQueryAction => ({
	type: ACTION.SET_SEARCH_QUERY,
	payload: query,
});

export const setFilterContactsByGroup = (groupId: string | null): SetFilterContactsByGroup => ({
	type: ACTION.SET_FILTER_CONTACTS_BY_GROUP,
	payload: groupId,
});
