import { Contact, Group } from 'src/redux/reducers/types';
import { ACTION } from '../constantsActions';
import {
	SetContactsAction,
	SetContactsOnGroupAction,
	SetCurrentContactAction,
	SetCurrentGroupAction,
	SetGroupsAction,
	ToggleContactInFavoriteAction,
} from './types';

export const setContactsActionCreator = (contacts: Contact[]): SetContactsAction => ({
	type: ACTION.SET_CONTACTS,
	payload: contacts,
});

export const setGroupsActionCreator = (groups: Group[]): SetGroupsAction => ({
	type: ACTION.SET_GROUPS,
	payload: groups,
});

export const setCurrentContactActionCreator = (contact: Contact): SetCurrentContactAction => ({
	type: ACTION.SET_CURRENT_CONTACT,
	payload: contact,
});

export const setCurrentGroupActionCreator = (group: Group): SetCurrentGroupAction => ({
	type: ACTION.SET_CURRENT_GROUP,
	payload: group,
});

export const setContactsOnGroupActionCreator = (groupId: Group['id']): SetContactsOnGroupAction => ({
	type: ACTION.SET_CONTACTS_ON_GROUP,
	payload: groupId,
});

export const toggleContactInFavoriteActionCreator = (contact: Contact): ToggleContactInFavoriteAction => ({
	type: ACTION.TOGGLE_CONTACT_IN_FAVORITE,
	payload: contact,
});
