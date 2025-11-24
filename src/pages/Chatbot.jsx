import { useState, useRef, useEffect } from 'react';

export default function Chatbot() {
	const [messages, setMessages] = useState(() => {
		const saved = localStorage.getItem('fitpal_chat_history');
		if (saved) {
			const parsed = JSON.parse(saved);
			if (parsed.length > 0) return parsed;
		}
		return [];
	});
	const [input, setInput] = useState('');
	const [loading, setLoading] = useState(false);
	const messagesEndRef = useRef(null);

	const suggestions = [
		"Give me a healthy snack idea.",
		"What's a good 15-minute workout?",
		"How can I improve my sleep?",
		"Is it better to do cardio before or after weights?"
	];

	useEffect(() => {
		messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
	}, [messages, loading]);

	useEffect(() => {
		localStorage.setItem('fitpal_chat_history', JSON.stringify(messages));
	}, [messages]);

	async function sendMessage(text = input) {
		if (!text.trim() || loading) return;

		const userMessage = { role: 'user', content: text.trim(), timestamp: Date.now() };
		setMessages(prev => [...prev, userMessage]);
		setInput('');
		setLoading(true);

		try {
			const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5002/api'}/plan/chat`, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ message: userMessage.content })
			});

			if (!response.ok) throw new Error('Failed to get response');

			const data = await response.json();
			const assistantMessage = {
				role: 'assistant',
				content: data.data?.message || data.message || 'Sorry, I encountered an error.',
				timestamp: Date.now()
			};
			setMessages(prev => [...prev, assistantMessage]);
		} catch (err) {
			setMessages(prev => [...prev, {
				role: 'assistant',
				content: 'Sorry, I encountered an error. Please try again.',
				timestamp: Date.now()
			}]);
		} finally {
			setLoading(false);
		}
	}

	function clearHistory() {
		if (confirm('Clear all chat history?')) {
			setMessages([]);
		}
	}

	return (
		<main className="max-w-3xl mx-auto px-4 py-8 min-h-[calc(100vh-80px)] flex flex-col">
			{/* Header */}
			<div className="flex items-center gap-3 mb-6">
				<div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand to-accent flex items-center justify-center shadow-lg shadow-primary/20">
					<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" /><path d="M5 3v4" /><path d="M9 3v4" /><path d="M3 5h4" /><path d="M3 9h4" /></svg>
				</div>
				<div>
					<h1 className="text-2xl font-bold text-text-main">AI Buddy</h1>
					<p className="text-sm text-text-main/60">Your personal fitness & nutrition assistant</p>
				</div>
				<div className="ml-auto">
					<button
						onClick={clearHistory}
						className="p-2 rounded-lg hover:bg-white/5 text-text-main/40 hover:text-text-main transition-colors"
						title="Clear History"
					>
						<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18" /><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" /><path d="M8 6V4c0-1 1-1 1-1h6c1 0 1 1 1 1v2" /></svg>
					</button>
				</div>
			</div>

			{/* Chat Area */}
			<div className="flex-1 bg-surface rounded-3xl border border-white/5 shadow-2xl overflow-hidden flex flex-col relative">
				{/* Messages */}
				<div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
					{messages.length === 0 && (
						<div className="flex flex-col items-center justify-center h-full text-center space-y-8 py-10">
							<div className="bg-surface p-6 rounded-2xl border border-white/5 max-w-md shadow-xl">
								<div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
									<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" /></svg>
								</div>
								<p className="text-text-main text-lg font-medium mb-2">Hello Fitness Enthusiast!</p>
								<p className="text-text-main/60">I'm your FitPal AI Buddy. How can I help you with your fitness journey today?</p>
							</div>

							<div className="w-full max-w-2xl">
								<p className="text-sm text-text-main/40 mb-4 uppercase tracking-wider font-medium">Or try one of these prompts:</p>
								<div className="grid grid-cols-1 md:grid-cols-2 gap-3">
									{suggestions.map((suggestion, idx) => (
										<button
											key={idx}
											onClick={() => sendMessage(suggestion)}
											className="p-4 rounded-xl bg-background border border-white/5 hover:border-primary/30 hover:bg-white/5 transition-all text-left text-sm text-text-main/80 hover:text-primary group"
										>
											{suggestion}
										</button>
									))}
								</div>
							</div>
						</div>
					)}

					{messages.map((msg, idx) => (
						<div
							key={idx}
							className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
						>
							<div className={`flex flex-col max-w-[85%] ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
								<div
									className={`rounded-2xl px-5 py-3 text-sm leading-relaxed shadow-sm ${msg.role === 'user'
											? 'bg-primary text-white rounded-br-none'
											: 'bg-background border border-white/5 text-text-main rounded-bl-none'
										}`}
								>
									{msg.content}
								</div>
								<span className="text-[10px] text-text-main/30 mt-1.5 px-1">
									{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
								</span>
							</div>
						</div>
					))}

					{loading && (
						<div className="flex justify-start">
							<div className="bg-background border border-white/5 rounded-2xl rounded-bl-none px-5 py-4 flex items-center gap-2">
								<div className="w-2 h-2 rounded-full bg-primary/50 animate-bounce" style={{ animationDelay: '0ms' }}></div>
								<div className="w-2 h-2 rounded-full bg-primary/50 animate-bounce" style={{ animationDelay: '150ms' }}></div>
								<div className="w-2 h-2 rounded-full bg-primary/50 animate-bounce" style={{ animationDelay: '300ms' }}></div>
							</div>
						</div>
					)}
					<div ref={messagesEndRef} />
				</div>

				{/* Input Area */}
				<div className="p-4 bg-surface border-t border-white/5">
					<div className="relative flex items-center gap-2 max-w-4xl mx-auto">
						<input
							value={input}
							onChange={e => setInput(e.target.value)}
							onKeyDown={e => e.key === 'Enter' && !e.shiftKey && sendMessage()}
							placeholder="Ask a fitness or nutrition question..."
							className="flex-1 bg-background border border-white/10 rounded-full pl-6 pr-14 py-4 outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 text-text-main placeholder:text-text-main/30 transition-all shadow-inner"
							disabled={loading}
						/>
						<button
							onClick={() => sendMessage()}
							disabled={loading || !input.trim()}
							className="absolute right-2 p-2.5 rounded-full bg-primary text-white disabled:opacity-50 disabled:bg-white/10 hover:bg-primary/90 transition-all shadow-lg shadow-primary/20"
						>
							<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" /></svg>
						</button>
					</div>
					<div className="text-center mt-3">
						<p className="text-[10px] text-text-main/20">Generated for you by Gemini. Always consult a professional before starting any new fitness program.</p>
					</div>
				</div>
			</div>
		</main>
	);
}
