import React, { useState } from 'react';

const Week5TaxCalculator = () => {
    const [income, setIncome] = useState(100);
    const [result, setResult] = useState(null);

    const calculateTaxes = () => {
        const incomeTax = income * 0.15; // 15% income tax
        const socialSecurity = income * 0.062; // 6.2% social security
        const medicare = income * 0.0145; // 1.45% medicare
        const totalTaxes = incomeTax + socialSecurity + medicare;
        const takeHome = income - totalTaxes;

        setResult({
            grossIncome: income,
            incomeTax: Math.round(incomeTax * 100) / 100,
            socialSecurity: Math.round(socialSecurity * 100) / 100,
            medicare: Math.round(medicare * 100) / 100,
            totalTaxes: Math.round(totalTaxes * 100) / 100,
            takeHome: Math.round(takeHome * 100) / 100
        });
    };

    return (
        <div className="space-y-6">
            <p className="text-gray-700">
                See how taxes affect your paycheck! Enter an amount and see where your money goes.
            </p>

            <div className="bg-white p-6 rounded-lg border border-gray-200 space-y-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Gross Income: ${income}
                    </label>
                    <input
                        type="range"
                        min="50"
                        max="2000"
                        step="50"
                        value={income}
                        onChange={(e) => setIncome(parseInt(e.target.value))}
                        className="w-full"
                    />
                </div>

                <button
                    onClick={calculateTaxes}
                    className="w-full btn-primary bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg font-medium"
                >
                    Calculate Taxes
                </button>

                {result && (
                    <div className="space-y-4">
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                            <h5 className="font-semibold text-blue-800 mb-3">Tax Breakdown</h5>
                            <div className="space-y-2">
                                <div className="flex justify-between">
                                    <span className="text-blue-700">Income Tax (15%):</span>
                                    <span className="font-semibold text-blue-800">-${result.incomeTax}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-blue-700">Social Security (6.2%):</span>
                                    <span className="font-semibold text-blue-800">-${result.socialSecurity}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-blue-700">Medicare (1.45%):</span>
                                    <span className="font-semibold text-blue-800">-${result.medicare}</span>
                                </div>
                                <hr className="border-blue-300" />
                                <div className="flex justify-between">
                                    <span className="text-blue-700">Total Taxes:</span>
                                    <span className="font-semibold text-blue-800">-${result.totalTaxes}</span>
                                </div>
                            </div>
                        </div>

                        <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
                            <h5 className="font-semibold text-green-800 mb-2">Take Home Pay</h5>
                            <div className="text-3xl font-bold text-green-600">${result.takeHome}</div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Week5TaxCalculator;
