import { useState, useEffect } from 'react';

export default function ActivityCalendar() {
	const [currentDate, setCurrentDate] = useState(new Date());
	const [selectedDate, setSelectedDate] = useState(null);
	const [activities, setActivities] = useState(() => {
		return JSON.parse(localStorage.getItem('fitpal_activities') || '{}');
	});
	const [selectedActivities, setSelectedActivities] = useState([]);

	useEffect(() => {
		localStorage.setItem('fitpal_activities', JSON.stringify(activities));
	}, [activities]);

	useEffect(() => {
		if (selectedDate) {
			const dateStr = selectedDate.toISOString().split('T')[0];
			setSelectedActivities(activities[dateStr] || []);
		}
	}, [selectedDate, activities]);

	const year = currentDate.getFullYear();
	const month = currentDate.getMonth();

	const firstDay = new Date(year, month, 1).getDay();
	const daysInMonth = new Date(year, month + 1, 0).getDate();

	const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
	const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

	function getDateString(day) {
		return new Date(year, month, day).toISOString().split('T')[0];
	}

	function hasActivities(day) {
		const dateStr = getDateString(day);
		return activities[dateStr] && activities[dateStr].length > 0;
	}

	function handleDateClick(day) {
		const date = new Date(year, month, day);
		setSelectedDate(date);
	}

	function deleteActivity(dateStr, index) {
		const newActivities = { ...activities };
		if (newActivities[dateStr]) {
			newActivities[dateStr].splice(index, 1);
			if (newActivities[dateStr].length === 0) {
				delete newActivities[dateStr];
			}
			setActivities(newActivities);
		}
	}

	function navigateMonth(direction) {
		setCurrentDate(new Date(year, month + direction, 1));
		setSelectedDate(null);
	}

	const days = [];
	for (let i = 0; i < firstDay; i++) {
		days.push(null);
	}
	for (let day = 1; day <= daysInMonth; day++) {
		days.push(day);
	}

	return (
		<div className="glass p-6">
			<div className="flex items-center justify-between mb-4">
				<button onClick={() => navigateMonth(-1)} className="px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20">
					←
				</button>
				<h3 className="text-xl font-semibold">{monthNames[month]} {year}</h3>
				<button onClick={() => navigateMonth(1)} className="px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20">
					→
				</button>
			</div>

			<div className="grid grid-cols-7 gap-1 mb-4">
				{dayNames.map(day => (
					<div key={day} className="text-center text-sm text-white/70 font-semibold py-2">
						{day}
					</div>
				))}
				{days.map((day, idx) => {
					if (day === null) {
						return <div key={`empty-${idx}`} className="aspect-square" />;
					}
					const dateStr = getDateString(day);
					const isToday = dateStr === new Date().toISOString().split('T')[0];
					const hasActivity = hasActivities(day);
					return (
						<button
							key={day}
							onClick={() => handleDateClick(day)}
							className={`aspect-square rounded-lg border-2 transition ${
								isToday
									? 'border-accent bg-accent/20'
									: hasActivity
									? 'border-green-400 bg-green-400/20'
									: 'border-white/10 hover:border-white/30'
							} ${selectedDate?.getDate() === day ? 'ring-2 ring-accent' : ''}`}
						>
							<div className="text-sm font-semibold">{day}</div>
							{hasActivity && (
								<div className="text-xs text-green-300 mt-1">
									{activities[dateStr].length} {activities[dateStr].length === 1 ? 'activity' : 'activities'}
								</div>
							)}
						</button>
					);
				})}
			</div>

			{selectedDate && (
				<div className="mt-4 pt-4 border-t border-white/10">
					<h4 className="font-semibold mb-3">
						Activities for {selectedDate.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
					</h4>
					{selectedActivities.length === 0 ? (
						<p className="text-white/50 text-sm">No activities logged for this date.</p>
					) : (
						<div className="space-y-2">
							{selectedActivities.map((activity, idx) => (
								<div key={idx} className="bg-white/5 rounded-lg p-3 flex items-center justify-between">
									<div className="flex-1">
										<div className="font-semibold capitalize">{activity.type}</div>
										{activity.durationFormatted && (
											<div className="text-sm text-white/70">Duration: {activity.durationFormatted}</div>
										)}
										{activity.steps && (
											<div className="text-sm text-white/70">Steps: {activity.steps.toLocaleString()} (Total: {activity.total?.toLocaleString() || 'N/A'})</div>
										)}
										{activity.calories && (
											<div className="text-sm text-white/70">Calories: {activity.calories} (Total: {activity.total || 'N/A'})</div>
										)}
										{activity.glasses && (
											<div className="text-sm text-white/70">Water: {activity.glasses} glasses</div>
										)}
										<div className="text-xs text-white/50 mt-1">
											{new Date(activity.timestamp).toLocaleTimeString()}
										</div>
									</div>
									<button
										onClick={() => deleteActivity(selectedDate.toISOString().split('T')[0], idx)}
										className="text-red-400 hover:text-red-300 text-sm px-2"
									>
										Delete
									</button>
								</div>
							))}
						</div>
					)}
				</div>
			)}
		</div>
	);
}

