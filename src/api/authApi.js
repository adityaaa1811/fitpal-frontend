const BASE_URL = (import.meta.env && import.meta.env.VITE_API_URL) || 'http://localhost:5002/api';

export async function registerUser(payload) {
	const res = await fetch(`${BASE_URL}/user/register`, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(payload),
	});
	const data = await res.json();
	if (!res.ok || !data?.success) throw new Error(data?.message || 'Register failed');
	return data.data;
}

export async function loginUser(payload) {
	const res = await fetch(`${BASE_URL}/user/login`, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(payload),
	});
	const data = await res.json();
	if (!res.ok || !data?.success) throw new Error(data?.message || 'Login failed');
	return data.data;
}

export async function getProfile(token) {
	const res = await fetch(`${BASE_URL}/user/profile`, {
		headers: { Authorization: `Bearer ${token}` },
	});
	const data = await res.json();
	if (!res.ok || !data?.success) throw new Error(data?.message || 'Profile failed');
	return data.data;
}

export async function updateProfile(token, profileData) {
	const res = await fetch(`${BASE_URL}/user/profile`, {
		method: 'PUT',
		headers: { 
			'Content-Type': 'application/json',
			Authorization: `Bearer ${token}` 
		},
		body: JSON.stringify(profileData),
	});
	const data = await res.json();
	if (!res.ok || !data?.success) throw new Error(data?.message || 'Profile update failed');
	return data.data;
}


