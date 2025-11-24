import { useMemo } from 'react';
import { marked } from 'marked';

marked.setOptions({
	breaks: true,
});

export default function PlanDisplay({ plan }) {
	if (!plan) {
		return (
			<div className="glass p-6 md:p-8 text-text-main/70 text-center">
				<p>Your AI-powered plan will appear here. Generate a plan to see results.</p>
			</div>
		);
	}



	return (
		<div className="space-y-8">
			{/* Overview Section */}
			<section className="glass p-6 md:p-8 space-y-4 border-l-4 border-primary">
				<h3 className="text-2xl font-bold text-primary">Plan Overview</h3>
				<p className="text-lg text-text-main/90 leading-relaxed">{plan.overview}</p>

				{plan.tips && plan.tips.length > 0 && (
					<div className="mt-4 bg-surface/50 p-4 rounded-lg">
						<h4 className="font-semibold text-accent mb-2 flex items-center gap-2">
							<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></svg>
							Tips & Safety
						</h4>
						<ul className="list-disc list-inside space-y-1 text-sm text-text-main/80">
							{plan.tips.map((tip, idx) => (
								<li key={idx}>{tip}</li>
							))}
						</ul>
					</div>
				)}
			</section>

			{/* Weekly Schedule */}
			<div className="grid grid-cols-1 gap-6">
				{Array.isArray(plan.weeklySchedule) && plan.weeklySchedule.map((day, index) => (
					<div key={index} className="glass overflow-hidden flex flex-col">
						{/* Day Header */}
						<div className="bg-white/5 p-4 border-b border-white/10 flex flex-wrap justify-between items-center gap-2">
							<h4 className="text-xl font-bold text-white">{day.day}</h4>
							<span className="px-3 py-1 rounded-full bg-primary/20 text-primary text-sm font-medium">
								{day.focus}
							</span>
						</div>

						<div className="p-4 md:p-6 space-y-6 flex-1">
							{/* Warmup */}
							{day.warmup && (
								<div className="text-sm">
									<span className="text-accent font-semibold uppercase tracking-wider text-xs">Warm Up</span>
									<p className="text-text-main/80 mt-1">{day.warmup}</p>
								</div>
							)}

							{/* Exercises Table */}
							<div className="overflow-x-auto">
								<table className="w-full text-left border-collapse">
									<thead>
										<tr className="text-text-main/50 text-xs uppercase tracking-wider border-b border-white/10">
											<th className="pb-2 font-medium">Exercise</th>
											<th className="pb-2 font-medium">Sets</th>
											<th className="pb-2 font-medium">Reps/Time</th>
											<th className="pb-2 font-medium">Rest</th>
											<th className="pb-2 font-medium">Notes</th>
										</tr>
									</thead>
									<tbody className="text-sm">
										{day.exercises.map((ex, i) => (
											<tr key={i} className="border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors">
												<td className="py-3 pr-4 font-medium text-white">{ex.name}</td>
												<td className="py-3 pr-4 text-text-main/80">{ex.sets}</td>
												<td className="py-3 pr-4 text-text-main/80">{ex.reps}</td>
												<td className="py-3 pr-4 text-text-main/80">{ex.rest}</td>
												<td className="py-3 text-text-main/60 italic text-xs">{ex.notes}</td>
											</tr>
										))}
									</tbody>
								</table>
							</div>

							{/* Cooldown */}
							{day.cooldown && (
								<div className="text-sm pt-4 border-t border-white/5">
									<span className="text-blue-400 font-semibold uppercase tracking-wider text-xs">Cool Down</span>
									<p className="text-text-main/80 mt-1">{day.cooldown}</p>
								</div>
							)}
						</div>
					</div>
				))}
			</div>

			{/* Motivation */}
			{plan.motivation && (
				<div className="text-center p-8 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/10 border border-white/5">
					<p className="text-xl italic font-medium text-white">"{plan.motivation}"</p>
				</div>
			)}
		</div>
	);
}


