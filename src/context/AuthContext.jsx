import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { loginUser, registerUser, getProfile, updateProfile } from '../api/authApi.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
	const [token, setToken] = useState(localStorage.getItem('fitpal_token') || '');
	const [user, setUser] = useState(null);
	const [loading, setLoading] = useState(false);

	useEffect(() => {
		if (token) {
			getProfile(token).then(setUser).catch(() => {
				setToken('');
				localStorage.removeItem('fitpal_token');
			});
		}
	}, [token]);

	async function login(payload) {
		setLoading(true);
		try {
			const data = await loginUser(payload);
			setToken(data.token);
			localStorage.setItem('fitpal_token', data.token);
			setUser(data.user);
		} finally {
			setLoading(false);
		}
	}

	async function register(payload) {
		setLoading(true);
		try {
			const data = await registerUser(payload);
			setToken(data.token);
			localStorage.setItem('fitpal_token', data.token);
			setUser(data.user);
		} finally {
			setLoading(false);
		}
	}

	async function updateUserProfile(profileData) {
		setLoading(true);
		try {
			const updatedUser = await updateProfile(token, profileData);
			setUser(updatedUser);
			return updatedUser;
		} finally {
			setLoading(false);
		}
	}

	function logout() {
		setToken('');
		setUser(null);
		localStorage.removeItem('fitpal_token');
	}

	const value = useMemo(() => ({
		isAuthenticated: Boolean(token),
		token,
		user,
		login,
		register,
		logout,
		updateUserProfile,
		loading,
	}), [token, user, loading]);

	return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
	return useContext(AuthContext);
}


