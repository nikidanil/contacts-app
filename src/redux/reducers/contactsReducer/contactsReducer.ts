import { ACTION } from 'src/redux/actions/constantsActions';
import { ContactsState } from './types';
import { ContactsActions } from 'src/redux/actions/contactsActions';

const initialState: ContactsState = {
	contacts: [],
	currentContact: null,
	contactsOnGroup: [],
	favoriteContacts: [],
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

		case ACTION.SET_FAVORITE_CONTACTS:
			return {
				...state,
				favoriteContacts: action.payload,
			};

		case ACTION.ADD_CONTACT_IN_FAVORITE:
			return {
				...state,
				favoriteContacts: [...state.favoriteContacts, action.payload],
			};
		case ACTION.REMOVE_CONTACT_IN_FAVORITE:
			return {
				...state,
				favoriteContacts: state.favoriteContacts.filter(
					(favoriteContact) => favoriteContact.id !== action.payload,
				),
			};

		default:
			return state;
	}
};
