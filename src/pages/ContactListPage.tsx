import { observer } from 'mobx-react-lite';
import { Col, Row } from 'react-bootstrap';
import { ContactCard } from 'src/components/ContactCard';
import { FilterForm } from 'src/components/FilterForm';
import { useContactListFilters } from 'src/hooks/useContactListFilters';
import { contactsStore } from 'src/store/contactsStore';
import { groupsStore } from 'src/store/groupsStore';

export const ContactListPage = observer(() => {
	const contacts = contactsStore.contacts;
	const groups = groupsStore.groups;

	const { filteredContacts, onFilterSubmit } = useContactListFilters(contacts, groups);

	return (
		<Row xxl={1}>
			<Col className='mb-3'>
				<FilterForm groupContactsList={groups} initialValues={{}} onSubmit={onFilterSubmit} />
			</Col>
			<Col>
				<Row xxl={4} className='g-4'>
					{filteredContacts.map((contact) => (
						<Col key={contact.id}>
							<ContactCard contact={contact} withLink />
						</Col>
					))}
				</Row>
			</Col>
		</Row>
	);
});
