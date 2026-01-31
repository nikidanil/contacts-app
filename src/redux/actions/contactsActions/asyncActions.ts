import { BASE_URL } from 'src/constants/api';
import { setErrorActionCreator, setLoadingActionCreator } from '../appActions';
import {
	setContactsActionCreator,
	setContactsOnGroupActionCreator,
	setCurrentContactActionCreator,
	setCurrentGroupActionCreator,
	setFavoriteContactsActionCreator,
	setGroupsActionCreator,
	addContactInFavoriteActionCreator,
	removeContactInFavoriteActionCreator,
} from './actions';
import { ThunkAction } from 'redux-thunk';
import { RootState } from 'src/redux/store';
import { ProjectActions } from '../types';
import { Contact, FavoriteContact, Group } from 'src/redux/reducers/types';

export const fetchContacts = (): ThunkAction<void, RootState, void, ProjectActions> => async (dispatch) => {
	dispatch(setLoadingActionCreator(true));
	try {
		const response = await fetch(`${BASE_URL}/contacts`);
		const contacts = await response.json();
		dispatch(setContactsActionCreator(contacts));
	} catch (error) {
		if (error instanceof Error) {
			dispatch(setErrorActionCreator(error.message));
		}
	} finally {
		dispatch(setLoadingActionCreator(false));
	}
};

export const fetchContactById =
	(contactId: Contact['id']): ThunkAction<void, RootState, void, ProjectActions> =>
	async (dispatch) => {
		dispatch(setLoadingActionCreator(true));
		try {
			const response = await fetch(`${BASE_URL}/contacts/${contactId}`);
			const contact = await response.json();
			dispatch(setCurrentContactActionCreator(contact));
		} catch (error) {
			if (error instanceof Error) {
				dispatch(setErrorActionCreator(error.message));
			}
		} finally {
			dispatch(setLoadingActionCreator(false));
		}
	};

export const fetchGroups = (): ThunkAction<void, RootState, void, ProjectActions> => async (dispatch) => {
	dispatch(setLoadingActionCreator(true));
	try {
		const response = await fetch(`${BASE_URL}/groups`);
		const groups = await response.json();
		dispatch(setGroupsActionCreator(groups));
	} catch (error) {
		if (error instanceof Error) {
			dispatch(setErrorActionCreator(error.message));
		}
	} finally {
		dispatch(setLoadingActionCreator(false));
	}
};

export const fetchGroupById =
	(groupId: Group['id']): ThunkAction<void, RootState, void, ProjectActions> =>
	async (dispatch) => {
		dispatch(setLoadingActionCreator(true));
		try {
			const response = await fetch(`${BASE_URL}/groups/${groupId}`);
			const group = await response.json();
			dispatch(setCurrentGroupActionCreator(group));
			dispatch(setContactsOnGroupActionCreator(groupId));
		} catch (error) {
			if (error instanceof Error) {
				dispatch(setErrorActionCreator(error.message));
			}
		} finally {
			dispatch(setLoadingActionCreator(false));
		}
	};

export const fetchFavorite = (): ThunkAction<void, RootState, void, ProjectActions> => async (dispatch) => {
	dispatch(setLoadingActionCreator(true));
	try {
		const response = await fetch(`${BASE_URL}/favorite`);
		const favoriteContacts = await response.json();
		dispatch(setFavoriteContactsActionCreator(favoriteContacts));
	} catch (error) {
		if (error instanceof Error) {
			dispatch(setErrorActionCreator(error.message));
		}
	} finally {
		dispatch(setLoadingActionCreator(false));
	}
};

export const addContactToFavorite =
	(contact: Contact): ThunkAction<void, RootState, void, ProjectActions> =>
	async (dispatch) => {
		try {
			const response = await fetch(`${BASE_URL}/favorite`, {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify(contact),
			});
			const newFavoriteContact = await response.json();

			dispatch(addContactInFavoriteActionCreator(newFavoriteContact));
		} catch (error) {
			if (error instanceof Error) {
				dispatch(setErrorActionCreator(error.message));
			}
		}
	};

export const removeContactFromFavorite =
	(favoriteContactId: FavoriteContact['id']): ThunkAction<void, RootState, void, ProjectActions> =>
	async (dispatch) => {
		try {
			await fetch(`${BASE_URL}/favorite/${favoriteContactId}`, {
				method: 'DELETE',
			});

			dispatch(removeContactInFavoriteActionCreator(favoriteContactId));
		} catch (error) {
			if (error instanceof Error) {
				dispatch(setErrorActionCreator(error.message));
			}
		}
	};
