import { Col, Row } from 'react-bootstrap';
import { GroupContactsCard } from 'src/components/GroupContactsCard';
import { useAppSelector } from 'src/hooks/reduxHooks';
import { selectGroups } from 'src/store/selectors/contactsSelectors';

export const GroupListPage = () => {
	const groups = useAppSelector(selectGroups);

	return (
		<Row xxl={4}>
			{groups.map((group) => (
				<Col key={group.id}>
					<GroupContactsCard groupContacts={group} withLink />
				</Col>
			))}
		</Row>
	);
};
