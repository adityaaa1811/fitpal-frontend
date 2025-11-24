import { useState, useEffect } from 'react';

export default function WaterTracker() {
	const [today, setToday] = useState(new Date().toDateString());
	const [intake, setIntake] = useState(() => {
		const saved = localStorage.getItem(`fitpal_water_${today}`);
		return saved ? parseInt(saved, 10) : 0;
	});

	useEffect(() => {
		const current = new Date().toDateString();
		if (current !== today) {
			setToday(current);
			setIntake(0);
		}
	}, [today]);

	useEffect(() => {
		localStorage.setItem(`fitpal_water_${today}`, intake.toString());
	}, [intake, today]);

	const goal = 8; // 8 glasses (64 oz)
	const percentage = Math.min((intake / goal) * 100, 100);

	function logActivity(type, data) {
		const today = new Date().toISOString().split('T')[0];
		const activities = JSON.parse(localStorage.getItem('fitpal_activities') || '{}');
		if (!activities[today]) activities[today] = [];
		activities[today].push({
			type,
			...data,
			timestamp: Date.now()
		});
		localStorage.setItem('fitpal_activities', JSON.stringify(activities));
	}

	function addGlass() {
		setIntake(prev => {
			const newIntake = prev + 1;
			logActivity('water', { glasses: newIntake });
			return newIntake;
		});
	}

	function reset() {
		setIntake(0);
	}

	return (
		<div className="glass p-6">
			<h3 className="text-xl font-semibold mb-4">Water Intake</h3>
			<div className="text-center mb-4">
				<div className="text-4xl font-bold text-accent mb-2">{intake} / {goal}</div>
				<p className="text-white/70 text-sm">glasses today</p>
			</div>
			<div className="w-full bg-white/10 rounded-full h-3 mb-4 overflow-hidden">
				<div
					className="h-full bg-gradient-to-r from-blue-400 to-blue-600 transition-all duration-300"
					style={{ width: `${percentage}%` }}
				/>
			</div>
			<div className="flex gap-2">
				<button
					onClick={addGlass}
					className="flex-1 px-4 py-2 rounded-lg bg-blue-500/20 hover:bg-blue-500/30 border border-blue-400/30 text-blue-200 font-semibold"
				>
					+1 Glass
				</button>
				<button
					onClick={reset}
					className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-sm"
				>
					Reset
				</button>
			</div>
		</div>
	);
}

