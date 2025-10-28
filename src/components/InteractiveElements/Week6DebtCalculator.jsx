import React, { useState } from 'react';

const Week6DebtCalculator = () => {
    const [principal, setPrincipal] = useState(100);
    const [interestRate, setInterestRate] = useState(10);
    const [timePeriod, setTimePeriod] = useState(12);
    const [result, setResult] = useState(null);

    const calculateDebt = () => {
        const monthlyRate = interestRate / 100 / 12;
        const totalInterest = principal * monthlyRate * timePeriod;
        const totalOwed = principal + totalInterest;

        setResult({
            principal: principal,
            interestRate: interestRate,
            timePeriod: timePeriod,
            totalInterest: Math.round(totalInterest * 100) / 100,
            totalOwed: Math.round(totalOwed * 100) / 100
        });
    };

    return (
        <div className="space-y-6">
            <p className="text-gray-700">
                See how interest adds up over time! Calculate the true cost of borrowing money.
            </p>

            <div className="bg-white p-6 rounded-lg border border-gray-200 space-y-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Amount Borrowed: ${principal}
                    </label>
                    <input
                        type="range"
                        min="50"
                        max="5000"
                        step="50"
                        value={principal}
                        onChange={(e) => setPrincipal(parseInt(e.target.value))}
                        className="w-full"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Interest Rate: {interestRate}%
                    </label>
                    <input
                        type="range"
                        min="5"
                        max="30"
                        step="1"
                        value={interestRate}
                        onChange={(e) => setInterestRate(parseInt(e.target.value))}
                        className="w-full"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Time Period: {timePeriod} months
                    </label>
                    <input
                        type="range"
                        min="1"
                        max="60"
                        step="1"
                        value={timePeriod}
                        onChange={(e) => setTimePeriod(parseInt(e.target.value))}
                        className="w-full"
                    />
                </div>

                <button
                    onClick={calculateDebt}
                    className="w-full btn-primary bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg font-medium"
                >
                    Calculate Total Cost
                </button>

                {result && (
                    <div className="space-y-4">
                        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                            <h5 className="font-semibold text-red-800 mb-3">Debt Breakdown</h5>
                            <div className="space-y-2">
                                <div className="flex justify-between">
                                    <span className="text-red-700">Amount Borrowed:</span>
                                    <span className="font-semibold text-red-800">${result.principal}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-red-700">Interest ({result.interestRate}%):</span>
                                    <span className="font-semibold text-red-800">+${result.totalInterest}</span>
                                </div>
                                <hr className="border-red-300" />
                                <div className="flex justify-between">
                                    <span className="text-red-700">Total Owed:</span>
                                    <span className="font-semibold text-red-800">${result.totalOwed}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Week6DebtCalculator;
