import { useState } from 'react';
import WelcomeSection from '../components/dashboard/WelcomeSection.jsx';
import DailyRoutine from '../components/dashboard/DailyRoutine.jsx';
import DailyHabits from '../components/dashboard/DailyHabits.jsx';
import NutritionTracker from '../components/dashboard/NutritionTracker.jsx';
import QuoteSection from '../components/dashboard/QuoteSection.jsx';

export default function Dashboard() {
	const [calories, setCalories] = useState(1050);
	const [meals, setMeals] = useState([
		{ name: 'Chicken Salad', calories: 450, protein: '30g P', carbs: '10g C', fat: '20g F' },
		{ name: 'Protein Shake', calories: 250, protein: '40g P', carbs: '5g C', fat: '5g F' },
		{ name: 'Oatmeal with Berries', calories: 350, protein: '10g P', carbs: '60g C', fat: '8g F' },
	]);

	const handleAddMeal = (newMeal) => {
		setMeals([...meals, newMeal]);
		setCalories(prev => prev + parseInt(newMeal.calories));
	};

	return (
		<div className="min-h-screen bg-background text-text-main">

			<main className="max-w-7xl mx-auto px-4 py-8 space-y-6">
				{/* Welcome & Progress Section */}
				<WelcomeSection calories={calories} setCalories={setCalories} />

				{/* Daily Routine */}
				<DailyRoutine />

				{/* Daily Habits */}
				<DailyHabits />

				{/* Nutrition Tracker */}
				<NutritionTracker meals={meals} onAddMeal={handleAddMeal} />

				{/* Quote of the Day */}
				<QuoteSection />
			</main>
		</div>
	);
}
