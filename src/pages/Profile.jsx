import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext.jsx';

export default function Profile() {
	const { user, token, updateUserProfile, loading: authLoading } = useAuth();
	const [isEditing, setIsEditing] = useState(false);
	const [profile, setProfile] = useState({
		name: '',
		email: '',
		age: '',
		weight: '',
		height: '',
		goal: '',
		activityLevel: 'moderate',
		profilePicture: null
	});
	const [originalProfile, setOriginalProfile] = useState(null);
	const [saving, setSaving] = useState(false);
	const [message, setMessage] = useState({ type: '', text: '' });

	// Load profile data from user object when it changes (only when not editing)
	useEffect(() => {
		if (user && !isEditing) {
			const userProfile = {
				name: user.name || '',
				email: user.email || '',
				age: user.age ? String(user.age) : '',
				weight: user.weight ? String(user.weight) : '',
				height: user.height ? String(user.height) : '',
				goal: user.goal || '',
				activityLevel: user.activityLevel || 'moderate',
				profilePicture: user.profilePicture || null
			};
			setProfile(userProfile);
			setOriginalProfile(userProfile);
		}
	}, [user, isEditing]);

	function handleEdit() {
		if (user) {
			console.log('Entering edit mode, current profile:', profile);
			setOriginalProfile({ ...profile });
			setIsEditing(true);
			setMessage({ type: '', text: '' });
		}
	}

	function handleCancel() {
		if (originalProfile) {
			setProfile({ ...originalProfile });
		}
		setIsEditing(false);
		setMessage({ type: '', text: '' });
	}

	function handleImageChange(e) {
		if (!isEditing) return;
		
		const file = e.target.files[0];
		if (file) {
			// Check file size (max 2MB)
			if (file.size > 2 * 1024 * 1024) {
				setMessage({ type: 'error', text: 'Image size must be less than 2MB' });
				return;
			}
			const reader = new FileReader();
			reader.onloadend = () => {
				setProfile(prev => ({ ...prev, profilePicture: reader.result }));
			};
			reader.readAsDataURL(file);
		}
	}

	async function handleSave() {
		if (!token) {
			setMessage({ type: 'error', text: 'Please login to save your profile' });
			return;
		}

		setSaving(true);
		setMessage({ type: '', text: '' });

		try {
			// Prepare data for backend
			const profileData = {};
			
			// Handle name
			if (profile.name && profile.name.trim() !== '') {
				profileData.name = profile.name.trim();
			} else {
				setMessage({ type: 'error', text: 'Name is required' });
				setSaving(false);
				return;
			}

			// Handle email
			if (profile.email && profile.email.trim() !== '') {
				const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
				if (!emailRegex.test(profile.email.trim())) {
					setMessage({ type: 'error', text: 'Please enter a valid email address' });
					setSaving(false);
					return;
				}
				profileData.email = profile.email.trim().toLowerCase();
			} else {
				setMessage({ type: 'error', text: 'Email is required' });
				setSaving(false);
				return;
			}
			
			// Handle age
			if (profile.age && profile.age.trim() !== '') {
				const ageNum = parseInt(profile.age.trim(), 10);
				if (!isNaN(ageNum) && ageNum > 0) {
					profileData.age = ageNum;
				}
			} else {
				profileData.age = null; // Explicitly set to null to clear
			}

			// Handle weight
			if (profile.weight && profile.weight.trim() !== '') {
				const weightNum = parseFloat(profile.weight.trim());
				if (!isNaN(weightNum) && weightNum > 0) {
					profileData.weight = weightNum;
				}
			} else {
				profileData.weight = null; // Explicitly set to null to clear
			}

			// Handle height
			if (profile.height && profile.height.trim() !== '') {
				const heightNum = parseFloat(profile.height.trim());
				if (!isNaN(heightNum) && heightNum > 0) {
					profileData.height = heightNum;
				}
			} else {
				profileData.height = null; // Explicitly set to null to clear
			}

			// Handle goal
			if (profile.goal && profile.goal.trim() !== '') {
				profileData.goal = profile.goal.trim();
			} else {
				profileData.goal = null; // Explicitly set to null to clear
			}

			// Handle activityLevel
			if (profile.activityLevel) {
				profileData.activityLevel = profile.activityLevel;
			}

			// Handle profilePicture
			if (profile.profilePicture) {
				profileData.profilePicture = profile.profilePicture;
			} else {
				profileData.profilePicture = null; // Explicitly set to null to clear
			}

			console.log('Saving profile data:', profileData);
			await updateUserProfile(profileData);
			setMessage({ type: 'success', text: 'Profile updated successfully!' });
			setIsEditing(false);
			
			// Update original profile with saved values
			const savedProfile = {
				name: profileData.name || '',
				email: profileData.email || '',
				age: profileData.age ? String(profileData.age) : '',
				weight: profileData.weight ? String(profileData.weight) : '',
				height: profileData.height ? String(profileData.height) : '',
				goal: profileData.goal || '',
				activityLevel: profileData.activityLevel || 'moderate',
				profilePicture: profileData.profilePicture || null
			};
			setOriginalProfile(savedProfile);
			
			// Clear success message after 3 seconds
			setTimeout(() => setMessage({ type: '', text: '' }), 3000);
		} catch (error) {
			console.error('Error saving profile:', error);
			setMessage({ type: 'error', text: error.message || 'Failed to update profile' });
		} finally {
			setSaving(false);
		}
	}

	if (authLoading) {
		return (
			<main className="max-w-4xl mx-auto px-4 py-10">
				<div className="glass p-8 text-center">
					<p className="text-white/70">Loading profile...</p>
				</div>
			</main>
		);
	}

	return (
		<main className="max-w-4xl mx-auto px-4 py-10">
			<div className="glass p-8 space-y-6">
				<div className="flex items-center justify-between mb-6">
					<h2 className="text-3xl font-bold">Your Profile</h2>
					<div className="flex gap-3">
						{!isEditing ? (
							<button
								onClick={handleEdit}
								disabled={!token}
								className="px-6 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white font-semibold disabled:opacity-50 transition"
							>
								Edit Profile
							</button>
						) : (
							<>
								<button
									onClick={handleCancel}
									disabled={saving}
									className="px-6 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white font-semibold disabled:opacity-50 transition"
								>
									Cancel
								</button>
								<button
									onClick={handleSave}
									disabled={saving || !token}
									className="px-6 py-2 rounded-lg bg-gradient-to-r from-brand to-accent text-slate-900 font-semibold disabled:opacity-50 hover:opacity-90 transition"
								>
									{saving ? 'Saving...' : 'Save Changes'}
								</button>
							</>
						)}
					</div>
				</div>

				{isEditing && (
					<div className="p-3 rounded-lg bg-blue-500/20 border border-blue-500/50 text-blue-300 text-sm">
						✏️ Edit mode enabled - Make your changes and click "Save Changes"
					</div>
				)}

				{message.text && (
					<div className={`p-4 rounded-lg ${
						message.type === 'success' 
							? 'bg-green-500/20 border border-green-500/50 text-green-300' 
							: 'bg-red-500/20 border border-red-500/50 text-red-300'
					}`}>
						{message.text}
					</div>
				)}
				
				{user ? (
					<div className="space-y-6">
						{/* Profile Picture */}
						<div className="flex flex-col items-center">
							<div className="relative">
								{profile.profilePicture ? (
									<img
										src={profile.profilePicture}
										alt="Profile"
										className="w-32 h-32 rounded-full object-cover border-4 border-accent"
									/>
								) : (
									<div className="w-32 h-32 rounded-full bg-gradient-to-br from-brand to-accent flex items-center justify-center text-4xl font-bold text-slate-900">
										{user.name?.charAt(0).toUpperCase() || 'U'}
									</div>
								)}
								{isEditing && (
									<label className="absolute bottom-0 right-0 bg-accent text-slate-900 rounded-full p-2 cursor-pointer hover:opacity-90 transition">
										<input
											type="file"
											accept="image/*"
											onChange={handleImageChange}
											className="hidden"
										/>
										<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
											<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
											<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
										</svg>
									</label>
								)}
							</div>
							{isEditing && (
								<p className="text-sm text-white/50 mt-2">Click camera icon to upload</p>
							)}
						</div>

						{/* Basic Info */}
						<div className="grid md:grid-cols-2 gap-4">
							<div>
								<label className="block text-sm text-white/70 mb-2">Name</label>
								{isEditing ? (
									<input
										type="text"
										value={profile.name || ''}
										onChange={e => {
											const newName = e.target.value;
											console.log('Name changed to:', newName);
											setProfile(prev => ({ ...prev, name: newName }));
											setMessage({ type: '', text: '' });
										}}
										placeholder="Enter your name"
										className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white outline-none focus:ring-2 focus:ring-accent focus:border-accent"
									/>
								) : (
									<div className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white">
										{profile.name || user.name || 'Not set'}
									</div>
								)}
							</div>
							<div>
								<label className="block text-sm text-white/70 mb-2">Email</label>
								{isEditing ? (
									<input
										type="email"
										value={profile.email || ''}
										onChange={e => {
											const newEmail = e.target.value;
											console.log('Email changed to:', newEmail);
											setProfile(prev => ({ ...prev, email: newEmail }));
											setMessage({ type: '', text: '' });
										}}
										placeholder="Enter your email"
										className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white outline-none focus:ring-2 focus:ring-accent focus:border-accent"
									/>
								) : (
									<div className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white">
										{profile.email || user.email || 'Not set'}
									</div>
								)}
							</div>
						</div>

						{/* Physical Stats */}
						<div className="grid md:grid-cols-3 gap-4">
							<div>
								<label className="block text-sm text-white/70 mb-2">Age</label>
								{isEditing ? (
									<input
										type="number"
										min="1"
										max="150"
										value={profile.age || ''}
										onChange={e => {
											const newAge = e.target.value;
											console.log('Age changed to:', newAge);
											setProfile(prev => ({ ...prev, age: newAge }));
											setMessage({ type: '', text: '' });
										}}
										placeholder="Enter age"
										className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white outline-none focus:ring-2 focus:ring-accent focus:border-accent"
									/>
								) : (
									<div className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white">
										{profile.age || 'Not set'}
									</div>
								)}
							</div>
							<div>
								<label className="block text-sm text-white/70 mb-2">Weight (kg)</label>
								{isEditing ? (
									<input
										type="number"
										min="1"
										step="0.1"
										value={profile.weight || ''}
										onChange={e => {
											const newWeight = e.target.value;
											console.log('Weight changed to:', newWeight);
											setProfile(prev => ({ ...prev, weight: newWeight }));
											setMessage({ type: '', text: '' });
										}}
										placeholder="Enter weight"
										className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white outline-none focus:ring-2 focus:ring-accent focus:border-accent"
									/>
								) : (
									<div className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white">
										{profile.weight || 'Not set'}
									</div>
								)}
							</div>
							<div>
								<label className="block text-sm text-white/70 mb-2">Height (cm)</label>
								{isEditing ? (
									<input
										type="number"
										min="1"
										value={profile.height || ''}
										onChange={e => {
											const newHeight = e.target.value;
											console.log('Height changed to:', newHeight);
											setProfile(prev => ({ ...prev, height: newHeight }));
											setMessage({ type: '', text: '' });
										}}
										placeholder="Enter height"
										className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white outline-none focus:ring-2 focus:ring-accent focus:border-accent"
									/>
								) : (
									<div className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white">
										{profile.height || 'Not set'}
									</div>
								)}
							</div>
						</div>

						{/* Fitness Goals */}
						<div>
							<label className="block text-sm text-white/70 mb-2">Fitness Goal</label>
							{isEditing ? (
								<textarea
									value={profile.goal || ''}
									onChange={e => {
										const newGoal = e.target.value;
										console.log('Goal changed to:', newGoal);
										setProfile(prev => ({ ...prev, goal: newGoal }));
										setMessage({ type: '', text: '' });
									}}
									placeholder="e.g., Build muscle, lose weight, improve endurance..."
									rows={3}
									className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white outline-none focus:ring-2 focus:ring-accent focus:border-accent resize-none"
								/>
							) : (
								<div className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white min-h-[80px]">
									{profile.goal || 'Not set'}
								</div>
							)}
						</div>

						{/* Activity Level */}
						<div>
							<label className="block text-sm text-white/70 mb-2">Activity Level</label>
							{isEditing ? (
								<select
									value={profile.activityLevel || 'moderate'}
									onChange={e => {
										const newLevel = e.target.value;
										console.log('Activity level changed to:', newLevel);
										setProfile(prev => ({ ...prev, activityLevel: newLevel }));
										setMessage({ type: '', text: '' });
									}}
									className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white outline-none focus:ring-2 focus:ring-accent focus:border-accent"
								>
									<option value="sedentary">Sedentary</option>
									<option value="light">Light (1-3 days/week)</option>
									<option value="moderate">Moderate (3-5 days/week)</option>
									<option value="active">Active (6-7 days/week)</option>
									<option value="very-active">Very Active (2x per day)</option>
								</select>
							) : (
								<div className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white capitalize">
									{profile.activityLevel ? profile.activityLevel.replace('-', ' ') : 'Not set'}
								</div>
							)}
						</div>

						{/* BMI Calculation */}
						{profile.weight && profile.height && (
							<div className="bg-white/5 border border-white/10 rounded-lg p-4">
								<h3 className="font-semibold mb-2">Body Mass Index (BMI)</h3>
								{(() => {
									const heightInM = parseFloat(profile.height) / 100;
									const weight = parseFloat(profile.weight);
									if (isNaN(heightInM) || isNaN(weight) || heightInM <= 0 || weight <= 0) {
										return <p className="text-white/50 text-sm">Enter valid weight and height</p>;
									}
									const bmi = (weight / (heightInM * heightInM)).toFixed(1);
									let category = '';
									let color = '';
									if (bmi < 18.5) {
										category = 'Underweight';
										color = 'text-blue-400';
									} else if (bmi < 25) {
										category = 'Normal';
										color = 'text-green-400';
									} else if (bmi < 30) {
										category = 'Overweight';
										color = 'text-yellow-400';
									} else {
										category = 'Obese';
										color = 'text-red-400';
									}
									return (
										<div>
											<p className={`text-2xl font-bold ${color}`}>{bmi}</p>
											<p className="text-white/70 text-sm">{category}</p>
										</div>
									);
								})()}
							</div>
						)}
					</div>
				) : (
					<div className="text-center py-8">
						<p className="text-white/70 mb-4">Please login to view and edit your profile</p>
					</div>
				)}
			</div>
		</main>
	);
}
