import { Card, ListGroup, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { toggleContactToFavorite } from 'src/store/actions/contactsActions/asyncActions';
import { useAppDispatch } from 'src/hooks/reduxHooks';
import { Contact } from 'src/store/reducers/types';

interface ContactCardProps {
	contact: Contact;
	withLink?: boolean;
}

export const ContactCard = ({
	contact: { photo, id, name, phone, birthday, address, isFavorite },
	withLink,
}: ContactCardProps) => {
	const dispatch = useAppDispatch();

	const handleToggleFavorite = () => {
		dispatch(toggleContactToFavorite(id, !isFavorite));
	};

	return (
		<Card key={id}>
			<Card.Img variant='top' src={photo} />
			<Card.Body>
				<Card.Title>{withLink ? <Link to={`/contact/${id}`}>{name}</Link> : name}</Card.Title>
				<Card.Body>
					<ListGroup>
						<ListGroup.Item>
							<Link to={`tel:${phone}`} target='_blank'>
								{phone}
							</Link>
						</ListGroup.Item>
						<ListGroup.Item>{birthday}</ListGroup.Item>
						<ListGroup.Item>{address}</ListGroup.Item>
						<ListGroup.Item>
							<Button variant={isFavorite ? 'danger' : 'primary'} onClick={handleToggleFavorite}>
								{isFavorite ? 'Удалить из Избранных' : 'Дрбавить в Избранные'}
							</Button>
						</ListGroup.Item>
					</ListGroup>
				</Card.Body>
			</Card.Body>
		</Card>
	);
};
