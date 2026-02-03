import { useState, useCallback, useMemo } from 'react';
import { FilterFormValues } from 'src/components/FilterForm';
import { Contact, Group } from 'src/store/types';

export const useContactListFilters = (contacts: Contact[], groups: Group[]) => {
	const [searchQuery, setSearchQuery] = useState('');
	const [filterByGroupId, setFilterByGroupId] = useState<string | ''>('');

	const baseContacts = useMemo(() => {
		if (!filterByGroupId) return contacts;
		const group = groups.find((group) => group.id === filterByGroupId);
		if (!group) return contacts;
		return contacts.filter((contact) => group.contactIds.includes(contact.id));
	}, [contacts, groups, filterByGroupId]);

	const filteredContacts = useMemo(
		() => baseContacts.filter((contact) => contact.name.toLowerCase().includes(searchQuery.toLowerCase())),
		[baseContacts, searchQuery],
	);

	const onFilterSubmit = useCallback((filterValue: Partial<FilterFormValues>) => {
		if (filterValue.name !== undefined) {
			setSearchQuery(filterValue.name);
		}
		if (filterValue.groupId !== undefined) {
			setFilterByGroupId(filterValue.groupId);
		}
	}, []);

	return { filteredContacts, onFilterSubmit };
};
