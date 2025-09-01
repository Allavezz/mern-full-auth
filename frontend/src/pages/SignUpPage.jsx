import { motion } from 'framer-motion';
import Input from '../components/Input';
import PasswordStrenghtMeter from '../components/PasswordStrenghtMeter';
import { User, Mail, Lock, Loader } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { useNavigate } from 'react-router-dom';

const SignUpPage = () => {
	const [formData, setFormData] = useState({
		name: '',
		email: '',
		password: '',
	});

	const navigate = useNavigate();

	const { signup, isLoading, error } = useAuthStore();

	const handleChange = e => {
		const { name, value } = e.target;
		setFormData(prev => ({
			...prev,
			[name]: value,
		}));
	};

	const handleSignup = async e => {
		e.preventDefault();

		try {
			await signup(formData);
			navigate('/verify-email');
		} catch (error) {
			console.log(error);
		}
	};

	return (
		<motion.div
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.5 }}
			className='max-w-md w-full bg-gray-800/50 backdrop-filter backdrop-blur-xl rounded-2xl shadow-xl overflow-hidden'
		>
			<div className='p-8'>
				<h2 className='text-3xl font-bold mb-6 text-center bg-gradient-to-r from-green-400 to-emerald-500 text-transparent bg-clip-text'>Create Account</h2>

				<form onSubmit={handleSignup}>
					<Input icon={User} type='text' placeholder='Full Name' name='name' value={formData.name} onChange={handleChange} />
					<Input icon={Mail} name='email' type='email' placeholder='Email Address' value={formData.email} onChange={handleChange} />
					<Input icon={Lock} name='password' type='password' placeholder='Password' value={formData.password} onChange={handleChange} />
					{error && <p className='text-red-500 font-semibold mt-2'>{error}</p>}
					<PasswordStrenghtMeter password={formData.password} />
					<motion.button
						className='mt-5 w-full py-3 px-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold rounded-lg shadow-lg hover:from-green-600 hover:to-emerald-700 focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-gray-900 transition duration-200'
						whileHover={{ scale: 1.02 }}
						whileTap={{ scale: 0.98 }}
						type='submit'
						disabled={isLoading}
					>
						{isLoading ? <Loader className='animate-spin mx-auto' size={24} /> : 'Sign Up'}
					</motion.button>
				</form>
			</div>
			<div className='px-8 py-4 bg-gray-900/50 flex justify-center'>
				<p className='text-sm text-gray-400'>
					Already have and account?{' '}
					<Link to={'/login'} className='text-green-400 hover:underline'>
						Login
					</Link>
				</p>
			</div>
		</motion.div>
	);
};

export default SignUpPage;
