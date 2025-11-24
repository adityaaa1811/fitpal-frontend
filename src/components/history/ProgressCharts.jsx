import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { useState } from 'react';

export default function ProgressCharts() {
    const [timeRange, setTimeRange] = useState('7d');

    const data = [
        { name: 'Mon', calories: 2100, workout: 45, weight: 75.5 },
        { name: 'Tue', calories: 2300, workout: 60, weight: 75.4 },
        { name: 'Wed', calories: 1950, workout: 30, weight: 75.2 },
        { name: 'Thu', calories: 2400, workout: 75, weight: 75.1 },
        { name: 'Fri', calories: 2200, workout: 50, weight: 75.0 },
        { name: 'Sat', calories: 2600, workout: 90, weight: 74.8 },
        { name: 'Sun', calories: 2100, workout: 0, weight: 74.9 },
    ];

    return (
        <div className="space-y-6">
            {/* Header & Controls */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-text-main">Progress Report</h2>
                    <p className="text-text-main/60">Track your fitness journey over time</p>
                </div>
                <div className="flex bg-surface p-1 rounded-lg border border-white/5">
                    {['7d', '1m', '3m', '6m', '1y'].map((range) => (
                        <button
                            key={range}
                            onClick={() => setTimeRange(range)}
                            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${timeRange === range
                                ? 'bg-primary text-white shadow-sm'
                                : 'text-text-main/60 hover:text-text-main hover:bg-white/5'
                                }`}
                        >
                            {range}
                        </button>
                    ))}
                </div>
            </div>

            {/* Charts Grid */}
            <div className="grid grid-cols-1 gap-6">
                {/* Calories Burned vs Consumed (Mocked as just consumed for now) */}
                <div className="bg-surface p-6 rounded-2xl border border-white/5 shadow-xl">
                    <h3 className="text-lg font-semibold text-text-main mb-6">Calorie Intake</h3>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={data}>
                                <defs>
                                    <linearGradient id="colorCalories" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="rgb(var(--color-primary))" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="rgb(var(--color-primary))" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                                <XAxis
                                    dataKey="name"
                                    tick={{ fill: 'rgb(var(--color-text-main))', fontSize: 12 }}
                                    tickLine={false}
                                    axisLine={false}
                                />
                                <YAxis
                                    tick={{ fill: 'rgb(var(--color-text-main))', fontSize: 12 }}
                                    tickLine={false}
                                    axisLine={false}
                                />
                                <Tooltip
                                    contentStyle={{ backgroundColor: 'rgb(var(--color-bg-surface))', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '12px' }}
                                    itemStyle={{ color: 'rgb(var(--color-text-main))' }}
                                />
                                <Area type="monotone" dataKey="calories" stroke="rgb(var(--color-primary))" strokeWidth={3} fillOpacity={1} fill="url(#colorCalories)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Workout Duration */}
                <div className="bg-surface p-6 rounded-2xl border border-white/5 shadow-xl">
                    <h3 className="text-lg font-semibold text-text-main mb-6">Workout Duration (min)</h3>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={data}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                                <XAxis
                                    dataKey="name"
                                    tick={{ fill: 'rgb(var(--color-text-main))', fontSize: 12 }}
                                    tickLine={false}
                                    axisLine={false}
                                />
                                <YAxis
                                    tick={{ fill: 'rgb(var(--color-text-main))', fontSize: 12 }}
                                    tickLine={false}
                                    axisLine={false}
                                />
                                <Tooltip
                                    contentStyle={{ backgroundColor: 'rgb(var(--color-bg-surface))', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '12px' }}
                                    itemStyle={{ color: 'rgb(var(--color-text-main))' }}
                                    cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                                />
                                <Bar dataKey="workout" fill="rgb(var(--color-primary))" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
}
