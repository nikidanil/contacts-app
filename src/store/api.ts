import { BASE_URL } from 'src/constants/api';
import { Contact, Group } from './types';

class Api {
	async getContacts(): Promise<Contact[]> {
		const response = await this.fetch(`${BASE_URL}/contacts`);

		return response;
	}

	async getGroups(): Promise<Group[]> {
		const response = await this.fetch(`${BASE_URL}/groups`);

		return response;
	}

	async getContactById(contactId: Contact['id']): Promise<Contact> {
		const response = await this.fetch(`${BASE_URL}/contacts/${contactId}`);

		return response;
	}

	async getGroupById(groupId: Group['id']): Promise<Group> {
		const response = await this.fetch(`${BASE_URL}/groups/${groupId}`);

		return response;
	}

	async updateContact(contactId: Contact['id'], isFavorite: boolean): Promise<Contact> {
		const response = await this.fetch(`${BASE_URL}/contacts/${contactId}`, {
			method: 'PATCH',
			body: JSON.stringify({ isFavorite }),
		});

		return response;
	}

	async fetch(url: string, config?: RequestInit) {
		const response = await fetch(url, {
			...config,
			headers: {
				...config?.headers,
				'content-type': 'application/json',
			},
		});

		const result = await response.json();

		return result;
	}
}

export const api = new Api();
