import { Col, Row } from 'react-bootstrap';
import { GroupContactsCard } from 'src/components/GroupContactsCard';
import { useGetGroupsQuery } from 'src/redux/groups';

export const GroupListPage = () => {
	const { data: groups = [] } = useGetGroupsQuery();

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
