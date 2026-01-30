import { applyMiddleware, combineReducers, createStore } from 'redux';
import { filterReducer } from './reducers/filterReducer';
import { contactsReducer } from './reducers/contactsReducer';
import { appReducer } from './reducers/appReducer';
import { thunk } from 'redux-thunk';

const rootReducer = combineReducers({
	app: appReducer,
	contacts: contactsReducer,
	filter: filterReducer,
});

export const store = createStore(rootReducer, undefined, applyMiddleware(thunk));

export type RootState = ReturnType<typeof rootReducer>;
