import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar() {
	const { isAuthenticated, user, logout } = useAuth();
	return (
		<header className="sticky top-0 z-50 bg-slate-900/70 backdrop-blur border-b border-white/10">
			<div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
				<Link to="/" className="flex items-center gap-2">
					<div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand to-accent" />
					<span className="font-bold text-xl tracking-tight">FitPal</span>
				</Link>
				<nav className="flex items-center gap-4 text-sm">
					<NavLink to="/" className={({isActive}) => isActive ? 'text-accent' : 'text-white/80 hover:text-white'}>
						Home
					</NavLink>
					<NavLink to="/generate" className={({isActive}) => isActive ? 'text-accent' : 'text-white/80 hover:text-white'}>
						Generate
					</NavLink>
					<NavLink to="/plan" className={({isActive}) => isActive ? 'text-accent' : 'text-white/80 hover:text-white'}>
						View Plan
					</NavLink>
					<NavLink to="/dashboard" className={({isActive}) => isActive ? 'text-accent' : 'text-white/80 hover:text-white'}>
						Dashboard
					</NavLink>
					<NavLink to="/chatbot" className={({isActive}) => isActive ? 'text-accent' : 'text-white/80 hover:text-white'}>
						AI Chat
					</NavLink>
					{isAuthenticated ? (
						<>
							<NavLink to="/profile" className={({isActive}) => isActive ? 'text-accent' : 'text-white/80 hover:text-white'}>
								{user?.name || 'Profile'}
							</NavLink>
							<button onClick={logout} className="px-3 py-1 rounded-md bg-white/10 hover:bg-white/20">
								Logout
							</button>
						</>
					) : (
						<>
							<NavLink to="/login" className={({isActive}) => isActive ? 'text-accent' : 'text-white/80 hover:text-white'}>
								Login
							</NavLink>
							<NavLink to="/register" className="px-3 py-1 rounded-md bg-gradient-to-r from-brand to-accent text-slate-900 font-semibold">
								Join
							</NavLink>
						</>
					)}
				</nav>
			</div>
		</header>
	);
}


