import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';

export default function LoginForm() {
	const { login, loading } = useAuth();
	const navigate = useNavigate();
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');

	async function onSubmit(e) {
		e.preventDefault();
		await login({ email, password });
		navigate('/');
	}

	return (
		<form onSubmit={onSubmit} className="glass p-6 space-y-4" id="auth">
			<h3 className="text-xl font-semibold">Login</h3>
			<input className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
			<input className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
			<button disabled={loading} className="w-full px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20">
				{loading ? 'Please wait...' : 'Login'}
			</button>
			<p className="text-center text-sm text-white/70">
				Don't have an account?{' '}
				<Link to="/register" className="text-accent hover:underline">Create one</Link>
			</p>
		</form>
	);
}


