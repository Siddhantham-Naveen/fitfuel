// script.js
const { useState, useEffect } = React;

// Navbar Component
const Navbar = ({ currentPage, setCurrentPage }) => {
    const navItems = [
        { id: 'home', label: 'Home' },
        { id: 'meal-planner', label: 'Meal Planner' },
        { id: 'workouts', label: 'Workouts' },
        { id: 'body-analyzer', label: 'Body Analyzer' },
        { id: 'calculator', label: 'Calculators' }
    ];

    return (
        <nav className="bg-white shadow-md fixed top-0 left-0 right-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex-shrink-0">
                        <h1 className="text-2xl font-bold text-blue-500">FitFuel Pro</h1>
                    </div>
                    <div className="hidden lg:block">
                        <div className="ml-10 flex items-baseline space-x-4">
                            {navItems.map((item) => (
                                <button
                                    key={item.id}
                                    onClick={() => setCurrentPage(item.id)}
                                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                                        currentPage === item.id
                                            ? 'text-blue-500 border-b-2 border-blue-500'
                                            : 'text-gray-700 hover:text-blue-500'
                                    }`}
                                >
                                    {item.label}
                                </button>
                            ))}
                        </div>
                    </div>
                    {/* Mobile menu */}
                    <div className="lg:hidden">
                        <select
                            value={currentPage}
                            onChange={(e) => setCurrentPage(e.target.value)}
                            className="text-sm border rounded px-2 py-1"
                        >
                            {navItems.map((item) => (
                                <option key={item.id} value={item.id}>{item.label}</option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>
        </nav>
    );
};

// Home Page Component
const Home = ({ setCurrentPage }) => {
    return (
        <div className="text-center">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg p-12 mb-8">
                <h1 className="text-4xl md:text-6xl font-bold mb-4">
                    Transform Your Body & Life
                </h1>
                <p className="text-xl md:text-2xl mb-8 opacity-90">
                    Complete fitness guidance with detailed meal plans, workouts, and body analysis
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                    <button
                        onClick={() => setCurrentPage('meal-planner')}
                        className="bg-white text-blue-600 px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors"
                    >
                        Meal Plans
                    </button>
                    <button
                        onClick={() => setCurrentPage('workouts')}
                        className="bg-transparent border-2 border-white text-white px-6 py-3 rounded-full font-semibold hover:bg-white hover:text-blue-600 transition-colors"
                    >
                        Workouts
                    </button>
                </div>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
                <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                    <div className="text-blue-500 text-4xl mb-4">🍽️</div>
                    <h3 className="text-xl font-semibold mb-2">Daily Meal Plans</h3>
                    <p className="text-gray-600">Detailed breakfast, lunch, dinner & snack plans</p>
                </div>
                <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                    <div className="text-blue-500 text-4xl mb-4">🏋️</div>
                    <h3 className="text-xl font-semibold mb-2">Home & Gym Workouts</h3>
                    <p className="text-gray-600">Complete routines for any location</p>
                </div>
                <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                    <div className="text-blue-500 text-4xl mb-4">📊</div>
                    <h3 className="text-xl font-semibold mb-2">Body Analysis</h3>
                    <p className="text-gray-600">BMI, body type & personalized recommendations</p>
                </div>
                <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                    <div className="text-blue-500 text-4xl mb-4">🎯</div>
                    <h3 className="text-xl font-semibold mb-2">Smart Calculators</h3>
                    <p className="text-gray-600">Calories, protein, water intake & more</p>
                </div>
            </div>
        </div>
    );
};

// Meal Planner Component
const MealPlanner = () => {
    const [selectedGoal, setSelectedGoal] = useState('weight-loss');
    const [selectedDay, setSelectedDay] = useState('monday');

    const mealPlans = {
        'weight-loss': {
            title: 'Weight Loss Plan',
            description: 'Low-calorie, high-protein meals to help you lose weight while maintaining muscle mass.',
            days: {
                monday: {
                    breakfast: {
                        time: '7:00 AM',
                        meal: 'Oatmeal with Berries',
                        items: ['1 cup oats', '1/2 cup mixed berries', '1 tbsp honey', '1 tbsp almonds'],
                        calories: 350
                    },
                    lunch: {
                        time: '12:30 PM',
                        meal: 'Grilled Chicken Salad',
                        items: ['150g grilled chicken breast', '2 cups mixed greens', '1/2 avocado', 'Olive oil dressing'],
                        calories: 420
                    },
                    snack: {
                        time: '4:00 PM',
                        meal: 'Greek Yogurt',
                        items: ['1 cup Greek yogurt', '1 tbsp chia seeds'],
                        calories: 180
                    },
                    dinner: {
                        time: '7:00 PM',
                        meal: 'Baked Salmon with Vegetables',
                        items: ['150g salmon fillet', '1 cup broccoli', '1/2 cup quinoa'],
                        calories: 450
                    }
                }
            }
        },
        'muscle-gain': {
            title: 'Muscle Gain Plan',
            description: 'High-protein, calorie-dense meals to support muscle growth and recovery.',
            days: {
                monday: {
                    breakfast: {
                        time: '7:00 AM',
                        meal: 'Protein Pancakes',
                        items: ['3 eggs', '1 banana', '1 scoop protein powder', '1 tbsp peanut butter'],
                        calories: 520
                    },
                    lunch: {
                        time: '12:30 PM',
                        meal: 'Chicken & Rice Bowl',
                        items: ['200g chicken breast', '1.5 cups brown rice', '1/2 avocado', 'Mixed vegetables'],
                        calories: 650
                    },
                    snack: {
                        time: '4:00 PM',
                        meal: 'Protein Shake',
                        items: ['1 scoop whey protein', '1 cup whole milk', '1 banana'],
                        calories: 320
                    },
                    dinner: {
                        time: '7:00 PM',
                        meal: 'Beef Stir-fry',
                        items: ['200g lean beef', '1 cup jasmine rice', 'Mixed vegetables', '1 tbsp olive oil'],
                        calories: 580
                    }
                }
            }
        },
        'maintenance': {
            title: 'Maintenance Plan',
            description: 'Balanced nutrition to maintain current weight and support overall health.',
            days: {
                monday: {
                    breakfast: {
                        time: '7:00 AM',
                        meal: 'Whole Grain Toast & Eggs',
                        items: ['2 slices whole grain bread', '2 eggs', '1/2 avocado', '1 tomato'],
                        calories: 420
                    },
                    lunch: {
                        time: '12:30 PM',
                        meal: 'Turkey Wrap',
                        items: ['Whole wheat tortilla', '120g turkey breast', 'Mixed vegetables', 'Hummus'],
                        calories: 380
                    },
                    snack: {
                        time: '4:00 PM',
                        meal: 'Mixed Nuts & Fruit',
                        items: ['30g mixed nuts', '1 apple'],
                        calories: 220
                    },
                    dinner: {
                        time: '7:00 PM',
                        meal: 'Grilled Fish with Sweet Potato',
                        items: ['150g white fish', '1 medium sweet potato', 'Green beans'],
                        calories: 400
                    }
                }
            }
        }
    };

    const currentPlan = mealPlans[selectedGoal];
    const currentDay = currentPlan.days[selectedDay];
    const totalCalories = Object.values(currentDay).reduce((sum, meal) => sum + meal.calories, 0);

    return (
        <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Complete Meal Planner</h2>
            
            {/* Goal Selection */}
            <div className="mb-8">
                <h3 className="text-lg font-semibold mb-4 text-center">Select Your Goal</h3>
                <div className="flex justify-center">
                    <div className="bg-white rounded-lg shadow-md p-2">
                        {Object.keys(mealPlans).map((goal) => (
                            <button
                                key={goal}
                                onClick={() => setSelectedGoal(goal)}
                                className={`px-4 py-2 rounded-md font-medium transition-colors mx-1 ${
                                    selectedGoal === goal
                                        ? 'bg-blue-500 text-white'
                                        : 'text-gray-700 hover:bg-gray-100'
                                }`}
                            >
                                {mealPlans[goal].title}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Plan Description */}
            <div className="bg-blue-50 rounded-lg p-6 mb-8">
                <h3 className="text-xl font-semibold text-blue-800 mb-2">{currentPlan.title}</h3>
                <p className="text-blue-700">{currentPlan.description}</p>
                <p className="text-blue-600 font-medium mt-2">Total Daily Calories: {totalCalories}</p>
            </div>

            {/* Daily Meal Schedule */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {Object.entries(currentDay).map(([mealType, meal]) => (
                    <div key={mealType} className="bg-white rounded-lg shadow-md p-6">
                        <div className="flex items-center justify-between mb-3">
                            <h4 className="text-lg font-semibold text-gray-800 capitalize">{mealType}</h4>
                            <span className="text-sm text-blue-600 font-medium">{meal.time}</span>
                        </div>
                        <h5 className="text-md font-medium text-gray-700 mb-2">{meal.meal}</h5>
                        <ul className="text-sm text-gray-600 mb-3 space-y-1">
                            {meal.items.map((item, index) => (
                                <li key={index}>• {item}</li>
                            ))}
                        </ul>
                        <div className="bg-green-100 px-3 py-1 rounded-full text-sm font-medium text-green-700 inline-block">
                            {meal.calories} calories
                        </div>
                    </div>
                ))}
            </div>

            {/* Weekly Overview */}
            <div className="mt-12 bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-semibold mb-4">Weekly Meal Prep Tips</h3>
                <div className="grid md:grid-cols-3 gap-6">
                    <div>
                        <h4 className="font-medium text-gray-800 mb-2">🥗 Prep Ahead</h4>
                        <p className="text-sm text-gray-600">Cook grains, chop vegetables, and prepare proteins in bulk on Sundays.</p>
                    </div>
                    <div>
                        <h4 className="font-medium text-gray-800 mb-2">💧 Stay Hydrated</h4>
                        <p className="text-sm text-gray-600">Drink 8-10 glasses of water daily. Add lemon for flavor.</p>
                    </div>
                    <div>
                        <h4 className="font-medium text-gray-800 mb-2">⏰ Timing Matters</h4>
                        <p className="text-sm text-gray-600">Eat every 3-4 hours to maintain steady energy levels.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

// Workouts Component
const Workouts = () => {
    const [workoutType, setWorkoutType] = useState('home');
    const [fitnessLevel, setFitnessLevel] = useState('beginner');

    const workoutPlans = {
        home: {
            beginner: {
                title: 'Home Workout - Beginner',
                duration: '30-45 minutes',
                frequency: '3-4 times per week',
                exercises: [
                    { name: 'Push-ups (Modified)', sets: '3', reps: '8-12', rest: '60s' },
                    { name: 'Bodyweight Squats', sets: '3', reps: '12-15', rest: '60s' },
                    { name: 'Plank', sets: '3', reps: '20-30s hold', rest: '45s' },
                    { name: 'Lunges', sets: '3', reps: '8-10 each leg', rest: '60s' },
                    { name: 'Mountain Climbers', sets: '3', reps: '20-30 total', rest: '60s' },
                    { name: 'Wall Sit', sets: '3', reps: '20-30s hold', rest: '60s' }
                ]
            },
            intermediate: {
                title: 'Home Workout - Intermediate',
                duration: '45-60 minutes',
                frequency: '4-5 times per week',
                exercises: [
                    { name: 'Push-ups', sets: '4', reps: '12-15', rest: '45s' },
                    { name: 'Jump Squats', sets: '4', reps: '12-15', rest: '60s' },
                    { name: 'Plank to Push-up', sets: '3', reps: '8-12', rest: '60s' },
                    { name: 'Bulgarian Split Squats', sets: '3', reps: '10-12 each leg', rest: '60s' },
                    { name: 'Burpees', sets: '3', reps: '8-12', rest: '90s' },
                    { name: 'Pike Push-ups', sets: '3', reps: '8-12', rest: '60s' },
                    { name: 'Single-leg Glute Bridges', sets: '3', reps: '10-12 each', rest: '45s' }
                ]
            }
        },
        gym: {
            beginner: {
                title: 'Gym Workout - Beginner',
                duration: '45-60 minutes',
                frequency: '3 times per week',
                exercises: [
                    { name: 'Treadmill Walk', sets: '1', reps: '10 minutes', rest: '-' },
                    { name: 'Chest Press Machine', sets: '3', reps: '10-12', rest: '90s' },
                    { name: 'Lat Pulldown', sets: '3', reps: '10-12', rest: '90s' },
                    { name: 'Leg Press', sets: '3', reps: '12-15', rest: '90s' },
                    { name: 'Shoulder Press Machine', sets: '3', reps: '10-12', rest: '90s' },
                    { name: 'Assisted Pull-ups', sets: '3', reps: '6-10', rest: '90s' },
                    { name: 'Plank', sets: '3', reps: '30-45s hold', rest: '60s' }
                ]
            },
            intermediate: {
                title: 'Gym Workout - Intermediate',
                duration: '60-75 minutes',
                frequency: '4-5 times per week',
                exercises: [
                    { name: 'Barbell Squats', sets: '4', reps: '8-12', rest: '2-3 min' },
                    { name: 'Bench Press', sets: '4', reps: '8-10', rest: '2-3 min' },
                    { name: 'Bent-over Rows', sets: '4', reps: '8-12', rest: '2 min' },
                    { name: 'Overhead Press', sets: '3', reps: '8-10', rest: '2 min' },
                    { name: 'Deadlifts', sets: '3', reps: '6-8', rest: '3 min' },
                    { name: 'Dips', sets: '3', reps: '8-12', rest: '90s' },
                    { name: 'Pull-ups', sets: '3', reps: '6-10', rest: '90s' }
                ]
            }
        }
    };

    const currentWorkout = workoutPlans[workoutType][fitnessLevel];

    return (
        <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Complete Workout Plans</h2>
            
            {/* Workout Type Selection */}
            <div className="mb-6">
                <h3 className="text-lg font-semibold mb-4 text-center">Choose Location</h3>
                <div className="flex justify-center">
                    <div className="bg-white rounded-lg shadow-md p-2">
                        <button
                            onClick={() => setWorkoutType('home')}
                            className={`px-6 py-2 rounded-md font-medium transition-colors mx-1 ${
                                workoutType === 'home'
                                    ? 'bg-blue-500 text-white'
                                    : 'text-gray-700 hover:bg-gray-100'
                            }`}
                        >
                            🏠 Home Workout
                        </button>
                        <button
                            onClick={() => setWorkoutType('gym')}
                            className={`px-6 py-2 rounded-md font-medium transition-colors mx-1 ${
                                workoutType === 'gym'
                                    ? 'bg-blue-500 text-white'
                                    : 'text-gray-700 hover:bg-gray-100'
                            }`}
                        >
                            🏋️ Gym Workout
                        </button>
                    </div>
                </div>
            </div>

            {/* Fitness Level Selection */}
            <div className="mb-8">
                <h3 className="text-lg font-semibold mb-4 text-center">Fitness Level</h3>
                <div className="flex justify-center">
                    <div className="bg-white rounded-lg shadow-md p-2">
                        <button
                            onClick={() => setFitnessLevel('beginner')}
                            className={`px-4 py-2 rounded-md font-medium transition-colors mx-1 ${
                                fitnessLevel === 'beginner'
                                    ? 'bg-green-500 text-white'
                                    : 'text-gray-700 hover:bg-gray-100'
                            }`}
                        >
                            Beginner
                        </button>
                        <button
                            onClick={() => setFitnessLevel('intermediate')}
                            className={`px-4 py-2 rounded-md font-medium transition-colors mx-1 ${
                                fitnessLevel === 'intermediate'
                                    ? 'bg-green-500 text-white'
                                    : 'text-gray-700 hover:bg-gray-100'
                            }`}
                        >
                            Intermediate
                        </button>
                    </div>
                </div>
            </div>

            {/* Workout Details */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-8">
                <div className="text-center mb-6">
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">{currentWorkout.title}</h3>
                    <div className="flex justify-center space-x-6 text-sm text-gray-600">
                        <span>⏱️ Duration: {currentWorkout.duration}</span>
                        <span>📅 Frequency: {currentWorkout.frequency}</span>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-4 py-2 text-left font-semibold text-gray-700">Exercise</th>
                                <th className="px-4 py-2 text-center font-semibold text-gray-700">Sets</th>
                                <th className="px-4 py-2 text-center font-semibold text-gray-700">Reps</th>
                                <th className="px-4 py-2 text-center font-semibold text-gray-700">Rest</th>
                            </tr>
                        </thead>
                        <tbody>
                            {currentWorkout.exercises.map((exercise, index) => (
                                <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                                    <td className="px-4 py-3 font-medium text-gray-800">{exercise.name}</td>
                                    <td className="px-4 py-3 text-center text-gray-600">{exercise.sets}</td>
                                    <td className="px-4 py-3 text-center text-gray-600">{exercise.reps}</td>
                                    <td className="px-4 py-3 text-center text-gray-600">{exercise.rest}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Workout Tips */}
            <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-white rounded-lg shadow-md p-6">
                    <h4 className="font-semibold text-gray-800 mb-2">🔥 Pre-Workout</h4>
                    <p className="text-sm text-gray-600">Warm up for 5-10 minutes with light cardio and dynamic stretches.</p>
                </div>
                <div className="bg-white rounded-lg shadow-md p-6">
                    <h4 className="font-semibold text-gray-800 mb-2">💪 During Workout</h4>
                    <p className="text-sm text-gray-600">Focus on proper form over heavy weights. Rest between sets as indicated.</p>
                </div>
                <div className="bg-white rounded-lg shadow-md p-6">
                    <h4 className="font-semibold text-gray-800 mb-2">🧘 Post-Workout</h4>
                    <p className="text-sm text-gray-600">Cool down with 5-10 minutes of stretching and hydrate well.</p>
                </div>
            </div>
        </div>
    );
};

// Body Analyzer Component
const BodyAnalyzer = () => {
    const [height, setHeight] = useState('');
    const [weight, setWeight] = useState('');
    const [age, setAge] = useState('');
    const [gender, setGender] = useState('male');
    const [results, setResults] = useState(null);

    const analyzeBody = () => {
        if (!height || !weight || !age) {
            alert('Please fill in all fields');
            return;
        }

        const heightM = parseFloat(height) / 100;
        const weightKg = parseFloat(weight);
        const bmi = weightKg / (heightM * heightM);
        
        let bmiCategory = '';
        let recommendation = '';
        
        if (bmi < 18.5) {
            bmiCategory = 'Underweight';
            recommendation = 'muscle-gain';
        } else if (bmi < 25) {
            bmiCategory = 'Normal weight';
            recommendation = 'maintenance';
        } else if (bmi < 30) {
            bmiCategory = 'Overweight';
            recommendation = 'weight-loss';
        } else {
            bmiCategory = 'Obese';
            recommendation = 'weight-loss';
        }

        // Calculate ideal weight range
        const idealWeightMin = 18.5 * heightM * heightM;
        const idealWeightMax = 24.9 * heightM * heightM;

        // Calculate daily calorie needs (Harris-Benedict)
        let bmr;
        if (gender === 'male') {
            bmr = 88.362 + (13.397 * weightKg) + (4.799 * parseFloat(height)) - (5.677 * parseFloat(age));
        } else {
            bmr = 447.593 + (9.247 * weightKg) + (3.098 * parseFloat(height)) - (4.330 * parseFloat(age));
        }

        const dailyCalories = {
            sedentary: Math.round(bmr * 1.2),
            light: Math.round(bmr * 1.375),
            moderate: Math.round(bmr * 1.55),
            active: Math.round(bmr * 1.725),
            veryActive: Math.round(bmr * 1.9)
        };

        setResults({
            bmi: bmi.toFixed(1),
            bmiCategory,
            recommendation,
            idealWeightMin: idealWeightMin.toFixed(1),
            idealWeightMax: idealWeightMax.toFixed(1),
            dailyCalories,
            waterIntake: Math.round(weightKg * 35), // ml per day
            proteinNeeds: Math.round(weightKg * 1.6) // grams per day
        });
    };

    const getPersonalizedPlan = () => {
        if (!results) return null;

        const plans = {
            'weight-loss': {
                title: 'Weight Loss Plan',
                diet: 'Focus on lean proteins, vegetables, and whole grains. Create a 500-calorie deficit.',
                workout: 'Combine cardio (4-5x/week) with strength training (3x/week)',
                tips: ['Eat slowly', 'Stay hydrated', 'Get 7-9 hours sleep', 'Track your progress']
            },
            'muscle-gain': {
                title: 'Muscle Gain Plan',
                diet: 'High protein intake with calorie surplus. Include complex carbs and healthy fats.',
                workout: 'Focus on strength training (4-5x/week) with minimal cardio',
                tips: ['Eat frequent meals', 'Progressive overload', 'Rest for recovery', 'Consistent sleep schedule']
            },
            'maintenance': {
                title: 'Maintenance Plan',
                diet: 'Balanced nutrition with adequate protein, carbs, and fats.',
                workout: 'Mix of cardio (3x/week) and strength training (3x/week)',
                tips: ['Stay consistent', 'Listen to your body', 'Vary your workouts', 'Maintain healthy habits']
            }
        };

        return plans[results.recommendation];
    };

    return (
        <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Body Analysis & Recommendations</h2>
            
            <div className="grid md:grid-cols-2 gap-8">
                {/* Input Form */}
                <div className="bg-white rounded-lg shadow-md p-6">
                    <h3 className="text-xl font-semibold mb-6">Enter Your Details</h3>
                    
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Height (cm)</label>
                            <input
                                type="number"
                                value={height}
                                onChange={(e) => setHeight(e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="e.g., 175"
                            />
                        </div>
                        
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Weight (kg)</label>
                            <input
                                type="number"
                                value={weight}
                                onChange={(e) => setWeight(e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="e.g., 70"
                            />
                        </div>
                        
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Age</label>
                            <input
                                type="number"
                                value={age}
                                onChange={(e) => setAge(e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="e.g., 25"
                            />
                        </div>
                        
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Gender</label>
                            <select
                                value={gender}
                                onChange={(e) => setGender(e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                                <option value="male">Male</option>
                                <option value="female">Female</option>
                            </select>
                        </div>
                        
                        <button
                            onClick={analyzeBody}
                            className="w-full bg-blue-500 text-white py-3 px-4 rounded-md hover:bg-blue-600 transition-colors font-semibold"
                        >
                            Analyze My Body
                        </button>
                    </div>
                </div>

                {/* Results */}
                {results && (
                    <div className="bg-white rounded-lg shadow-md p-6">
                        <h3 className="text-xl font-semibold mb-6">Your Analysis Results</h3>
                        
                        <div className="space-y-4">
                            <div className="bg-blue-50 p-4 rounded-lg">
                                <h4 className="font-semibold text-blue-800">BMI Analysis</h4>
                                <p className="text-2xl font-bold text-blue-600">{results.bmi}</p>
                                <p className="text-blue-700">{results.bmiCategory}</p>
                            </div>
                            
                            <div className="bg-green-50 p-4 rounded-lg">
                                <h4 className="font-semibold text-green-800">Ideal Weight Range</h4>
                                <p className="text-green-700">{results.idealWeightMin}kg - {results.idealWeightMax}kg</p>
                            </div>
                            
                            <div className="bg-purple-50 p-4 rounded-lg">
                                <h4 className="font-semibold text-purple-800">Daily Needs</h4>
                                <p className="text-sm text-purple-700">Protein: {results.proteinNeeds}g</p>
                                <p className="text-sm text-purple-700">Water: {results.waterIntake}ml</p>
                            </div>
                            
                            <div className="bg-orange-50 p-4 rounded-lg">
                                <h4 className="font-semibold text-orange-800">Daily Calories</h4>
                                <div className="text-sm text-orange-700 space-y-1">
                                    <p>Sedentary: {results.dailyCalories.sedentary}</p>
                                    <p>Light Activity: {results.dailyCalories.light}</p>
                                    <p>Moderate Activity: {results.dailyCalories.moderate}</p>
                                    <p>Very Active: {results.dailyCalories.veryActive}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Personalized Recommendations */}
            {results && (
                <div className="mt-8 bg-white rounded-lg shadow-md p-6">
                    <h3 className="text-xl font-semibold mb-6">Personalized Recommendations</h3>
                    
                    {(() => {
                        const plan = getPersonalizedPlan();
                        return (
                            <div className="grid md:grid-cols-3 gap-6">
                                <div className="bg-blue-50 p-6 rounded-lg">
                                    <h4 className="font-semibold text-blue-800 mb-3">🍽️ Diet Plan</h4>
                                    <p className="text-blue-700 text-sm">{plan.diet}</p>
                                </div>
                                <div className="bg-green-50 p-6 rounded-lg">
                                    <h4 className="font-semibold text-green-800 mb-3">💪 Workout Plan</h4>
                                    <p className="text-green-700 text-sm">{plan.workout}</p>
                                </div>
                                <div className="bg-yellow-50 p-6 rounded-lg">
                                    <h4 className="font-semibold text-yellow-800 mb-3">💡 Tips</h4>
                                    <ul className="text-yellow-700 text-sm space-y-1">
                                        {plan.tips.map((tip, index) => (
                                            <li key={index}>• {tip}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        );
                    })()}
                </div>
            )}
        </div>
    );
};

// Calculator Component
const Calculator = () => {
    const [activeCalculator, setActiveCalculator] = useState('protein');
    const [proteinData, setProteinData] = useState({ weight: '', activity: 'sedentary' });
    const [waterData, setWaterData] = useState({ weight: '', activity: 'moderate', climate: 'normal' });
    const [calorieData, setCalorieData] = useState({ weight: '', height: '', age: '', gender: 'male', activity: 'moderate' });
    const [results, setResults] = useState({});

    const calculateProtein = () => {
        if (!proteinData.weight) return;
        
        const multipliers = {
            sedentary: 1.2,
            lightly: 1.4,
            moderately: 1.6,
            very: 2.0,
            athlete: 2.4
        };
        
        const protein = (parseFloat(proteinData.weight) * multipliers[proteinData.activity]).toFixed(1);
        setResults({...results, protein: `${protein}g per day`});
    };

    const calculateWater = () => {
        if (!waterData.weight) return;
        
        let baseWater = parseFloat(waterData.weight) * 35; // ml per kg
        
        // Activity adjustment
        if (waterData.activity === 'high') baseWater *= 1.3;
        else if (waterData.activity === 'very-high') baseWater *= 1.5;
        
        // Climate adjustment
        if (waterData.climate === 'hot') baseWater *= 1.2;
        
        const liters = (baseWater / 1000).toFixed(1);
        const glasses = Math.round(baseWater / 250);
        
        setResults({...results, water: `${liters}L per day (${glasses} glasses)`});
    };

    const calculateCalories = () => {
        if (!calorieData.weight || !calorieData.height || !calorieData.age) return;
        
        const { weight, height, age, gender, activity } = calorieData;
        let bmr;
        
        // Harris-Benedict Equation
        if (gender === 'male') {
            bmr = 88.362 + (13.397 * parseFloat(weight)) + (4.799 * parseFloat(height)) - (5.677 * parseFloat(age));
        } else {
            bmr = 447.593 + (9.247 * parseFloat(weight)) + (3.098 * parseFloat(height)) - (4.330 * parseFloat(age));
        }
        
        const multipliers = {
            sedentary: 1.2,
            light: 1.375,
            moderate: 1.55,
            active: 1.725,
            very: 1.9
        };
        
        const calories = Math.round(bmr * multipliers[activity]);
        setResults({...results, calories: `${calories} calories per day`});
    };

    return (
        <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Fitness Calculators</h2>
            
            {/* Calculator Selection */}
            <div className="flex justify-center mb-8">
                <div className="bg-white rounded-lg shadow-md p-2">
                    <button
                        onClick={() => setActiveCalculator('protein')}
                        className={`px-4 py-2 rounded-md font-medium transition-colors mx-1 ${
                            activeCalculator === 'protein'
                                ? 'bg-blue-500 text-white'
                                : 'text-gray-700 hover:bg-gray-100'
                        }`}
                    >
                        Protein
                    </button>
                    <button
                        onClick={() => setActiveCalculator('water')}
                        className={`px-4 py-2 rounded-md font-medium transition-colors mx-1 ${
                            activeCalculator === 'water'
                                ? 'bg-blue-500 text-white'
                                : 'text-gray-700 hover:bg-gray-100'
                        }`}
                    >
                        Water
                    </button>
                    <button
                        onClick={() => setActiveCalculator('calories')}
                        className={`px-4 py-2 rounded-md font-medium transition-colors mx-1 ${
                            activeCalculator === 'calories'
                                ? 'bg-blue-500 text-white'
                                : 'text-gray-700 hover:bg-gray-100'
                        }`}
                    >
                        Calories
                    </button>
                </div>
            </div>

            <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-6">
                {/* Protein Calculator */}
                {activeCalculator === 'protein' && (
                    <div>
                        <h3 className="text-xl font-semibold mb-6">Daily Protein Calculator</h3>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Weight (kg)</label>
                                <input
                                    type="number"
                                    value={proteinData.weight}
                                    onChange={(e) => setProteinData({...proteinData, weight: e.target.value})}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Activity Level</label>
                                <select
                                    value={proteinData.activity}
                                    onChange={(e) => setProteinData({...proteinData, activity: e.target.value})}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                    <option value="sedentary">Sedentary</option>
                                    <option value="lightly">Lightly Active</option>
                                    <option value="moderately">Moderately Active</option>
                                    <option value="very">Very Active</option>
                                    <option value="athlete">Athlete</option>
                                </select>
                            </div>
                            <button
                                onClick={calculateProtein}
                                className="w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 transition-colors"
                            >
                                Calculate Protein
                            </button>
                        </div>
                    </div>
                )}

                {/* Water Calculator */}
                {activeCalculator === 'water' && (
                    <div>
                        <h3 className="text-xl font-semibold mb-6">Daily Water Calculator</h3>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Weight (kg)</label>
                                <input
                                    type="number"
                                    value={waterData.weight}
                                    onChange={(e) => setWaterData({...waterData, weight: e.target.value})}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Activity Level</label>
                                <select
                                    value={waterData.activity}
                                    onChange={(e) => setWaterData({...waterData, activity: e.target.value})}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                    <option value="moderate">Moderate</option>
                                    <option value="high">High</option>
                                    <option value="very-high">Very High</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Climate</label>
                                <select
                                    value={waterData.climate}
                                    onChange={(e) => setWaterData({...waterData, climate: e.target.value})}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                    <option value="normal">Normal</option>
                                    <option value="hot">Hot/Humid</option>
                                </select>
                            </div>
                            <button
                                onClick={calculateWater}
                                className="w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 transition-colors"
                            >
                                Calculate Water
                            </button>
                        </div>
                    </div>
                )}

                {/* Calorie Calculator */}
                {activeCalculator === 'calories' && (
                    <div>
                        <h3 className="text-xl font-semibold mb-6">Daily Calorie Calculator</h3>
                        <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Weight (kg)</label>
                                    <input
                                        type="number"
                                        value={calorieData.weight}
                                        onChange={(e) => setCalorieData({...calorieData, weight: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Height (cm)</label>
                                    <input
                                        type="number"
                                        value={calorieData.height}
                                        onChange={(e) => setCalorieData({...calorieData, height: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Age</label>
                                    <input
                                        type="number"
                                        value={calorieData.age}
                                        onChange={(e) => setCalorieData({...calorieData, age: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Gender</label>
                                    <select
                                        value={calorieData.gender}
                                        onChange={(e) => setCalorieData({...calorieData, gender: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    >
                                        <option value="male">Male</option>
                                        <option value="female">Female</option>
                                    </select>
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Activity Level</label>
                                <select
                                    value={calorieData.activity}
                                    onChange={(e) => setCalorieData({...calorieData, activity: e.target.value})}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                    <option value="sedentary">Sedentary</option>
                                    <option value="light">Light Activity</option>
                                    <option value="moderate">Moderate Activity</option>
                                    <option value="active">Very Active</option>
                                    <option value="very">Extremely Active</option>
                                </select>
                            </div>
                            <button
                                onClick={calculateCalories}
                                className="w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 transition-colors"
                            >
                                Calculate Calories
                            </button>
                        </div>
                    </div>
                )}

                {/* Results Display */}
                {results[activeCalculator] && (
                    <div className="mt-6 p-4 bg-green-50 rounded-md">
                        <h4 className="font-semibold text-green-800 mb-2">Result:</h4>
                        <p className="text-green-700 font-medium text-center text-lg">
                            {results[activeCalculator]}
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};

// Main App Component
const App = () => {
    const [currentPage, setCurrentPage] = useState('home');

    const renderPage = () => {
        switch (currentPage) {
            case 'home':
                return <Home setCurrentPage={setCurrentPage} />;
            case 'meal-planner':
                return <MealPlanner />;
            case 'workouts':
                return <Workouts />;
            case 'body-analyzer':
                return <BodyAnalyzer />;
            case 'calculator':
                return <Calculator />;
            default:
                return <Home setCurrentPage={setCurrentPage} />;
        }
    };

    return (
        <div className="min-h-screen bg-gray-100">
            <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
            <main className="pt-20 pb-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    {renderPage()}
                </div>
            </main>
        </div>
    );
};

// Render the app
ReactDOM.render(<App />, document.getElementById('root'));