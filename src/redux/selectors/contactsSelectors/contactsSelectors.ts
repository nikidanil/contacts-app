import { RootState } from 'src/redux/store';

export const selectContacts = (state: RootState) => {
	const { contacts, contactsOnGroup } = state.contacts;
	const { filterContactsByGroup, searchQuery } = state.filter;

	const baseContacts = filterContactsByGroup ? contactsOnGroup : contacts;

	const filteredContacts = baseContacts.filter((contact) =>
		contact.name.toLowerCase().includes(searchQuery.toLowerCase()),
	);

	return filteredContacts;
};

export const selectContactsOnGroup = (state: RootState) => state.contacts.contactsOnGroup;

export const selectFavoriteContacts = (state: RootState) => state.contacts.favoriteContacts;

export const selecGroups = (state: RootState) => state.contacts.groups;
