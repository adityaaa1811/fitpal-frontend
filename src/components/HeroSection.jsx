import { Link } from 'react-router-dom';

export default function HeroSection() {
	return (
		<section className="max-w-6xl mx-auto px-4 py-16 md:py-24">
			<div className="grid md:grid-cols-2 gap-10 items-center">
				<div>
					<h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
						AI-powered Groq planning for your body & goals
					</h1>
					<p className="mt-5 text-white/80 text-lg">
						Instant, tailored workout plans in seconds. Bright, motivating, and built for real life.
					</p>
					<div className="mt-8 flex gap-4">
						<Link
							to="/generate"
							className="px-6 py-3 rounded-xl bg-gradient-to-r from-brand to-accent text-slate-900 font-semibold shadow-lg shadow-brand/30"
						>
							Generate my plan
						</Link>
						<a
							href="#how"
							className="px-6 py-3 rounded-xl border border-white/20 hover:bg-white/10"
						>
							How it works
						</a>
					</div>
					<div className="mt-10 grid grid-cols-3 gap-4 text-center">
						<div className="glass p-4">
							<div className="text-3xl font-bold text-accent">10s</div>
							<div className="text-xs text-white/70">to your first plan</div>
						</div>
						<div className="glass p-4">
							<div className="text-3xl font-bold text-accent">Groq</div>
							<div className="text-xs text-white/70">LLM speed & quality</div>
						</div>
						<div className="glass p-4">
							<div className="text-3xl font-bold text-accent">Modular</div>
							<div className="text-xs text-white/70">expandable later</div>
						</div>
					</div>
				</div>
				<div className="glass p-6 md:p-10">
					<div className="text-sm text-white/70 mb-2">Preview</div>
					<div className="rounded-lg overflow-hidden border border-white/10">
						<img src="https://images.unsplash.com/photo-1558611848-73f7eb4001a1?q=80&w=1600&auto=format&fit=crop" alt="Fitness" className="w-full h-72 object-cover"/>
					</div>
					<p className="mt-4 text-white/80">
						Clear sections, weekly splits, daily workouts, tips and motivation—rendered beautifully.
					</p>
				</div>
			</div>
		</section>
	);
}


