import { useState, useEffect } from 'react';

export default function StepsTracker() {
	const [today, setToday] = useState(new Date().toDateString());
	const [steps, setSteps] = useState(() => {
		const saved = localStorage.getItem(`fitpal_steps_${today}`);
		return saved ? parseInt(saved, 10) : 0;
	});
	const [goal, setGoal] = useState(() => {
		const saved = localStorage.getItem('fitpal_steps_goal');
		return saved ? parseInt(saved, 10) : 10000;
	});
	const [input, setInput] = useState('');

	useEffect(() => {
		const current = new Date().toDateString();
		if (current !== today) {
			setToday(current);
			setSteps(0);
		}
	}, [today]);

	useEffect(() => {
		localStorage.setItem(`fitpal_steps_${today}`, steps.toString());
	}, [steps, today]);

	useEffect(() => {
		localStorage.setItem('fitpal_steps_goal', goal.toString());
	}, [goal]);

	const percentage = Math.min((steps / goal) * 100, 100);
	const distance = (steps * 0.0008).toFixed(2); // Approx km (assuming avg step length)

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

	function addSteps() {
		const val = parseInt(input, 10);
		if (!isNaN(val) && val > 0) {
			setSteps(prev => {
				const newSteps = prev + val;
				logActivity('steps', { steps: val, total: newSteps });
				return newSteps;
			});
			setInput('');
		}
	}

	// Future: Connect to pedometer API
	function connectPedometer() {
		alert('Pedometer integration coming soon! For now, manually add your steps.');
	}

	return (
		<div className="glass p-6">
			<h3 className="text-xl font-semibold mb-4">Steps Tracker</h3>
			<div className="text-center mb-4">
				<div className="text-4xl font-bold text-accent mb-1">{steps.toLocaleString()}</div>
				<p className="text-white/70 text-sm">steps today</p>
				<p className="text-white/50 text-xs mt-1">~{distance} km</p>
			</div>
			<div className="w-full bg-white/10 rounded-full h-3 mb-4 overflow-hidden">
				<div
					className="h-full bg-gradient-to-r from-purple-400 to-purple-600 transition-all duration-300"
					style={{ width: `${percentage}%` }}
				/>
			</div>
			<div className="space-y-2">
				<div className="flex gap-2">
					<input
						type="number"
						value={input}
						onChange={e => setInput(e.target.value)}
						onKeyDown={e => e.key === 'Enter' && addSteps()}
						placeholder="Add steps"
						className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-accent"
					/>
					<button
						onClick={addSteps}
						className="px-4 py-2 rounded-lg bg-accent text-slate-900 font-semibold hover:opacity-90"
					>
						Add
					</button>
				</div>
				<div className="flex gap-2">
					<input
						type="number"
						value={goal}
						onChange={e => setGoal(parseInt(e.target.value, 10) || 10000)}
						className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-accent"
					/>
					<span className="px-4 py-2 text-sm text-white/70 flex items-center">Goal</span>
				</div>
				<button
					onClick={connectPedometer}
					className="w-full px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-sm"
				>
					🔗 Connect Pedometer (Coming Soon)
				</button>
			</div>
		</div>
	);
}

