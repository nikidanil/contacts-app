import { useState, useCallback, useMemo } from 'react';
import { FilterFormValues } from 'src/components/FilterForm';
import { useGetContactsQuery } from 'src/redux/contacts';
import { useGetGroupsQuery } from 'src/redux/groups';

export const useContactListFilters = () => {
	const { data: contacts = [] } = useGetContactsQuery();
	const { data: groups = [] } = useGetGroupsQuery();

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

	return { filteredContacts, groups, onFilterSubmit };
};
