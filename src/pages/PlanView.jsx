import PlanDisplay from '../components/PlanDisplay.jsx';
import { useGroq } from '../context/GroqContext.jsx';
import { Link } from 'react-router-dom';

export default function PlanView() {
	const { plan } = useGroq();
	return (
		<main className="max-w-6xl mx-auto px-4 py-10 space-y-6">
			<div className="flex items-center justify-between">
				<h2 className="text-2xl font-bold">Your AI Plan</h2>
				<div className="flex gap-3">
					<Link to="/generate" className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20">Regenerate</Link>
					<Link to="/dashboard" className="px-4 py-2 rounded-lg bg-gradient-to-r from-brand to-accent text-slate-900 font-semibold">Dashboard</Link>
				</div>
			</div>
			<PlanDisplay plan={plan} />
		</main>
	);
}


