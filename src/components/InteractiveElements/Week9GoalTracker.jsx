import React, { useState } from 'react';

const Week9GoalTracker = () => {
    const [goals, setGoals] = useState([
        { id: 1, name: 'Emergency Fund', target: 1000, current: 0, priority: 'high' },
        { id: 2, name: 'College Savings', target: 5000, current: 0, priority: 'medium' },
        { id: 3, name: 'New Laptop', target: 800, current: 0, priority: 'low' }
    ]);
    const [selectedGoal, setSelectedGoal] = useState(null);
    const [contribution, setContribution] = useState(50);

    const addContribution = () => {
        if (!selectedGoal) return;

        setGoals(prevGoals =>
            prevGoals.map(goal =>
                goal.id === selectedGoal.id
                    ? { ...goal, current: Math.min(goal.current + contribution, goal.target) }
                    : goal
            )
        );
    };

    const resetGoal = (goalId) => {
        setGoals(prevGoals =>
            prevGoals.map(goal =>
                goal.id === goalId
                    ? { ...goal, current: 0 }
                    : goal
            )
        );
    };

    const getPriorityColor = (priority) => {
        switch (priority) {
            case 'high': return 'text-red-600 bg-red-100';
            case 'medium': return 'text-yellow-600 bg-yellow-100';
            case 'low': return 'text-green-600 bg-green-100';
            default: return 'text-gray-600 bg-gray-100';
        }
    };

    return (
        <div className="space-y-6">
            <p className="text-gray-700">
                Track your financial goals! Add contributions and see your progress.
            </p>

            <div className="space-y-4">
                {goals.map(goal => {
                    const progress = (goal.current / goal.target) * 100;
                    const isComplete = goal.current >= goal.target;

                    return (
                        <div key={goal.id} className="bg-white p-4 rounded-lg border border-gray-200">
                            <div className="flex justify-between items-center mb-2">
                                <h4 className="font-semibold text-gray-800">{goal.name}</h4>
                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(goal.priority)}`}>
                                    {goal.priority.toUpperCase()}
                                </span>
                            </div>

                            <div className="mb-2">
                                <div className="flex justify-between text-sm text-gray-600 mb-1">
                                    <span>${goal.current}</span>
                                    <span>${goal.target}</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                    <div
                                        className={`h-2 rounded-full transition-all duration-300 ${isComplete ? 'bg-green-500' : 'bg-blue-500'
                                            }`}
                                        style={{ width: `${Math.min(progress, 100)}%` }}
                                    ></div>
                                </div>
                            </div>

                            <div className="flex justify-between items-center">
                                <span className={`text-sm font-medium ${isComplete ? 'text-green-600' : 'text-gray-600'
                                    }`}>
                                    {isComplete ? '🎉 Complete!' : `${Math.round(progress)}% Complete`}
                                </span>
                                <button
                                    onClick={() => resetGoal(goal.id)}
                                    className="text-xs text-gray-500 hover:text-gray-700"
                                >
                                    Reset
                                </button>
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="bg-white p-4 rounded-lg border border-gray-200">
                <h4 className="font-semibold text-gray-800 mb-3">Add Contribution</h4>
                <div className="space-y-3">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Select Goal:
                        </label>
                        <select
                            value={selectedGoal?.id || ''}
                            onChange={(e) => {
                                const goal = goals.find(g => g.id === parseInt(e.target.value));
                                setSelectedGoal(goal);
                            }}
                            className="w-full p-2 border border-gray-300 rounded-lg"
                        >
                            <option value="">Choose a goal...</option>
                            {goals.map(goal => (
                                <option key={goal.id} value={goal.id}>
                                    {goal.name} (${goal.current}/${goal.target})
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Contribution Amount: ${contribution}
                        </label>
                        <input
                            type="range"
                            min="10"
                            max="200"
                            step="10"
                            value={contribution}
                            onChange={(e) => setContribution(parseInt(e.target.value))}
                            className="w-full"
                        />
                    </div>

                    <button
                        onClick={addContribution}
                        disabled={!selectedGoal}
                        className={`w-full py-2 rounded-lg font-medium transition-all ${selectedGoal
                                ? 'btn-primary bg-green-500 hover:bg-green-600 text-white'
                                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                            }`}
                    >
                        Add Contribution
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Week9GoalTracker;
