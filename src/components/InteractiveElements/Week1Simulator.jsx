import React, { useState } from 'react';

const Week1Simulator = () => {
    const [scenario, setScenario] = useState(null);
    const [decision, setDecision] = useState(null);
    const [result, setResult] = useState(null);

    const scenarios = [
        {
            id: 1,
            title: "Lunch Money Decision",
            description: "You have $10 for lunch. You can buy a $3 sandwich and save $7, or buy a $8 meal and save $2.",
            options: [
                { text: "Buy sandwich, save $7", impact: "Good choice! You're prioritizing savings over immediate wants." },
                { text: "Buy expensive meal, save $2", impact: "This choice prioritizes immediate satisfaction over savings." }
            ]
        },
        {
            id: 2,
            title: "Allowance Spending",
            description: "You get $20 allowance. You want new headphones ($25) but also need to save for a school trip ($50).",
            options: [
                { text: "Save the $20 toward the trip", impact: "Smart! You're working toward a bigger goal and avoiding debt." },
                { text: "Borrow $5 to buy headphones now", impact: "This creates debt and delays your savings goal." }
            ]
        },
        {
            id: 3,
            title: "Gift Money Choice",
            description: "You received $50 as a gift. You could spend it all on games, or invest half in a savings account.",
            options: [
                { text: "Spend all on games", impact: "Immediate fun, but no long-term benefit." },
                { text: "Spend $25 on games, save $25", impact: "Great balance! You get some fun now and build for the future." }
            ]
        }
    ];

    const handleScenarioSelect = (scenarioId) => {
        setScenario(scenarios.find(s => s.id === scenarioId));
        setDecision(null);
        setResult(null);
    };

    const handleDecisionSelect = (optionIndex) => {
        setDecision(optionIndex);
        setResult(scenario.options[optionIndex].impact);
    };

    const resetSimulator = () => {
        setScenario(null);
        setDecision(null);
        setResult(null);
    };

    return (
        <div className="space-y-6">
            <p className="text-gray-700">
                Practice making financial decisions! Choose a scenario and see how your choices impact your financial future.
            </p>

            {!scenario ? (
                <div className="space-y-3">
                    <h4 className="font-semibold text-gray-800">Choose a scenario:</h4>
                    {scenarios.map((scenario) => (
                        <button
                            key={scenario.id}
                            onClick={() => handleScenarioSelect(scenario.id)}
                            className="w-full p-4 text-left bg-white rounded-lg border border-gray-200 hover:border-purple-300 hover:bg-purple-50 transition-all interactive-element"
                        >
                            <div className="font-medium text-gray-800">{scenario.title}</div>
                            <div className="text-sm text-gray-600 mt-1">{scenario.description}</div>
                        </button>
                    ))}
                </div>
            ) : (
                <div className="space-y-4">
                    <div className="bg-white p-4 rounded-lg border border-gray-200">
                        <h4 className="font-semibold text-gray-800 mb-2">{scenario.title}</h4>
                        <p className="text-gray-700">{scenario.description}</p>
                    </div>

                    {decision === null ? (
                        <div className="space-y-2">
                            <h5 className="font-medium text-gray-800">What would you choose?</h5>
                            {scenario.options.map((option, index) => (
                                <button
                                    key={index}
                                    onClick={() => handleDecisionSelect(index)}
                                    className="w-full p-3 text-left bg-white rounded-lg border border-gray-200 hover:border-green-300 hover:bg-green-50 transition-all interactive-element"
                                >
                                    {option.text}
                                </button>
                            ))}
                        </div>
                    ) : (
                        <div className="space-y-4">
                            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                                <h5 className="font-semibold text-green-800 mb-2">Your Choice:</h5>
                                <p className="text-green-700">{scenario.options[decision].text}</p>
                            </div>

                            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                                <h5 className="font-semibold text-blue-800 mb-2">Impact:</h5>
                                <p className="text-blue-700">{result}</p>
                            </div>

                            <button
                                onClick={resetSimulator}
                                className="btn-primary bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg font-medium"
                            >
                                Try Another Scenario
                            </button>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default Week1Simulator;
