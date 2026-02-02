import { configureStore } from '@reduxjs/toolkit';
import contactsReducer from './contacts';
import { contactsMiddleware, contactsReducerPath } from './contacts';
import { groupReducerPath, groupsMiddleware } from './groups';
import groupsReducer from './groups';

export const store = configureStore({
	reducer: {
		[contactsReducerPath]: contactsReducer,
		[groupReducerPath]: groupsReducer,
	},
	middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(contactsMiddleware, groupsMiddleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
