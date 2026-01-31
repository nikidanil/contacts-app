import { Contact, FavoriteContact, Group } from 'src/redux/reducers/types';
import { ACTION } from '../constantsActions';

export type SetContactsAction = {
	type: typeof ACTION.SET_CONTACTS;
	payload: Contact[];
};

export type SetGroupsAction = {
	type: typeof ACTION.SET_GROUPS;
	payload: Group[];
};

export type SetCurrentContactAction = {
	type: typeof ACTION.SET_CURRENT_CONTACT;
	payload: Contact;
};

export type SetCurrentGroupAction = {
	type: typeof ACTION.SET_CURRENT_GROUP;
	payload: Group;
};

export type SetContactsOnGroupAction = {
	type: typeof ACTION.SET_CONTACTS_ON_GROUP;
	payload: Group['id'];
};

export type SetFavoriteContactsAction = {
	type: typeof ACTION.SET_FAVORITE_CONTACTS;
	payload: FavoriteContact[];
};

export type AddContactInFavoriteAction = {
	type: typeof ACTION.ADD_CONTACT_IN_FAVORITE;
	payload: FavoriteContact;
};

export type RemoveContactInFavoriteAction = {
	type: typeof ACTION.REMOVE_CONTACT_IN_FAVORITE;
	payload: FavoriteContact['id'];
};

export type ContactsActions =
	| SetContactsAction
	| SetGroupsAction
	| SetCurrentContactAction
	| SetCurrentGroupAction
	| SetContactsOnGroupAction
	| SetFavoriteContactsAction
	| AddContactInFavoriteAction
	| RemoveContactInFavoriteAction;
