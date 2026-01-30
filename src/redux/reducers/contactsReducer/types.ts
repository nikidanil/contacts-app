import { Contact, Group } from '../types';

export type ContactsState = {
	contacts: Contact[] | [];
	favoriteContacts: Contact[] | [];
	contactsOnGroup: Contact[] | [];
	groups: Group[] | [];
};
