import { useState } from 'react';
import Calendar from '../components/history/Calendar';
import DailySummary from '../components/history/DailySummary';
import ProgressCharts from '../components/history/ProgressCharts';


export default function History() {
    const [selectedDate, setSelectedDate] = useState(new Date());

    return (
        <div className="min-h-screen bg-background text-text-main">
            <main className="max-w-7xl mx-auto px-4 py-8 space-y-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column: Calendar & Summary */}
                    <div className="lg:col-span-1 space-y-8">
                        <Calendar selectedDate={selectedDate} onDateSelect={setSelectedDate} />
                        <DailySummary date={selectedDate} />
                    </div>

                    {/* Right Column: Progress Charts & Details */}
                    <div className="lg:col-span-2 space-y-8">
                        <ProgressCharts />
                    </div>
                </div>
            </main>
        </div>
    );
}
