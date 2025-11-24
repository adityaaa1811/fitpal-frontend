import { useState } from 'react';



export default function WelcomeSection({ calories, setCalories }) {
    const [steps, setSteps] = useState(5510);
    const [hydration, setHydration] = useState(4);
    const [isEditingSteps, setIsEditingSteps] = useState(false);
    const [isEditingCalories, setIsEditingCalories] = useState(false);

    const handleStepsChange = (e) => {
        const val = parseInt(e.target.value) || 0;
        setSteps(val);
    };

    const handleCaloriesChange = (e) => {
        const val = parseInt(e.target.value) || 0;
        setCalories(val);
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* Greeting & Goal */}
            <div className="bg-surface rounded-2xl p-6 md:p-8 border border-white/5 relative overflow-hidden">
                <div className="relative z-10">
                    <h1 className="text-3xl md:text-4xl font-bold text-text-main mb-2">
                        Good Morning, <span className="text-primary">Aditya</span>
                    </h1>
                    <p className="text-text-main/60 mb-6">You're on a 3-day streak! Keep it up.</p>

                    <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" /><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" /><path d="M4 22h16" /><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" /><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" /><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" /></svg>
                        Goal: Build Muscle
                    </div>
                </div>
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
                {/* Steps */}
                <div className="bg-surface p-5 rounded-2xl border border-white/5 flex flex-col justify-between group hover:border-primary/30 transition-colors">
                    <div className="flex justify-between items-start mb-2">
                        <div className="p-2 bg-primary/10 rounded-lg text-primary">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 11 3.8 11 8" /><path d="M20 8v6" /><path d="M13 7v11" /><path d="M7 21c.46 0 .93-.06 1.4-.19l.38-.11a2 2 0 0 1 2.08.9 2 2 0 0 0 1.88 1.1 2.01 2.01 0 0 0 1.74-1.1l.39-.89a2 2 0 0 1 2.08-.9c.47.13.94.19 1.4.19 1.66 0 3-1.34 3-3V6" /><path d="M14.35 21.65a2 2 0 0 0 2.3.2" /></svg>
                        </div>
                        <span className="text-xs font-medium text-text-main/40 uppercase tracking-wider">Steps</span>
                    </div>
                    <div>
                        {isEditingSteps ? (
                            <input
                                type="number"
                                value={steps}
                                onChange={(e) => setSteps(e.target.value)}
                                onBlur={() => setIsEditingSteps(false)}
                                autoFocus
                                className="text-2xl font-bold text-text-main bg-transparent border-b border-primary outline-none w-full"
                            />
                        ) : (
                            <div className="text-2xl font-bold text-text-main cursor-pointer hover:text-primary transition-colors" onClick={() => setIsEditingSteps(true)}>
                                {steps}
                            </div>
                        )}
                        <div className="text-xs text-text-main/40 mt-1">Goal: 10,000</div>
                    </div>
                </div>

                {/* Hydration */}
                <div className="bg-surface p-5 rounded-2xl border border-white/5 flex flex-col justify-between group hover:border-blue-400/30 transition-colors">
                    <div className="flex justify-between items-start mb-2">
                        <div className="p-2 bg-blue-400/10 rounded-lg text-blue-400">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 21h10" /><path d="M12 21a9 9 0 0 0 9-9H3a9 9 0 0 0 9 9Z" /><path d="M11.38 12a2.4 2.4 0 0 1-.4-4.77 2.4 2.4 0 0 1 3.2-2.77 2.4 2.4 0 0 1 3.47-.63 2.4 2.4 0 0 1 3.37 3.37 2.4 2.4 0 0 1-1.1 3.7 2.51 2.51 0 0 1 .03 1.1" /><path d="M13 12v3" /><path d="M6 12v-2a6 6 0 0 1 12 0v2" /></svg>
                        </div>
                        <span className="text-xs font-medium text-text-main/40 uppercase tracking-wider">Water</span>
                    </div>
                    <div>
                        <div className="flex items-center gap-2">
                            <button onClick={() => setHydration(Math.max(0, hydration - 1))} className="text-text-main/40 hover:text-text-main">-</button>
                            <div className="text-2xl font-bold text-text-main">{hydration}<span className="text-sm text-text-main/40 font-normal">/8</span></div>
                            <button onClick={() => setHydration(hydration + 1)} className="text-text-main/40 hover:text-text-main">+</button>
                        </div>
                        <div className="w-full bg-white/5 h-1.5 rounded-full mt-2 overflow-hidden">
                            <div className="bg-blue-400 h-full rounded-full transition-all duration-500" style={{ width: `${(hydration / 8) * 100}%` }}></div>
                        </div>
                    </div>
                </div>

                {/* Calories */}
                <div className="col-span-2 bg-surface p-5 rounded-2xl border border-white/5 flex items-center justify-between group hover:border-accent/30 transition-colors">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-accent/10 rounded-xl text-accent">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-2.072-2.143-3-3-.928.857-1.928.857-3 3-.5 1-1 1.62-1 3a2.5 2.5 0 0 0 2.5 2.5z" /><path d="M15.5 14.5A2.5 2.5 0 0 0 18 12c0-1.38-.5-2-1-3-1.072-2.143-2.072-2.143-3-3-.928.857-1.928.857-3 3-.5 1-1 1.62-1 3a2.5 2.5 0 0 0 2.5 2.5z" /><path d="M12 16.5a2.5 2.5 0 0 0 5 0c0-1.38-.5-2-1-3-1.072-2.143-2.072-2.143-3-3-.928.857-1.928.857-3 3-.5 1-1 1.62-1 3a2.5 2.5 0 0 0 2.5 2.5z" /></svg>
                        </div>
                        <div>
                            <div className="text-xs font-medium text-text-main/40 uppercase tracking-wider mb-1">Calories</div>
                            <div className="flex items-baseline gap-1">
                                {isEditingCalories ? (
                                    <input
                                        type="number"
                                        value={calories}
                                        onChange={(e) => setCalories(e.target.value)}
                                        onBlur={() => setIsEditingCalories(false)}
                                        autoFocus
                                        className="text-2xl font-bold text-text-main bg-transparent border-b border-accent outline-none w-24"
                                    />
                                ) : (
                                    <div className="text-2xl font-bold text-text-main cursor-pointer hover:text-accent transition-colors" onClick={() => setIsEditingCalories(true)}>
                                        {calories}
                                    </div>
                                )}
                                <span className="text-sm text-text-main/40">/ 2,500 kcal</span>
                            </div>
                        </div>
                    </div>
                    <div className="w-24 h-24 relative flex items-center justify-center">
                        <svg className="w-full h-full transform -rotate-90">
                            <circle cx="48" cy="48" r="36" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-white/5" />
                            <circle cx="48" cy="48" r="36" stroke="currentColor" strokeWidth="8" fill="transparent" strokeDasharray={226} strokeDashoffset={226 - (calories / 2500) * 226} className="text-accent transition-all duration-1000 ease-out" strokeLinecap="round" />
                        </svg>
                    </div>
                </div>
            </div>
        </div>
    );
}
