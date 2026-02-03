import { observer } from 'mobx-react-lite';
import { Col, Row } from 'react-bootstrap';
import { GroupContactsCard } from 'src/components/GroupContactsCard';
import { groupsStore } from 'src/store/groupsStore';

export const GroupListPage = observer(() => {
	const groups = groupsStore.groups;

	return (
		<Row xxl={4}>
			{groups.map((group) => (
				<Col key={group.id}>
					<GroupContactsCard groupContacts={group} withLink />
				</Col>
			))}
		</Row>
	);
});
