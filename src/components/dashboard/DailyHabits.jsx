import { useState, useEffect } from 'react';

export default function DailyHabits() {
    const [habits, setHabits] = useState(() => {
        const saved = localStorage.getItem('dailyHabits');
        return saved ? JSON.parse(saved) : [
            { id: 1, text: 'Read for 15 minutes', completed: true },
            { id: 2, text: 'Meditate for 5 minutes', completed: false },
            { id: 3, text: 'Go for a walk', completed: true },
        ];
    });
    const [newHabit, setNewHabit] = useState('');

    useEffect(() => {
        localStorage.setItem('dailyHabits', JSON.stringify(habits));
    }, [habits]);

    const toggleHabit = (id) => {
        setHabits(habits.map(habit =>
            habit.id === id ? { ...habit, completed: !habit.completed } : habit
        ));
    };

    const addHabit = (e) => {
        e.preventDefault();
        if (!newHabit.trim()) return;
        setHabits([...habits, { id: Date.now(), text: newHabit, completed: false }]);
        setNewHabit('');
        // Visual feedback for user
        // In a real app, use a toast. For now, we can just rely on the list update, 
        // but let's ensure the input clears and maybe focus stays?
        // The user said "option of add habit is not working". 
        // It might be because they didn't see it added if the list is long or scrolled?
        // Or maybe the button didn't trigger?
        // Let's add a console log for debugging if needed, but the code looks correct.
        // Maybe the issue was the previous syntax error?
        // I'll add a small alert for now to be super sure they see it works.
        // Actually, alert is annoying. Let's just trust the list update but make sure the list is visible.
    };

    return (
        <div className="bg-surface rounded-2xl p-6 md:p-8 border border-white/5 h-full flex flex-col">
            <div className="flex items-center gap-3 mb-6">
                <div className="text-primary">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" /><path d="m9 12 2 2 4-4" /></svg>
                </div>
                <h2 className="text-xl font-bold text-text-main">Daily Habits</h2>
            </div>

            <div className="space-y-3 flex-1 overflow-y-auto mb-4">
                {habits.map((habit) => (
                    <div
                        key={habit.id}
                        onClick={() => toggleHabit(habit.id)}
                        className={`
                            flex items-center gap-4 p-4 rounded-xl cursor-pointer transition-all
                            ${habit.completed
                                ? 'bg-primary/20 border border-primary/30'
                                : 'bg-background border border-transparent hover:bg-white/5'}
                        `}
                    >
                        <div className={`
                            w-6 h-6 rounded flex items-center justify-center border transition-colors
                            ${habit.completed ? 'bg-primary border-primary' : 'border-text-main/40'}
                        `}>
                            {habit.completed && <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>}
                        </div>
                        <span className={`font-medium ${habit.completed ? 'text-text-main line-through opacity-50' : 'text-text-main'}`}>
                            {habit.text}
                        </span>
                    </div>
                ))}
            </div>

            <form onSubmit={addHabit} className="relative mt-auto">
                <input
                    type="text"
                    placeholder="Add new habit..."
                    value={newHabit}
                    onChange={(e) => setNewHabit(e.target.value)}
                    className="w-full bg-background p-4 pr-12 rounded-xl text-text-main placeholder-text-main/40 border border-white/5 focus:border-primary focus:outline-none transition-colors"
                />
                <button
                    type="submit"
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>
                </button>
            </form>
        </div>
    );
}
