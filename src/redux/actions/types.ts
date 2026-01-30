import { AppActions } from './appActions';
import { ContactsActions } from './contactsActions';
import { FilterActions } from './filterActions';

export type ProjectActions = AppActions | ContactsActions | FilterActions;
