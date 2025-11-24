import { Link } from 'react-router-dom';

export default function DailyRoutine() {
    return (
        <div className="bg-surface rounded-2xl p-6 md:p-8 border border-white/5">
            <div className="flex items-center gap-3 mb-4">
                <div className="text-primary">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
                </div>
                <h2 className="text-xl font-bold text-text-main">Daily Routine</h2>
            </div>

            <p className="text-text-main/60 mb-6">Get a personalized daily schedule from your AI coach to stay on track.</p>

            <Link
                to="/generate"
                className="w-full block bg-primary/10 hover:bg-primary/20 text-primary font-semibold py-4 rounded-xl text-center transition-colors border border-primary/20 flex items-center justify-center gap-2"
            >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" /></svg>
                Generate My Day Plan
            </Link>
        </div>
    );
}
