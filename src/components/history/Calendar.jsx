import { useState } from 'react';
import { format, startOfMonth, endOfMonth, startOfWeek, endOfWeek, eachDayOfInterval, addMonths, subMonths, isSameMonth, isSameDay, isToday } from 'date-fns';

export default function Calendar({ selectedDate, onDateSelect }) {
    const [currentMonth, setCurrentMonth] = useState(new Date());

    const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
    const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));

    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(monthStart);
    const startDate = startOfWeek(monthStart);
    const endDate = endOfWeek(monthEnd);

    const dateFormat = "d";
    const rows = [];
    let days = [];
    let day = startDate;
    let formattedDate = "";

    const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    const calendarDays = eachDayOfInterval({
        start: startDate,
        end: endDate
    });

    return (
        <div className="bg-surface rounded-2xl p-6 border border-white/5 shadow-xl">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-text-main">
                    {format(currentMonth, "MMMM yyyy")}
                </h2>
                <div className="flex gap-2">
                    <button onClick={prevMonth} className="p-2 hover:bg-white/5 rounded-lg text-text-main/60 hover:text-text-main transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg>
                    </button>
                    <button onClick={nextMonth} className="p-2 hover:bg-white/5 rounded-lg text-text-main/60 hover:text-text-main transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg>
                    </button>
                </div>
            </div>

            {/* Days of Week */}
            <div className="grid grid-cols-7 mb-4">
                {weekDays.map((day) => (
                    <div key={day} className="text-center text-sm font-medium text-text-main/40 py-2">
                        {day}
                    </div>
                ))}
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-1">
                {calendarDays.map((day, i) => {
                    const isSelected = isSameDay(day, selectedDate);
                    const isCurrentMonth = isSameMonth(day, monthStart);
                    const isTodayDate = isToday(day);

                    return (
                        <div
                            key={day.toString()}
                            onClick={() => onDateSelect(day)}
                            className={`
                                aspect-square flex items-center justify-center rounded-xl cursor-pointer text-sm font-medium transition-all relative
                                ${!isCurrentMonth ? 'text-text-main/20' : 'text-text-main'}
                                ${isSelected ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'hover:bg-white/5'}
                                ${isTodayDate && !isSelected ? 'border border-primary/50 text-primary' : ''}
                            `}
                        >
                            {format(day, dateFormat)}
                            {/* Dot indicator for data (mock) */}
                            {isCurrentMonth && Math.random() > 0.5 && (
                                <div className={`absolute bottom-2 w-1 h-1 rounded-full ${isSelected ? 'bg-white' : 'bg-primary'}`}></div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
