import PlanGenerator from '../components/PlanGenerator.jsx';
import { useGroq } from '../context/GroqContext.jsx';
import { useNavigate } from 'react-router-dom';

export default function PlanGeneratorPage() {
	const { generatePlan } = useGroq();
	const navigate = useNavigate();
	async function handleGenerate(payload) {
		await generatePlan(payload);
		navigate('/plan');
	}
	return (
		<main className="max-w-4xl mx-auto px-4 py-10">
			<h2 className="text-2xl font-bold mb-4">Create your plan</h2>
			<PlanGenerator onGenerate={handleGenerate} />
		</main>
	);
}


