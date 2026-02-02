import { ACTION } from 'src/store/actions/constantsActions';
import { ContactsActions } from 'src/store/actions/contactsActions';
import { Contact, Group } from '../types';

export type ContactsState = {
	contacts: Contact[] | [];
	currentContact: Contact | null;
	contactsOnGroup: Contact[] | [];
	groups: Group[] | [];
	currentGroup: Group | null;
};

const initialState: ContactsState = {
	contacts: [],
	currentContact: null,
	contactsOnGroup: [],
	groups: [],
	currentGroup: null,
};

export const contactsReducer = (state = initialState, action: ContactsActions): ContactsState => {
	switch (action.type) {
		case ACTION.SET_CONTACTS:
			return {
				...state,
				contacts: action.payload,
			};

		case ACTION.SET_GROUPS:
			return {
				...state,
				groups: action.payload,
			};

		case ACTION.SET_CURRENT_CONTACT:
			return {
				...state,
				currentContact: action.payload,
			};

		case ACTION.SET_CURRENT_GROUP:
			return {
				...state,
				currentGroup: action.payload,
			};

		case ACTION.SET_CONTACTS_ON_GROUP:
			return {
				...state,
				contactsOnGroup: state.contacts.filter((contact) => {
					if (state.groups.length > 0) {
						const groupId = action.payload;
						const group = state.groups.find((group) => group.id === groupId);
						if (group) {
							return group.contactIds.includes(contact.id);
						}
					}
					return false;
				}),
			};

		case ACTION.TOGGLE_CONTACT_IN_FAVORITE:
			return {
				...state,
				contacts: state.contacts.map((contact) =>
					contact.id === action.payload.id ? action.payload : contact,
				),
			};

		default:
			return state;
	}
};
