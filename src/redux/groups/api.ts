import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { BASE_URL } from 'src/constants/api';
import { Contact } from 'src/redux/contacts/api';

export interface Group {
	id: string;
	name: string;
	description: string;
	photo: string;
	contactIds: Contact['id'][];
}

export const groupsApiSlice = createApi({
	reducerPath: 'groupsApi',
	baseQuery: fetchBaseQuery({ baseUrl: BASE_URL }),
	tagTypes: ['Group'],
	endpoints: (builder) => ({
		getGroups: builder.query<Group[], void>({
			query: () => '/groups',
			providesTags: (result) =>
				result ? [...result.map(({ id }) => ({ type: 'Group' as const, id })), 'Group'] : ['Group'],
		}),
		getGroupById: builder.query<Group, string>({
			query: (id) => `/groups/${id}`,
			providesTags: (result, error, id) => [{ type: 'Group', id }],
		}),
	}),
});

