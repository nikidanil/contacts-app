import { Col, Row } from 'react-bootstrap';
import { ContactCard } from 'src/components/ContactCard';
import { useAppSelector } from 'src/hooks/reduxHooks';
import { selectFavoriteContacts } from 'src/store/selectors/contactsSelectors';

export const FavoritListPage = () => {
	const favoriteContacts = useAppSelector(selectFavoriteContacts);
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
