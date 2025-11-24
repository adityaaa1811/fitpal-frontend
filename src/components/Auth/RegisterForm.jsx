import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';

export default function RegisterForm() {
	const { register: registerUser, loading } = useAuth();
	const navigate = useNavigate();
	const [name, setName] = useState('');
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');

	async function onSubmit(e) {
		e.preventDefault();
		await registerUser({ name, email, password });
		navigate('/');
	}

	return (
		<form onSubmit={onSubmit} className="glass p-6 space-y-4">
			<h3 className="text-xl font-semibold">Create account</h3>
			<input className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2" placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
			<input className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
			<input className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
			<button disabled={loading} className="w-full px-4 py-2 rounded-lg bg-gradient-to-r from-brand to-accent text-slate-900 font-semibold">
				{loading ? 'Please wait...' : 'Create account'}
			</button>
			<p className="text-center text-sm text-white/70">
				Already have an account?{' '}
				<Link to="/login" className="text-accent hover:underline">Login</Link>
			</p>
		</form>
	);
}


