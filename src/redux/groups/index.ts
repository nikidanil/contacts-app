import { groupsApiSlice } from './api';

const reducer = groupsApiSlice.reducer;

export default reducer;

export const { useGetGroupsQuery, useGetGroupByIdQuery } = groupsApiSlice;

export const groupsMiddleware = groupsApiSlice.middleware;

export const groupReducerPath = groupsApiSlice.reducerPath;
