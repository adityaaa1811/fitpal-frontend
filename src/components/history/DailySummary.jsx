import { format } from 'date-fns';

export default function DailySummary({ date }) {
    // Mock data - in a real app, this would come from props or context based on the date
    const summary = {
        workoutTime: '45m',
        calories: 1050,
        protein: '80g',
        carbs: '75g',
        fat: '33g',
        workouts: [
            { name: 'Dumbbell Press', details: '20kg x 10 reps' },
            { name: 'Barbell Row', details: '40kg x 12 reps' },
            { name: 'Leg Press', details: '100kg x 15 reps' }
        ],
        meals: [
            { name: 'Chicken Salad', calories: 450 },
            { name: 'Protein Shake', calories: 250 },
            { name: 'Oatmeal', calories: 350 }
        ],
        habits: [
            { name: 'Read for 15 minutes', completed: true },
            { name: 'Go for a walk', completed: true }
        ]
    };

    return (
        <div className="bg-surface rounded-2xl p-6 border border-white/5 shadow-xl space-y-6">
            <div>
                <h2 className="text-xl font-bold text-text-main">{format(date, 'EEEE')}</h2>
                <p className="text-text-main/60">{format(date, 'MMMM d, yyyy')}</p>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-2 gap-4">
                <div className="bg-background p-4 rounded-xl border border-white/5 text-center">
                    <div className="text-primary mb-1">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mx-auto"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
                    </div>
                    <div className="text-2xl font-bold text-text-main">{summary.workoutTime}</div>
                    <div className="text-xs text-text-main/60">Workout Time</div>
                </div>
                <div className="bg-background p-4 rounded-xl border border-white/5 text-center">
                    <div className="text-primary mb-1">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mx-auto"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-2.072-2.143-3-3-.928.857-1.928.857-3 3-.5 1-1 1.62-1 3a2.5 2.5 0 0 0 2.5 2.5z" /><path d="M15.5 14.5A2.5 2.5 0 0 0 18 12c0-1.38-.5-2-1-3-1.072-2.143-2.072-2.143-3-3-.928.857-1.928.857-3 3-.5 1-1 1.62-1 3a2.5 2.5 0 0 0 2.5 2.5z" /><path d="M12 16.5a2.5 2.5 0 0 0 5 0c0-1.38-.5-2-1-3-1.072-2.143-2.072-2.143-3-3-.928.857-1.928.857-3 3-.5 1-1 1.62-1 3a2.5 2.5 0 0 0 2.5 2.5z" /></svg>
                    </div>
                    <div className="text-2xl font-bold text-text-main">{summary.calories}</div>
                    <div className="text-xs text-text-main/60">Calories</div>
                </div>
            </div>

            {/* Macros */}
            <div className="grid grid-cols-3 gap-2 bg-background p-4 rounded-xl border border-white/5">
                <div className="text-center">
                    <div className="text-lg font-bold text-text-main">{summary.protein}</div>
                    <div className="text-xs text-text-main/60">Protein</div>
                </div>
                <div className="text-center border-l border-white/10">
                    <div className="text-lg font-bold text-text-main">{summary.carbs}</div>
                    <div className="text-xs text-text-main/60">Carbs</div>
                </div>
                <div className="text-center border-l border-white/10">
                    <div className="text-lg font-bold text-text-main">{summary.fat}</div>
                    <div className="text-xs text-text-main/60">Fat</div>
                </div>
            </div>

            {/* Workout Details */}
            <div>
                <h3 className="text-sm font-semibold text-text-main/60 uppercase tracking-wider mb-3">Workout Details</h3>
                <div className="bg-background rounded-xl p-4 border border-white/5 space-y-3">
                    {summary.workouts.map((workout, i) => (
                        <div key={i} className="flex justify-between items-center">
                            <span className="text-text-main font-medium">{workout.name}</span>
                            <span className="text-text-main/60 text-sm">{workout.details}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Nutrition Details */}
            <div>
                <h3 className="text-sm font-semibold text-text-main/60 uppercase tracking-wider mb-3">Nutrition Details</h3>
                <div className="bg-background rounded-xl p-4 border border-white/5 space-y-3">
                    {summary.meals.map((meal, i) => (
                        <div key={i} className="flex justify-between items-center">
                            <span className="text-text-main font-medium">{meal.name}</span>
                            <span className="text-text-main/60 text-sm">{meal.calories} kcal</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Habits */}
            <div>
                <h3 className="text-sm font-semibold text-text-main/60 uppercase tracking-wider mb-3">Habits Completed</h3>
                <div className="bg-background rounded-xl p-4 border border-white/5 space-y-2">
                    {summary.habits.map((habit, i) => (
                        <div key={i} className="flex items-center gap-2">
                            <div className="text-primary">
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                            </div>
                            <span className="text-text-main text-sm">{habit.name}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
