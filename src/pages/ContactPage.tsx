import { observer } from 'mobx-react-lite';
import { useEffect } from 'react';
import { Col, Row } from 'react-bootstrap';
import { useParams } from 'react-router-dom';
import { ContactCard } from 'src/components/ContactCard';
import { Empty } from 'src/components/Empty';
import { contactsStore } from 'src/store/contactsStore';
import { Contact } from 'src/store/types';

export const ContactPage = observer(() => {
	const { contactId } = useParams<{ contactId: Contact['id'] }>();
	const currentContact = contactsStore.currentContact;

	useEffect(() => {
		if (contactId) contactsStore.getById(contactId);
	}, [contactId]);

	if (!contactId) {
		return <div>Loading...</div>;
	}

	return (
		<Row xxl={3}>
			<Col className={'mx-auto'}>{currentContact ? <ContactCard contact={currentContact} /> : <Empty />}</Col>
		</Row>
	);
});
