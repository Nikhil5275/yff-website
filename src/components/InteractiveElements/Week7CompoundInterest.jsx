import React, { useState } from 'react';

const Week7CompoundInterest = () => {
    const [monthlySavings, setMonthlySavings] = useState(100);
    const [interestRate, setInterestRate] = useState(7);
    const [years, setYears] = useState(10);
    const [result, setResult] = useState(null);

    const calculateCompoundInterest = () => {
        const monthlyRate = interestRate / 100 / 12;
        const totalMonths = years * 12;
        const totalInvested = monthlySavings * totalMonths;

        // Future value of annuity formula
        const futureValue = monthlySavings * ((Math.pow(1 + monthlyRate, totalMonths) - 1) / monthlyRate);
        const totalInterest = futureValue - totalInvested;

        setResult({
            monthlySavings: monthlySavings,
            interestRate: interestRate,
            years: years,
            totalInvested: Math.round(totalInvested * 100) / 100,
            totalInterest: Math.round(totalInterest * 100) / 100,
            futureValue: Math.round(futureValue * 100) / 100
        });
    };

    return (
        <div className="space-y-6">
            <p className="text-gray-700">
                See the power of compound interest! Watch your savings grow over time.
            </p>

            <div className="bg-white p-6 rounded-lg border border-gray-200 space-y-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Monthly Savings: ${monthlySavings}
                    </label>
                    <input
                        type="range"
                        min="25"
                        max="500"
                        step="25"
                        value={monthlySavings}
                        onChange={(e) => setMonthlySavings(parseInt(e.target.value))}
                        className="w-full"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Annual Interest Rate: {interestRate}%
                    </label>
                    <input
                        type="range"
                        min="3"
                        max="12"
                        step="0.5"
                        value={interestRate}
                        onChange={(e) => setInterestRate(parseFloat(e.target.value))}
                        className="w-full"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Years: {years}
                    </label>
                    <input
                        type="range"
                        min="5"
                        max="40"
                        step="5"
                        value={years}
                        onChange={(e) => setYears(parseInt(e.target.value))}
                        className="w-full"
                    />
                </div>

                <button
                    onClick={calculateCompoundInterest}
                    className="w-full btn-primary bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg font-medium"
                >
                    Calculate Growth
                </button>

                {result && (
                    <div className="space-y-4">
                        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                            <h5 className="font-semibold text-green-800 mb-3">Compound Interest Results</h5>
                            <div className="space-y-2">
                                <div className="flex justify-between">
                                    <span className="text-green-700">Total Invested:</span>
                                    <span className="font-semibold text-green-800">${result.totalInvested}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-green-700">Interest Earned:</span>
                                    <span className="font-semibold text-green-800">+${result.totalInterest}</span>
                                </div>
                                <hr className="border-green-300" />
                                <div className="flex justify-between">
                                    <span className="text-green-700">Total Value:</span>
                                    <span className="font-semibold text-green-800 text-xl">${result.futureValue}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Week7CompoundInterest;
