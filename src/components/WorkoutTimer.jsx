import { useState, useEffect, useRef } from 'react';

export default function WorkoutTimer() {
	const [isRunning, setIsRunning] = useState(false);
	const [time, setTime] = useState(0);
	const intervalRef = useRef(null);

	useEffect(() => {
		if (isRunning) {
			intervalRef.current = setInterval(() => {
				setTime(prev => prev + 1);
			}, 1000);
		} else {
			clearInterval(intervalRef.current);
		}
		return () => clearInterval(intervalRef.current);
	}, [isRunning]);

	function formatTime(seconds) {
		const hrs = Math.floor(seconds / 3600);
		const mins = Math.floor((seconds % 3600) / 60);
		const secs = seconds % 60;
		if (hrs > 0) {
			return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
		}
		return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
	}

	function handleStart() {
		setIsRunning(true);
	}

	function handleStop() {
		setIsRunning(false);
		// Log workout to today's activities
		const today = new Date().toISOString().split('T')[0];
		const activities = JSON.parse(localStorage.getItem('fitpal_activities') || '{}');
		if (!activities[today]) activities[today] = [];
		activities[today].push({
			type: 'workout',
			duration: time,
			durationFormatted: formatTime(time),
			timestamp: Date.now()
		});
		localStorage.setItem('fitpal_activities', JSON.stringify(activities));
		setTime(0);
	}

	function handleReset() {
		setIsRunning(false);
		setTime(0);
	}

	return (
		<div className="glass p-6">
			<h3 className="text-xl font-semibold mb-4">Workout Timer</h3>
			<div className="text-center mb-4">
				<div className="text-5xl font-bold text-accent mb-2 font-mono">
					{formatTime(time)}
				</div>
			</div>
			<div className="flex gap-2 justify-center">
				{!isRunning ? (
					<button
						onClick={handleStart}
						className="px-6 py-3 rounded-lg bg-gradient-to-r from-green-500 to-green-600 text-white font-semibold hover:opacity-90"
					>
						Start
					</button>
				) : (
					<button
						onClick={handleStop}
						className="px-6 py-3 rounded-lg bg-gradient-to-r from-red-500 to-red-600 text-white font-semibold hover:opacity-90"
					>
						Stop & Log
					</button>
				)}
				<button
					onClick={handleReset}
					className="px-6 py-3 rounded-lg bg-white/10 hover:bg-white/20"
				>
					Reset
				</button>
			</div>
		</div>
	);
}

