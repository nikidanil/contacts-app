import { useEffect } from 'react';
import './MainApp.scss';
import { ThemeProvider } from 'react-bootstrap';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from 'src/components/Layout';
import { ContactListPage, GroupPage, ContactPage, FavoritListPage, GroupListPage } from 'src/pages';
import { useAppDispatch } from 'src/redux/hooks';
import { fetchContacts, fetchGroups } from 'src/redux/actions/contactsActions/asyncActions';

export const MainApp = () => {
	const dispatch = useAppDispatch();

	useEffect(() => {
		dispatch(fetchContacts());
		dispatch(fetchGroups());
	}, [dispatch]);

	return (
		<ThemeProvider breakpoints={['xxxl', 'xxl', 'xl', 'lg', 'md', 'sm', 'xs', 'xxs']} minBreakpoint='xxs'>
			<BrowserRouter>
				<Routes>
					<Route path='/' element={<Layout />}>
						<Route index element={<ContactListPage />} />
						<Route path='contact'>
							<Route index element={<ContactListPage />} />
							<Route path=':contactId' element={<ContactPage />} />
						</Route>
						<Route path='groups'>
							<Route index element={<GroupListPage />} />
							<Route path=':groupId' element={<GroupPage />} />
						</Route>
						{/* <Route
							path='favorit'
							element={
								<FavoritListPage
									contactsState={contactsState}
									favoriteContactsState={favoriteContactsState}
									groupContactsState={groupContactsState}
								/>
							}
						/> */}
					</Route>
				</Routes>
			</BrowserRouter>
		</ThemeProvider>
	);
};
