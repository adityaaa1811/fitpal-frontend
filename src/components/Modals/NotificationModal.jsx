export default function NotificationModal({ open, title, message, onClose }) {
	if (!open) return null;
	return (
		<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
			<div className="glass max-w-md w-full p-6">
				<h3 className="text-lg font-semibold">{title}</h3>
				<p className="mt-2 text-white/80">{message}</p>
				<div className="mt-4 text-right">
					<button onClick={onClose} className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20">
						Close
					</button>
				</div>
			</div>
		</div>
	);
}


