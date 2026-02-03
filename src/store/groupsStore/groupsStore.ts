import { makeAutoObservable, runInAction } from 'mobx';
import { api } from '../api';
import { Group } from '../types';

export const groupsStore = makeAutoObservable({
	groups: [] as Group[],
	currentGroup: null as Group | null,

	get: async function () {
		try {
			const result = await api.getGroups();
			runInAction(() => {
				groupsStore.groups = result;
			});
		} catch (error) {
			console.error('Failed to load groups', error);
		}
	},

	getById: async function (groupId: Group['id']) {
		try {
			const result = await api.getGroupById(groupId);
			runInAction(() => {
				groupsStore.currentGroup = result;
			});
		} catch (error) {
			runInAction(() => {
				groupsStore.currentGroup = null;
			});
			console.error('Failed to load group', error);
		}
	},
});
