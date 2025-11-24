import { useState, useEffect } from 'react';

export default function Footer() {
	const [quote, setQuote] = useState('');
	const [loading, setLoading] = useState(true);
	const today = new Date().toDateString();

	useEffect(() => {
		const lastQuoteDate = localStorage.getItem('fitpal_quote_date');
		const savedQuote = localStorage.getItem('fitpal_quote');

		// If we have a quote from today, use it
		if (lastQuoteDate === today && savedQuote) {
			setQuote(savedQuote);
			setLoading(false);
			return;
		}

		// Otherwise, fetch a new quote
		async function fetchQuote() {
			try {
				const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5002/api'}/plan/quote`, {
					method: 'GET',
					headers: { 'Content-Type': 'application/json' }
				});

				if (response.ok) {
					const data = await response.json();
					const newQuote = data.quote || 'Every day is a new opportunity to become stronger.';
					setQuote(newQuote);
					localStorage.setItem('fitpal_quote', newQuote);
					localStorage.setItem('fitpal_quote_date', today);
				} else {
					setQuote('Every day is a new opportunity to become stronger.');
				}
			} catch (err) {
				setQuote('Every day is a new opportunity to become stronger.');
			} finally {
				setLoading(false);
			}
		}

		fetchQuote();
	}, [today]);

	return (
		<footer className="border-t border-white/10 bg-slate-900/50 backdrop-blur py-6 mt-auto">
			<div className="max-w-6xl mx-auto px-4 text-center">
				{loading ? (
					<p className="text-white/50 italic">Loading daily inspiration...</p>
				) : (
					<p className="text-white/80 italic text-lg">"{quote}"</p>
				)}
				<p className="text-white/40 text-sm mt-4">© 2024 FitPal - Your AI-Powered Fitness Companion</p>
			</div>
		</footer>
	);
}

