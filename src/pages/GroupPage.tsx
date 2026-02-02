import { useEffect } from 'react';
import { Col, Row } from 'react-bootstrap';
import { useParams } from 'react-router-dom';
import { GroupContactsCard } from 'src/components/GroupContactsCard';
import { Empty } from 'src/components/Empty';
import { ContactCard } from 'src/components/ContactCard';
import { useAppDispatch, useAppSelector } from 'src/hooks/reduxHooks';
import { selectContactsOnGroup, selectCurrentGroup } from 'src/store/selectors/contactsSelectors';
import { selectError, selectLoading } from 'src/store/selectors/appSelectors';
import { fetchGroupById } from 'src/store/actions/contactsActions/asyncActions';

export const GroupPage = () => {
	const { groupId } = useParams<{ groupId: string }>();
	const dispatch = useAppDispatch();
	const currentGroup = useAppSelector(selectCurrentGroup);
	const contactsOnCurrentGroup = useAppSelector(selectContactsOnGroup);
	const loading = useAppSelector(selectLoading);
	const error = useAppSelector(selectError);

	useEffect(() => {
		if (groupId) {
			dispatch(fetchGroupById(groupId));
		}
	}, [dispatch, groupId]);

	if (loading) {
		return <div>Loading...</div>;
	}

	if (error) {
		return <div>Error</div>;
	}

	return (
		<Row className='g-4'>
			{currentGroup ? (
				<>
					<Col xxl={12}>
						<Row xxl={3}>
							<Col className='mx-auto'>
								<GroupContactsCard groupContacts={currentGroup} />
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
