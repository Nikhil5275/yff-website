import React, { useState } from 'react';

const Week3RiskSlider = () => {
    const [riskLevel, setRiskLevel] = useState(50);
    const [investment, setInvestment] = useState(100);
    const [result, setResult] = useState(null);

    const calculateResult = () => {
        const riskMultiplier = riskLevel / 100;
        const potentialGain = investment * riskMultiplier * 2;
        const potentialLoss = investment * riskMultiplier;

        setResult({
            potentialGain: Math.round(potentialGain),
            potentialLoss: Math.round(potentialLoss),
            riskLevel: riskLevel
        });
    };

    return (
        <div className="space-y-6">
            <p className="text-gray-700">
                Adjust the risk level and see how it affects potential gains and losses!
            </p>

            <div className="bg-white p-6 rounded-lg border border-gray-200 space-y-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Investment Amount: ${investment}
                    </label>
                    <input
                        type="range"
                        min="50"
                        max="1000"
                        step="50"
                        value={investment}
                        onChange={(e) => setInvestment(parseInt(e.target.value))}
                        className="w-full"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Risk Level: {riskLevel}%
                    </label>
                    <input
                        type="range"
                        min="10"
                        max="90"
                        step="10"
                        value={riskLevel}
                        onChange={(e) => setRiskLevel(parseInt(e.target.value))}
                        className="w-full"
                    />
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                        <span>Low Risk</span>
                        <span>High Risk</span>
                    </div>
                </div>

                <button
                    onClick={calculateResult}
                    className="w-full btn-primary bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg font-medium"
                >
                    Calculate Risk vs Reward
                </button>

                {result && (
                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
                            <h5 className="font-semibold text-green-800 mb-2">Potential Gain</h5>
                            <div className="text-2xl font-bold text-green-600">+${result.potentialGain}</div>
                        </div>
                        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-center">
                            <h5 className="font-semibold text-red-800 mb-2">Potential Loss</h5>
                            <div className="text-2xl font-bold text-red-600">-${result.potentialLoss}</div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Week3RiskSlider;
