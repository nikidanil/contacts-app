import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { BASE_URL } from 'src/constants/api';

export interface Contact {
	id: string;
	address: string;
	birthday: string;
	name: string;
	phone: string;
	photo: string;
	isFavorite: boolean;
}

export const contactsApiSlice = createApi({
	reducerPath: 'contactsApi',
	baseQuery: fetchBaseQuery({ baseUrl: BASE_URL }),
	tagTypes: ['Contact'],
	endpoints: (builder) => ({
		getContacts: builder.query<Contact[], void>({
			query: () => '/contacts',
			providesTags: (result) =>
				result ? [...result.map(({ id }) => ({ type: 'Contact' as const, id })), 'Contact'] : ['Contact'],
		}),
		getContactById: builder.query<Contact, string>({
			query: (id) => `/contacts/${id}`,
			providesTags: (result, error, id) => [{ type: 'Contact', id }],
		}),
		updateContact: builder.mutation<Contact, { id: string; isFavorite: boolean }>({
			query: ({ id, isFavorite }) => ({
				url: `/contacts/${id}`,
				method: 'PATCH',
				body: { isFavorite },
			}),
			invalidatesTags: (result, error, { id }) => [{ type: 'Contact', id }, 'Contact'],
		}),
	}),
});
