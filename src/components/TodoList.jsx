import { useState, useEffect } from 'react';

export default function TodoList() {
	const [todos, setTodos] = useState(() => {
		const saved = localStorage.getItem('fitpal_todos');
		return saved ? JSON.parse(saved) : [];
	});
	const [input, setInput] = useState('');

	useEffect(() => {
		localStorage.setItem('fitpal_todos', JSON.stringify(todos));
	}, [todos]);

	function addTodo() {
		if (input.trim()) {
			setTodos([...todos, { id: Date.now(), text: input.trim(), done: false }]);
			setInput('');
		}
	}

	function toggleTodo(id) {
		setTodos(todos.map(t => t.id === id ? { ...t, done: !t.done } : t));
	}

	function deleteTodo(id) {
		setTodos(todos.filter(t => t.id !== id));
	}

	return (
		<div className="glass p-6">
			<h3 className="text-xl font-semibold mb-4">Today's Tasks</h3>
			<div className="flex gap-2 mb-4">
				<input
					value={input}
					onChange={e => setInput(e.target.value)}
					onKeyDown={e => e.key === 'Enter' && addTodo()}
					placeholder="Add a task..."
					className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-accent"
				/>
				<button onClick={addTodo} className="px-4 py-2 rounded-lg bg-accent text-slate-900 font-semibold hover:opacity-90">
					Add
				</button>
			</div>
			<div className="space-y-2 max-h-64 overflow-y-auto">
				{todos.length === 0 ? (
					<p className="text-white/50 text-sm text-center py-4">No tasks yet. Add one above!</p>
				) : (
					todos.map(todo => (
						<div key={todo.id} className="flex items-center gap-3 p-3 bg-white/5 rounded-lg hover:bg-white/10 transition">
							<input
								type="checkbox"
								checked={todo.done}
								onChange={() => toggleTodo(todo.id)}
								className="w-5 h-5 rounded accent-accent cursor-pointer"
							/>
							<span className={`flex-1 ${todo.done ? 'line-through text-white/50' : 'text-white'}`}>
								{todo.text}
							</span>
							<button
								onClick={() => deleteTodo(todo.id)}
								className="text-red-400 hover:text-red-300 text-sm px-2"
							>
								Delete
							</button>
						</div>
					))
				)}
			</div>
		</div>
	);
}

