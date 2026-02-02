import { Col, Row } from 'react-bootstrap';
import { useParams } from 'react-router-dom';
import { GroupContactsCard } from 'src/components/GroupContactsCard';
import { Empty } from 'src/components/Empty';
import { ContactCard } from 'src/components/ContactCard';
import { useGetGroupByIdQuery } from 'src/redux/groups';
import { useGetContactsQuery } from 'src/redux/contacts';

export const GroupPage = () => {
	const { groupId } = useParams<{ groupId: string }>();
	const {
		data: group,
		isLoading,
		isError,
	} = useGetGroupByIdQuery(groupId || '', {
		skip: !groupId,
	});
	const { data: contacts = [] } = useGetContactsQuery(undefined, { skip: !group });

	const contactsOnCurrentGroup = group ? contacts.filter((c) => group.contactIds.includes(c.id)) : [];

	if (isLoading) {
		return <div>Loading...</div>;
	}

	if (isError) {
		return <div>Error</div>;
	}

	return (
		<Row className='g-4'>
			{group ? (
				<>
					<Col xxl={12}>
						<Row xxl={3}>
							<Col className='mx-auto'>
								<GroupContactsCard groupContacts={group} />
							</Col>
						</Row>
					</Col>
					<Col>
						<Row xxl={4} className='g-4'>
							{contactsOnCurrentGroup.map((contact) => (
								<Col key={contact.id}>
									<ContactCard contact={contact} withLink />
								</Col>
							))}
						</Row>
					</Col>
				</>
			) : (
				<Empty />
			)}
		</Row>
	);
};
