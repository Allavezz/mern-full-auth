import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import SignUpPage from './pages/SignUpPage';
import LoginPage from './pages/LoginPage';
import EmailVerificationPage from './pages/EmailVerificationPage';
import { Toaster } from 'react-hot-toast';
import RedirectAuthenticatedUser from './components/RedirectAuthenticatedUser';
import ProtectedRoute from './components/ProtectedRoute';
import HomePage from './pages/HomePage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';

const router = createBrowserRouter([
	{
		path: '/',
		element: <MainLayout />,
		children: [
			{
				index: true,
				element: (
					<ProtectedRoute>
						<HomePage />
					</ProtectedRoute>
				),
			},
			{
				path: 'signup',
				element: (
					<RedirectAuthenticatedUser>
						<SignUpPage />
					</RedirectAuthenticatedUser>
				),
			},
			{
				path: 'login',
				element: (
					<RedirectAuthenticatedUser>
						<LoginPage />
					</RedirectAuthenticatedUser>
				),
			},
			{ path: '/verify-email', element: <EmailVerificationPage /> },
			{
				path: '/forgot-password',
				element: (
					<RedirectAuthenticatedUser>
						<ForgotPasswordPage />
					</RedirectAuthenticatedUser>
				),
			},
		],
	},
]);

export default function App() {
	return (
		<>
			<RouterProvider router={router} />
			<Toaster />
		</>
	);
}
