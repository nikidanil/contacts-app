import { Col, Row } from 'react-bootstrap';
import { ContactCard } from 'src/components/ContactCard';
import { useGetContactsQuery } from 'src/redux/contacts';

export const FavoritListPage = () => {
	const { data: contacts = [] } = useGetContactsQuery();
	const favoriteContacts = contacts.filter((contact) => contact.isFavorite);

	return (
		<Row xxl={4} className='g-4'>
			{favoriteContacts.map((contact) => (
				<Col key={contact.id}>
					<ContactCard contact={contact} withLink />
				</Col>
			))}
		</Row>
	);
};
