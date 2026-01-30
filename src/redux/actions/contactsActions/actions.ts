import { Contact, Group } from 'src/redux/reducers/types';
import { ACTION } from '../constantsActions';
import {
	AddContactInFavoriteAction,
	SetContactsAction,
	SetContactsOnGroupAction,
	SetCurrentContactAction,
	SetCurrentGroupAction,
	SetFavoriteContactsAction,
	SetGroupsAction,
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

export const setFavoriteContactsActionCreator = (contacts: Contact[]): SetFavoriteContactsAction => ({
	type: ACTION.SET_FAVORITE_CONTACTS,
	payload: contacts,
});

export const addContactInFavoriteActionCreator = (contact: Contact): AddContactInFavoriteAction => ({
	type: ACTION.ADD_CONTACT_IN_FAVORITE,
	payload: contact,
});
