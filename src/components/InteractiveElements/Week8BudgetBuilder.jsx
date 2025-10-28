import React, { useState } from 'react';

const Week8BudgetBuilder = () => {
    const [income, setIncome] = useState(2000);
    const [expenses, setExpenses] = useState({
        housing: 600,
        food: 300,
        transportation: 200,
        entertainment: 150,
        savings: 200,
        other: 100
    });
    const [result, setResult] = useState(null);

    const calculateBudget = () => {
        const totalExpenses = Object.values(expenses).reduce((sum, amount) => sum + amount, 0);
        const remaining = income - totalExpenses;

        setResult({
            income: income,
            totalExpenses: totalExpenses,
            remaining: remaining,
            isBalanced: remaining >= 0
        });
    };

    const updateExpense = (category, value) => {
        setExpenses(prev => ({
            ...prev,
            [category]: parseInt(value) || 0
        }));
    };

    return (
        <div className="space-y-6">
            <p className="text-gray-700">
                Build your monthly budget! Adjust income and expenses to see if you're balanced.
            </p>

            <div className="bg-white p-6 rounded-lg border border-gray-200 space-y-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Monthly Income: ${income}
                    </label>
                    <input
                        type="range"
                        min="1000"
                        max="5000"
                        step="100"
                        value={income}
                        onChange={(e) => setIncome(parseInt(e.target.value))}
                        className="w-full"
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    {Object.entries(expenses).map(([category, amount]) => (
                        <div key={category}>
                            <label className="block text-sm font-medium text-gray-700 mb-2 capitalize">
                                {category}: ${amount}
                            </label>
                            <input
                                type="range"
                                min="0"
                                max="1000"
                                step="25"
                                value={amount}
                                onChange={(e) => updateExpense(category, e.target.value)}
                                className="w-full"
                            />
                        </div>
                    ))}
                </div>

                <button
                    onClick={calculateBudget}
                    className="w-full btn-primary bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg font-medium"
                >
                    Calculate Budget
                </button>

                {result && (
                    <div className={`border rounded-lg p-4 ${result.isBalanced
                            ? 'bg-green-50 border-green-200'
                            : 'bg-red-50 border-red-200'
                        }`}>
                        <h5 className={`font-semibold mb-3 ${result.isBalanced ? 'text-green-800' : 'text-red-800'
                            }`}>
                            {result.isBalanced ? '✅ Balanced Budget!' : '⚠️ Over Budget!'}
                        </h5>
                        <div className="space-y-2">
                            <div className="flex justify-between">
                                <span className={result.isBalanced ? 'text-green-700' : 'text-red-700'}>
                                    Income:
                                </span>
                                <span className={`font-semibold ${result.isBalanced ? 'text-green-800' : 'text-red-800'}`}>
                                    ${result.income}
                                </span>
                            </div>
                            <div className="flex justify-between">
                                <span className={result.isBalanced ? 'text-green-700' : 'text-red-700'}>
                                    Total Expenses:
                                </span>
                                <span className={`font-semibold ${result.isBalanced ? 'text-green-800' : 'text-red-800'}`}>
                                    ${result.totalExpenses}
                                </span>
                            </div>
                            <hr className={result.isBalanced ? 'border-green-300' : 'border-red-300'} />
                            <div className="flex justify-between">
                                <span className={result.isBalanced ? 'text-green-700' : 'text-red-700'}>
                                    {result.isBalanced ? 'Remaining:' : 'Over by:'}
                                </span>
                                <span className={`font-semibold text-xl ${result.isBalanced ? 'text-green-800' : 'text-red-800'}`}>
                                    ${Math.abs(result.remaining)}
                                </span>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Week8BudgetBuilder;
