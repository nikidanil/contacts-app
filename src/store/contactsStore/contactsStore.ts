import { makeAutoObservable, runInAction } from 'mobx';
import { api } from '../api';
import { Contact } from '../types';

export const contactsStore = makeAutoObservable({
	contacts: [] as Contact[],
	currentContact: null as Contact | null,

	get: async function () {
		try {
			const result = await api.getContacts();
			runInAction(() => {
				contactsStore.contacts = result;
			});
		} catch (error) {
			console.error('Failed to load contacts', error);
		}
	},

	getById: async function (contactId: Contact['id']) {
		try {
			const result = await api.getContactById(contactId);
			runInAction(() => {
				contactsStore.currentContact = result;
			});
		} catch (error) {
			runInAction(() => {
				contactsStore.currentContact = null;
			});
			console.error('Failed to load contact', error);
		}
	},

	update: async function (contactId: Contact['id'], isFavorite: boolean) {
		try {
			const result = await api.updateContact(contactId, isFavorite);
			runInAction(() => {
				contactsStore.contacts = contactsStore.contacts.map((contact) =>
					contact.id === contactId ? result : contact,
				);

				if (contactsStore.currentContact?.id === contactId) {
					contactsStore.currentContact = result;
				}
			});
		} catch (error) {
			console.error('Failed to update contact', error);
		}
	},
});
