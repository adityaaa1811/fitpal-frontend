import HeroSection from '../components/HeroSection.jsx';
import { Link } from 'react-router-dom';

export default function Home() {
	return (
		<main>
			<HeroSection />
			<section id="how" className="max-w-6xl mx-auto px-4 pb-8">
				<div className="grid md:grid-cols-3 gap-6">
					<div className="glass p-6">
						<h3 className="font-semibold">1. Tell us your goals</h3>
						<p className="text-white/80 text-sm mt-2">Choose style, schedule, restrictions, and equipment.</p>
					</div>
					<div className="glass p-6">
						<h3 className="font-semibold">2. Groq generates fast</h3>
						<p className="text-white/80 text-sm mt-2">High-quality plans using Groq models in seconds.</p>
					</div>
					<div className="glass p-6">
						<h3 className="font-semibold">3. Train with clarity</h3>
						<p className="text-white/80 text-sm mt-2">Clear weekly splits, daily sessions, tips and motivation.</p>
					</div>
				</div>
			</section>
			<section className="max-w-6xl mx-auto px-4 pb-16">
				<div className="glass p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
					<div>
						<h3 className="text-xl font-semibold">Ready to train smarter?</h3>
						<p className="text-white/80 mt-1">Create a plan with Groq or sign in to continue.</p>
					</div>
					<div className="flex gap-3">
						<Link to="/generate" className="px-5 py-3 rounded-xl bg-gradient-to-r from-brand to-accent text-slate-900 font-semibold">Generate Plan</Link>
						<Link to="/login" className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20">Login</Link>
						<Link to="/register" className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20">Register</Link>
					</div>
				</div>
			</section>
		</main>
	);
}


