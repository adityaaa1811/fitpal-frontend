import { useState, useRef, useEffect } from 'react';
import { useGroq } from '../context/GroqContext.jsx';

const ACTIVITIES = [
	'Gym', 'Running', 'Yoga', 'Pilates', 'CrossFit', 'Calisthenics',
	'Swimming', 'Cycling', 'Boxing', 'MMA', 'Basketball', 'Soccer',
	'Tennis', 'Hiking', 'Rock Climbing', 'Dance', 'Zumba', 'Barre',
	'Powerlifting', 'Bodybuilding', 'Rowing', 'Jump Rope'
];

const GOALS = [
	'Gain Weight & Muscle', 'Lose Weight & Fat', 'Improve Endurance',
	'Increase Strength', 'Enhance Flexibility', 'General Fitness',
	'Athletic Performance', 'Stress Relief'
];

const EXPERIENCE_LEVELS = ['Beginner', 'Intermediate', 'Advanced'];

const FOCUS_AREAS = ['Legs', 'Chest', 'Back', 'Shoulders', 'Arms', 'Core', 'Full Body', 'Glutes'];

const EQUIPMENT = [
	'Dumbbells', 'Barbell', 'Kettlebells', 'Resistance Bands',
	'Bodyweight Only', 'Full Gym', 'Pull-up Bar', 'Bench',
	'Medicine Ball', 'TRX'
];

