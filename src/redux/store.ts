import { combineReducers, createStore } from 'redux';
import { filterReducer } from './reducers/filterReducer';
import { contactsReducer } from './reducers/contactsReducer';
import { appReducer } from './reducers/appReducer';

export const store = createStore(
	combineReducers({
		app: appReducer,
		contacts: contactsReducer,
		filter: filterReducer,
	}),
);

export type RootState = ReturnType<typeof store.getState>;
