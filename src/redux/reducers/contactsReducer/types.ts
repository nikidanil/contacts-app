import { Contact, FavoriteContact, Group } from '../types';

export type ContactsState = {
	contacts: Contact[] | [];
	currentContact: Contact | null;
	favoriteContacts: FavoriteContact[];
	contactsOnGroup: Contact[] | [];
	groups: Group[] | [];
	currentGroup: Group | null;
};