export default function PlanGenerator({ onGenerate }) {
	const { generatePlan, loading } = useGroq();

	// Form State
	const [activityType, setActivityType] = useState('Gym');
	const [primaryGoal, setPrimaryGoal] = useState('Gain Weight & Muscle');
	const [experienceLevel, setExperienceLevel] = useState('Intermediate');
	const [workoutsPerWeek, setWorkoutsPerWeek] = useState(4);
	const [focusAreas, setFocusAreas] = useState(['Legs', 'Chest', 'Back', 'Shoulders']);
	const [availableEquipment, setAvailableEquipment] = useState(['Dumbbells', 'Barbell']);
	const [medicalConcerns, setMedicalConcerns] = useState('');
	const [searchQuery, setSearchQuery] = useState('');
	const [isActivityDropdownOpen, setIsActivityDropdownOpen] = useState(false);

	const dropdownRef = useRef(null);

	// Close dropdown when clicking outside
	useEffect(() => {
		function handleClickOutside(event) {
			if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
				setIsActivityDropdownOpen(false);
			}
		}
		document.addEventListener("mousedown", handleClickOutside);
		return () => document.removeEventListener("mousedown", handleClickOutside);
	}, [dropdownRef]);

	const filteredActivities = ACTIVITIES.filter(activity =>
		activity.toLowerCase().includes(searchQuery.toLowerCase())
	);

	function toggleSelection(list, setList, item) {
		setList(list.includes(item) ? list.filter(i => i !== item) : [...list, item]);
	}

	async function onSubmit(e) {
		e.preventDefault();
		const payload = {
			style: [activityType],
			goal: primaryGoal,
			experienceLevel: experienceLevel.toLowerCase(),
			schedulePerWeek: workoutsPerWeek,
			sessionLengthMinutes: 45, // Defaulting for now, could be added to UI
			restrictions: focusAreas, // Using focus areas as a proxy for style/focus in the prompt
			availableEquipment,
			medicalConcerns,
			preferredIntensity: 'moderate', // Default
		};
		await generatePlan(payload);
		if (onGenerate) {
			onGenerate(payload);
		}
	}

	return (
		<div className="max-w-md mx-auto bg-surface rounded-3xl border border-white/5 shadow-2xl overflow-hidden">
			<div className="p-6 md:p-8 space-y-8">
				{/* Header */}
				<div>
					<div className="flex items-center gap-3 mb-2">
						<div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center text-primary">
							<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" /><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" /><path d="M4 22h16" /><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" /><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" /><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" /></svg>
						</div>
						<h2 className="text-xl font-bold text-text-main">Customize Workout Plan</h2>
					</div>
					<p className="text-sm text-text-main/60">Select your preferences for a tailored plan.</p>
				</div>

				<form onSubmit={onSubmit} className="space-y-6">

					{/* Activity Type (Searchable Dropdown) */}
					<div className="relative" ref={dropdownRef}>
						<label className="block text-xs font-medium text-text-main/50 mb-1.5 uppercase tracking-wider">Activity Type</label>
						<div
							className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 flex items-center justify-between cursor-pointer hover:border-primary/50 transition-colors"
							onClick={() => setIsActivityDropdownOpen(!isActivityDropdownOpen)}
						>
							<span className="text-text-main">{activityType}</span>
							<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`text-text-main/50 transition-transform ${isActivityDropdownOpen ? 'rotate-180' : ''}`}><path d="m6 9 6 6 6-6" /></svg>
						</div>

						{isActivityDropdownOpen && (
							<div className="absolute z-10 w-full mt-2 bg-surface border border-white/10 rounded-xl shadow-xl max-h-60 overflow-hidden flex flex-col">
								<div className="p-2 border-b border-white/5">
									<input
										type="text"
										placeholder="Search activity..."
										className="w-full bg-background rounded-lg px-3 py-2 text-sm text-text-main outline-none focus:ring-1 focus:ring-primary"
										value={searchQuery}
										onChange={(e) => setSearchQuery(e.target.value)}
										autoFocus
									/>
								</div>
								<div className="overflow-y-auto p-1 scrollbar-thin scrollbar-thumb-white/10">
									{filteredActivities.map(activity => (
										<button
											key={activity}
											type="button"
											className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${activity === activityType ? 'bg-primary/20 text-primary' : 'text-text-main hover:bg-white/5'}`}
											onClick={() => {
												setActivityType(activity);
												setIsActivityDropdownOpen(false);
												setSearchQuery('');
											}}
										>
											{activity}
										</button>
									))}
									{filteredActivities.length === 0 && (
										<div className="px-3 py-2 text-sm text-text-main/40 text-center">No activities found</div>
									)}
								</div>
							</div>
						)}
					</div>

					{/* Primary Goal */}
					<div>
						<label className="block text-xs font-medium text-text-main/50 mb-1.5 uppercase tracking-wider">Primary Goal</label>
						<div className="relative">
							<select
								value={primaryGoal}
								onChange={(e) => setPrimaryGoal(e.target.value)}
								className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-text-main appearance-none outline-none focus:border-primary/50 transition-colors cursor-pointer"
							>
								{GOALS.map(g => <option key={g} value={g}>{g}</option>)}
							</select>
							<div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-text-main/50">
								<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
							</div>
						</div>
					</div>

					{/* Experience Level */}
					<div>
						<label className="block text-xs font-medium text-text-main/50 mb-1.5 uppercase tracking-wider">Experience Level</label>
						<div className="relative">
							<select
								value={experienceLevel}
								onChange={(e) => setExperienceLevel(e.target.value)}
								className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-text-main appearance-none outline-none focus:border-primary/50 transition-colors cursor-pointer"
							>
								{EXPERIENCE_LEVELS.map(l => <option key={l} value={l}>{l}</option>)}
							</select>
							<div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-text-main/50">
								<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
							</div>
						</div>
					</div>

					{/* Workouts per Week Slider */}
					<div>
						<div className="flex justify-between items-center mb-2">
							<label className="block text-xs font-medium text-text-main/50 uppercase tracking-wider">Workouts per Week</label>
							<span className="text-primary font-bold">{workoutsPerWeek}</span>
						</div>
						<input
							type="range"
							min="1"
							max="7"
							value={workoutsPerWeek}
							onChange={(e) => setWorkoutsPerWeek(parseInt(e.target.value))}
							className="w-full h-2 bg-background rounded-lg appearance-none cursor-pointer accent-primary"
						/>
						<div className="flex justify-between text-[10px] text-text-main/30 mt-1">
							<span>1</span><span>7</span>
						</div>
					</div>

					{/* Focus Areas */}
					<div>
						<label className="block text-xs font-medium text-text-main/50 mb-2 uppercase tracking-wider">Focus Areas</label>
						<div className="grid grid-cols-2 gap-2">
							{FOCUS_AREAS.map(area => (
								<button
									key={area}
									type="button"
									onClick={() => toggleSelection(focusAreas, setFocusAreas, area)}
									className={`flex items-center gap-2 px-3 py-2.5 rounded-lg border text-sm transition-all ${focusAreas.includes(area)
											? 'bg-primary/10 border-primary text-primary'
											: 'bg-background border-white/5 text-text-main/60 hover:bg-white/5'
										}`}
								>
									<div className={`w-4 h-4 rounded flex items-center justify-center border ${focusAreas.includes(area) ? 'bg-primary border-primary' : 'border-white/30'}`}>
										{focusAreas.includes(area) && <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="text-white"><polyline points="20 6 9 17 4 12" /></svg>}
									</div>
									{area}
								</button>
							))}
						</div>
					</div>

					{/* Available Equipment */}
					<div>
						<label className="block text-xs font-medium text-text-main/50 mb-2 uppercase tracking-wider">Available Equipment</label>
						<div className="grid grid-cols-2 gap-2">
							{EQUIPMENT.map(eq => (
								<button
									key={eq}
									type="button"
									onClick={() => toggleSelection(availableEquipment, setAvailableEquipment, eq)}
									className={`flex items-center gap-2 px-3 py-2.5 rounded-lg border text-sm transition-all ${availableEquipment.includes(eq)
											? 'bg-primary/10 border-primary text-primary'
											: 'bg-background border-white/5 text-text-main/60 hover:bg-white/5'
										}`}
								>
									<div className={`w-4 h-4 rounded flex items-center justify-center border ${availableEquipment.includes(eq) ? 'bg-primary border-primary' : 'border-white/30'}`}>
										{availableEquipment.includes(eq) && <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="text-white"><polyline points="20 6 9 17 4 12" /></svg>}
									</div>
									{eq}
								</button>
							))}
						</div>
					</div>

					{/* Medical Concerns */}
					<div>
						<label className="block text-xs font-medium text-text-main/50 mb-1.5 uppercase tracking-wider">Medical Concerns / Injuries</label>
						<textarea
							value={medicalConcerns}
							onChange={(e) => setMedicalConcerns(e.target.value)}
							placeholder="e.g., Lower back pain, recovering from knee surgery..."
							className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-sm text-text-main outline-none focus:border-primary/50 transition-colors min-h-[80px] resize-none placeholder:text-text-main/30"
						/>
					</div>

					{/* Submit Button */}
					<div className="pt-2">
						<div className="flex items-center justify-between mb-4">
							<div className="flex items-center gap-2 text-warning">
								<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" /><path d="M5 3v4" /><path d="M9 3v4" /><path d="M3 5h4" /><path d="M3 9h4" /></svg>
								<span className="text-xs font-medium">AI Thinking Mode</span>
							</div>
							<div className="w-8 h-4 bg-white/10 rounded-full relative">
								<div className="absolute right-0.5 top-0.5 w-3 h-3 bg-white rounded-full"></div>
							</div>
						</div>
						<button
							disabled={loading}
							className="w-full py-4 rounded-xl bg-primary hover:bg-primary/90 text-white font-bold shadow-lg shadow-primary/25 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform active:scale-[0.98]"
						>
							{loading ? (
								<span className="flex items-center justify-center gap-2">
									<svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 0 1 8-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 0 1 4 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
									Generating Plan...
								</span>
							) : 'Generate My Workout'}
						</button>
					</div>
				</form>
			</div>
		</div>
	);
}


