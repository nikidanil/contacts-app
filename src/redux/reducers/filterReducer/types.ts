import { Group } from '../types';

export type FilterState = {
	searchQuery: string;
	filterContactsByGroup: Group['id'] | null;
};
