import { useEffect } from 'react';
import { Col, Row } from 'react-bootstrap';
import { useParams } from 'react-router-dom';
import { ContactCard } from 'src/components/ContactCard';
import { Empty } from 'src/components/Empty';
import { useAppDispatch, useAppSelector } from 'src/hooks/reduxHooks';
import { fetchContactById } from 'src/store/actions/contactsActions/asyncActions';
import { Contact } from 'src/store/reducers/types';
import { selectCurrentContact } from 'src/store/selectors/contactsSelectors';
import { selectError, selectLoading } from 'src/store/selectors/appSelectors';

export const ContactPage = () => {
	const { contactId } = useParams<{ contactId: Contact['id'] }>();
	const dispatch = useAppDispatch();
	const currentContact = useAppSelector(selectCurrentContact);
	const loading = useAppSelector(selectLoading);
	const error = useAppSelector(selectError);

	useEffect(() => {
		if (contactId) {
			dispatch(fetchContactById(contactId));
		}
	}, [contactId, dispatch]);

	if (loading) {
		return <div>Loading...</div>;
	}

	if (error) {
		return <div>Error</div>;
	}

	return (
		<Row xxl={3}>
			<Col className={'mx-auto'}>{currentContact ? <ContactCard contact={currentContact} /> : <Empty />}</Col>
		</Row>
	);
};
