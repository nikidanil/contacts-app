import { Contact, Group } from '../types';

export type ContactsState = {
	contacts: Contact[] | [];
	currentContact: Contact | null;
	favoriteContacts: Contact[] | [];
	contactsOnGroup: Contact[] | [];
	groups: Group[] | [];
	currentGroup: Group | null;
};
