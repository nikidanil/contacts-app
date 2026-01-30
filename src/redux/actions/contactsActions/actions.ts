import { Contact, Group } from 'src/redux/reducers/types';
import { ACTION } from '../constantsActions';
import {
	AddContactInFavoriteAction,
	SetContactsAction,
	SetContactsOnGroupAction,
	SetFavoriteContactsAction,
	SetGroupsAction,
} from './types';

export const SetContactsActionCreator = (contacts: Contact[]): SetContactsAction => ({
	type: ACTION.SET_CONTACTS,
	payload: contacts,
});

export const SetGroupsActionCreator = (groups: Group[]): SetGroupsAction => ({
	type: ACTION.SET_GROUPS,
	payload: groups,
});

export const SetContactsOnGroupActionCreator = (groupId: Group['id']): SetContactsOnGroupAction => ({
	type: ACTION.SET_CONTACTS_ON_GROUP,
	payload: groupId,
});

export const SetFavoriteContactsActionCreator = (contacts: Contact[]): SetFavoriteContactsAction => ({
	type: ACTION.SET_FAVORITE_CONTACTS,
	payload: contacts,
});

export const AddContactInFavoriteActionCreator = (contact: Contact): AddContactInFavoriteAction => ({
	type: ACTION.ADD_CONTACT_IN_FAVORITE,
	payload: contact,
});
