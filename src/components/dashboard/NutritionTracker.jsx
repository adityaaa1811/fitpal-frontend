import { useState, useRef } from 'react';
import { useGroq } from '../../context/GroqContext';

export default function NutritionTracker({ meals, onAddMeal }) {
    const { calculateNutrition, loading } = useGroq();
    const [showManualEntry, setShowManualEntry] = useState(false);
    const [manualInput, setManualInput] = useState({ food: '', quantity: '' });
    const fileInputRef = useRef(null);

    const handleManualSubmit = async (e) => {
        e.preventDefault();
        if (!manualInput.food || !manualInput.quantity) return;

        const nutrition = await calculateNutrition(manualInput.food, manualInput.quantity);
        if (nutrition) {
            onAddMeal({
                name: manualInput.food,
                calories: Math.round(nutrition.calories),
                protein: nutrition.protein,
                carbs: nutrition.carbs,
                fat: nutrition.fat,
            });
            setManualInput({ food: '', quantity: '' });
            setShowManualEntry(false);
        }
    };

    const handleFileSelect = async (e) => {
        const file = e.target.files[0];
        if (file) {
            // Mock analysis
            const mockFoods = [
                { name: 'Grilled Salmon', calories: 350, protein: '35g', carbs: '0g', fat: '20g' },
                { name: 'Avocado Toast', calories: 280, protein: '8g', carbs: '25g', fat: '18g' },
                { name: 'Fruit Salad', calories: 120, protein: '2g', carbs: '30g', fat: '0g' },
            ];
            const randomFood = mockFoods[Math.floor(Math.random() * mockFoods.length)];

            // Simulate processing delay
            setTimeout(() => {
                onAddMeal({
                    name: randomFood.name,
                    calories: randomFood.calories,
                    protein: randomFood.protein,
                    carbs: randomFood.carbs,
                    fat: randomFood.fat,
                });
                alert('Image analyzed successfully!');
            }, 1500);
        }
    };

    return (
        <div className="bg-surface rounded-2xl p-6 md:p-8 border border-white/5">
            <div className="flex items-center gap-3 mb-6">
                <div className="text-primary">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /><circle cx="12" cy="12" r="4" /></svg>
                </div>
                <h2 className="text-xl font-bold text-text-main">Nutrition Tracker</h2>
            </div>

            {/* Hidden File Input */}
            <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                accept="image/*"
                onChange={handleFileSelect}
            />

            {/* Action Buttons */}
            <div className="flex flex-col gap-3 mb-6">
                <button
                    onClick={() => fileInputRef.current.click()}
                    className="flex items-center justify-center gap-2 bg-background hover:bg-white/5 p-4 rounded-xl transition-colors border border-transparent hover:border-white/5 w-full"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-text-main/60"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" /><circle cx="12" cy="13" r="3" /></svg>
                    <span className="text-sm font-medium text-text-main/60">Camera</span>
                </button>
                <button
                    onClick={() => fileInputRef.current.click()}
                    className="flex items-center justify-center gap-2 bg-background hover:bg-white/5 p-4 rounded-xl transition-colors border border-transparent hover:border-white/5 w-full"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-text-main/60"><rect width="18" height="18" x="3" y="3" rx="2" ry="2" /><circle cx="9" cy="9" r="2" /><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" /></svg>
                    <span className="text-sm font-medium text-text-main/60">Gallery</span>
                </button>
                <button
                    onClick={() => setShowManualEntry(!showManualEntry)}
                    className="flex items-center justify-center gap-2 bg-background hover:bg-white/5 p-4 rounded-xl transition-colors border border-transparent hover:border-white/5 w-full"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-text-main/60"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" /><path d="m15 5 4 4" /></svg>
                    <span className="text-sm font-medium text-text-main/60">Manual</span>
                </button>
            </div>

            {/* Manual Entry Form */}
            {showManualEntry && (
                <form onSubmit={handleManualSubmit} className="bg-background p-4 rounded-xl mb-6 space-y-3 border border-white/10">
                    <input
                        type="text"
                        placeholder="What did you eat? (e.g., Apple)"
                        value={manualInput.food}
                        onChange={e => setManualInput({ ...manualInput, food: e.target.value })}
                        className="w-full bg-surface p-3 rounded-lg text-text-main placeholder-text-main/40 border border-white/5 focus:border-primary focus:outline-none"
                        required
                    />
                    <input
                        type="text"
                        placeholder="Quantity (e.g., 1 or 100g)"
                        value={manualInput.quantity}
                        onChange={e => setManualInput({ ...manualInput, quantity: e.target.value })}
                        className="w-full bg-surface p-3 rounded-lg text-text-main placeholder-text-main/40 border border-white/5 focus:border-primary focus:outline-none"
                        required
                    />
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-primary hover:bg-primary/90 text-white p-3 rounded-lg font-medium transition-colors disabled:opacity-50"
                    >
                        {loading ? 'Calculating...' : 'Add Meal'}
                    </button>
                </form>
            )}

            {/* Meals List */}
            <div className="space-y-3">
                {meals.map((meal, index) => (
                    <div key={index} className="bg-background p-4 rounded-xl flex items-center gap-4">
                        <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-text-main/60">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" /><path d="m15 5 4 4" /></svg>
                        </div>
                        <div>
                            <h4 className="font-semibold text-text-main">{meal.name}</h4>
                            <p className="text-sm text-text-main/60">
                                {meal.calories} kcal • {meal.protein} • {meal.carbs} • {meal.fat}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
