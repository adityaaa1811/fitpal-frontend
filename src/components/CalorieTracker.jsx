import { useState, useEffect } from 'react';

export default function CalorieTracker() {
	const [today, setToday] = useState(new Date().toDateString());
	const [consumed, setConsumed] = useState(() => {
		const saved = localStorage.getItem(`fitpal_calories_${today}`);
		return saved ? parseInt(saved, 10) : 0;
	});
	const [goal, setGoal] = useState(() => {
		const saved = localStorage.getItem('fitpal_calorie_goal');
		return saved ? parseInt(saved, 10) : 2000;
	});
	const [input, setInput] = useState('');

	useEffect(() => {
		const current = new Date().toDateString();
		if (current !== today) {
			setToday(current);
			setConsumed(0);
		}
	}, [today]);

	useEffect(() => {
		localStorage.setItem(`fitpal_calories_${today}`, consumed.toString());
	}, [consumed, today]);

	useEffect(() => {
		localStorage.setItem('fitpal_calorie_goal', goal.toString());
	}, [goal]);

	const remaining = goal - consumed;
	const percentage = Math.min((consumed / goal) * 100, 100);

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

	function addCalories() {
		const val = parseInt(input, 10);
		if (!isNaN(val) && val > 0) {
			setConsumed(prev => {
				const newConsumed = prev + val;
				logActivity('calories', { calories: val, total: newConsumed });
				return newConsumed;
			});
			setInput('');
		}
	}

	return (
		<div className="glass p-6">
			<h3 className="text-xl font-semibold mb-4">Calorie Tracker</h3>
			<div className="text-center mb-4">
				<div className="text-3xl font-bold text-accent mb-1">{consumed} / {goal}</div>
				<p className="text-white/70 text-sm">kcal today</p>
				<p className={`text-sm mt-1 ${remaining >= 0 ? 'text-green-400' : 'text-red-400'}`}>
					{remaining >= 0 ? `${remaining} remaining` : `${Math.abs(remaining)} over`}
				</p>
			</div>
			<div className="w-full bg-white/10 rounded-full h-3 mb-4 overflow-hidden">
				<div
					className={`h-full transition-all duration-300 ${percentage >= 100 ? 'bg-gradient-to-r from-red-400 to-red-600' : 'bg-gradient-to-r from-green-400 to-green-600'}`}
					style={{ width: `${Math.min(percentage, 100)}%` }}
				/>
			</div>
			<div className="space-y-2">
				<div className="flex gap-2">
					<input
						type="number"
						value={input}
						onChange={e => setInput(e.target.value)}
						onKeyDown={e => e.key === 'Enter' && addCalories()}
						placeholder="Add calories"
						className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-accent"
					/>
					<button
						onClick={addCalories}
						className="px-4 py-2 rounded-lg bg-accent text-slate-900 font-semibold hover:opacity-90"
					>
						Add
					</button>
				</div>
				<div className="flex gap-2">
					<input
						type="number"
						value={goal}
						onChange={e => setGoal(parseInt(e.target.value, 10) || 2000)}
						className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-accent"
					/>
					<span className="px-4 py-2 text-sm text-white/70 flex items-center">Goal</span>
				</div>
			</div>
		</div>
	);
}

