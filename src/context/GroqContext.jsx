import { createContext, useContext, useMemo, useState } from 'react';
import { generatePlanRequest, calculateNutritionRequest } from '../api/groqApi.js';
import NotificationModal from '../components/Modals/NotificationModal.jsx';

const GroqContext = createContext(null);

export function GroqProvider({ children }) {
	const [plan, setPlan] = useState(null);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState('');

	async function generatePlan(payload) {
		setLoading(true);
		setError('');
		try {
			const data = await generatePlanRequest(payload);
			// The backend now returns { planMarkdown: object } or { plan: object }
			// Sometimes it might come as a string if double-encoded or if backend didn't parse it.
			let planData = data.planMarkdown;
			if (typeof planData === 'string') {
				try {
					planData = JSON.parse(planData);
				} catch (parseErr) {
					console.error("Failed to parse plan string in context:", parseErr);
				}
			}
			setPlan(planData);
		} catch (e) {
			setError(e.message || 'Failed to generate plan');
		} finally {
			setLoading(false);
		}
	}

	async function calculateNutrition(food, quantity) {
		setLoading(true);
		try {
			return await calculateNutritionRequest(food, quantity);
		} catch (e) {
			setError(e.message || 'Failed to calculate nutrition');
			return null;
		} finally {
			setLoading(false);
		}
	}

	const value = useMemo(() => ({
		plan,
		loading,
		error,
		generatePlan,
		calculateNutrition,
	}), [plan, loading, error]);

	return (
		<GroqContext.Provider value={value}>
			{children}
			<NotificationModal
				open={Boolean(error)}
				title="Something went wrong"
				message={error}
				onClose={() => setError('')}
			/>
		</GroqContext.Provider>
	);
}

export function useGroq() {
	return useContext(GroqContext);
}


