import { Col, Row } from 'react-bootstrap';
import { useParams } from 'react-router-dom';
import { ContactCard } from 'src/components/ContactCard';
import { Empty } from 'src/components/Empty';
import { useGetContactByIdQuery } from 'src/redux/contacts';
import { Contact } from 'src/redux/contacts/api';

export const ContactPage = () => {
	const { contactId } = useParams<{ contactId: Contact['id'] }>();
	const {
		data: currentContact,
		isLoading,
		isError,
	} = useGetContactByIdQuery(contactId || '', {
		skip: !contactId,
	});

	if (isLoading) {
		return <div>Loading...</div>;
	}

	if (isError) {
		return <div>Error</div>;
	}

	return (
		<Row xxl={3}>
			<Col className={'mx-auto'}>{currentContact ? <ContactCard contact={currentContact} /> : <Empty />}</Col>
		</Row>
	);
};
