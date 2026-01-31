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

export const selectFavoriteContacts = (state: RootState) => {
	const { contacts, favoriteContacts } = state.contacts;

	const favoriteContactIds = favoriteContacts.map((item) => item.contactId);

	return contacts.filter((contact) => favoriteContactIds.includes(contact.id));
};

export const selectContactsOnGroup = (state: RootState) => state.contacts.contactsOnGroup;

export const selectCurrentContact = (state: RootState) => state.contacts.currentContact;

export const selectCurrentGroup = (state: RootState) => state.contacts.currentGroup;

export const selectGroups = (state: RootState) => state.contacts.groups;
