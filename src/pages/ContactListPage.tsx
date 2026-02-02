import { Col, Row } from 'react-bootstrap';
import { ContactCard } from 'src/components/ContactCard';
import { FilterForm, FilterFormValues } from 'src/components/FilterForm';
import { useAppDispatch, useAppSelector } from 'src/hooks/reduxHooks';
import { selectContacts, selectGroups } from 'src/store/selectors/contactsSelectors';
import { setFilterContactsByGroupActionCreator, setSearchQueryActionCreator } from 'src/store/actions/filterActions';
import { setContactsOnGroupActionCreator } from 'src/store/actions/contactsActions';

export const ContactListPage = () => {
	const contacts = useAppSelector(selectContacts);
	const groups = useAppSelector(selectGroups);
	const dispatch = useAppDispatch();

	const onSubmit = (fv: Partial<FilterFormValues>) => {
		if (fv.name) {
			dispatch(setSearchQueryActionCreator(fv.name));
		}

		if (fv.groupId) {
			dispatch(setContactsOnGroupActionCreator(fv.groupId));
			dispatch(setFilterContactsByGroupActionCreator(fv.groupId));
		}
	};

	return (
		<Row xxl={1}>
			<Col className='mb-3'>
				<FilterForm groupContactsList={groups} initialValues={{}} onSubmit={onSubmit} />
			</Col>
			<Col>
				<Row xxl={4} className='g-4'>
					{contacts.map((contact) => (
						<Col key={contact.id}>
							<ContactCard contact={contact} withLink />
						</Col>
					))}
				</Row>
			</Col>
		</Row>
	);
};
