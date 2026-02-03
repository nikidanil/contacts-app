import { Contact } from './contacts';

export interface Group {
	id: string;
	name: string;
	description: string;
	photo: string;
	contactIds: Contact['id'][];
}
