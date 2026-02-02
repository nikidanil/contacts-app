import { ACTION } from '../constantsActions';
import { SetFilterContactsByGroup, SetSearchQueryAction } from './types';

export const setSearchQueryActionCreator = (query: string | ''): SetSearchQueryAction => ({
	type: ACTION.SET_SEARCH_QUERY,
	payload: query,
});

export const setFilterContactsByGroupActionCreator = (groupId: string | ''): SetFilterContactsByGroup => ({
	type: ACTION.SET_FILTER_CONTACTS_BY_GROUP,
	payload: groupId,
});
