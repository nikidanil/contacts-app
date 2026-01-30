import { BASE_URL } from 'src/constants/api';
import { setErrorActionCreator, setLoadingActionCreator } from '../appActions';
import { setContactsActionCreator } from './actions';
import { ThunkAction } from 'redux-thunk';
import { RootState } from 'src/redux/store';
import { ProjectActions } from '../types';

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

export const fetchGroups = (): ThunkAction<void, RootState, void, ProjectActions> => async (dispatch) => {
	dispatch(setLoadingActionCreator(true));
	try {
		const response = await fetch(`${BASE_URL}/groups`);
		const groups = await response.json();
		dispatch(setContactsActionCreator(groups));
	} catch (error) {
		if (error instanceof Error) {
			dispatch(setErrorActionCreator(error.message));
		}
	} finally {
		dispatch(setLoadingActionCreator(false));
	}
};
