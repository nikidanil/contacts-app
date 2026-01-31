export interface Contact {
	id: string;
	address: string;
	birthday: string;
	name: string;
	phone: string;
	photo: string;
	isFavorite: boolean;
}

export interface Group {
	id: string;
	name: string;
	description: string;
	photo: string;
	contactIds: Contact['id'][];
}
