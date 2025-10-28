import React, { useState } from 'react';

const Week2Calculator = () => {
    const [skill, setSkill] = useState('');
    const [hoursPerWeek, setHoursPerWeek] = useState(5);
    const [hourlyRate, setHourlyRate] = useState(10);
    const [result, setResult] = useState(null);

    const skills = [
        { name: 'Tutoring', rate: 15, description: 'Help younger students with homework' },
        { name: 'Pet Sitting', rate: 12, description: 'Take care of pets while owners are away' },
        { name: 'Lawn Care', rate: 20, description: 'Mow lawns and yard maintenance' },
        { name: 'Graphic Design', rate: 25, description: 'Create logos, flyers, or digital art' },
        { name: 'Video Editing', rate: 30, description: 'Edit videos for social media or events' },
        { name: 'Photography', rate: 35, description: 'Take photos at events or portraits' }
    ];

    const calculateEarnings = () => {
        const weeklyEarnings = hoursPerWeek * hourlyRate;
        const monthlyEarnings = weeklyEarnings * 4;
        const yearlyEarnings = monthlyEarnings * 12;

        setResult({
            weekly: weeklyEarnings,
            monthly: monthlyEarnings,
            yearly: yearlyEarnings
        });
    };

    const handleSkillSelect = (selectedSkill) => {
        setSkill(selectedSkill.name);
        setHourlyRate(selectedSkill.rate);
    };

    return (
        <div className="space-y-6">
            <p className="text-gray-700">
                Calculate how much you could earn with different skills! Choose a skill and see your earning potential.
            </p>

            <div className="grid md:grid-cols-2 gap-6">
                {/* Skill Selection */}
                <div className="space-y-4">
                    <h4 className="font-semibold text-gray-800">Choose a skill:</h4>
                    <div className="grid grid-cols-1 gap-2">
                        {skills.map((skillOption) => (
                            <button
                                key={skillOption.name}
                                onClick={() => handleSkillSelect(skillOption)}
                                className={`p-3 text-left rounded-lg border transition-all interactive-element ${skill === skillOption.name
                                        ? 'border-green-500 bg-green-50'
                                        : 'border-gray-200 hover:border-purple-300 hover:bg-purple-50'
                                    }`}
                            >
                                <div className="font-medium text-gray-800">{skillOption.name}</div>
                                <div className="text-sm text-gray-600">{skillOption.description}</div>
                                <div className="text-sm font-medium text-green-600">${skillOption.rate}/hour</div>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Calculator */}
                <div className="space-y-4">
                    <h4 className="font-semibold text-gray-800">Calculate Your Earnings:</h4>

                    <div className="bg-white p-4 rounded-lg border border-gray-200 space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Hours per week:
                            </label>
                            <input
                                type="range"
                                min="1"
                                max="20"
                                value={hoursPerWeek}
                                onChange={(e) => setHoursPerWeek(parseInt(e.target.value))}
                                className="w-full"
                            />
                            <div className="text-center text-sm text-gray-600 mt-1">
                                {hoursPerWeek} hours
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Hourly rate: ${hourlyRate}
                            </label>
                            <input
                                type="range"
                                min="5"
                                max="50"
                                value={hourlyRate}
                                onChange={(e) => setHourlyRate(parseInt(e.target.value))}
                                className="w-full"
                            />
                        </div>

                        <button
                            onClick={calculateEarnings}
                            className="w-full btn-primary bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg font-medium"
                        >
                            Calculate Earnings
                        </button>
                    </div>

                    {/* Results */}
                    {result && (
                        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                            <h5 className="font-semibold text-green-800 mb-3">Your Earning Potential:</h5>
                            <div className="space-y-2">
                                <div className="flex justify-between">
                                    <span className="text-green-700">Weekly:</span>
                                    <span className="font-semibold text-green-800">${result.weekly}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-green-700">Monthly:</span>
                                    <span className="font-semibold text-green-800">${result.monthly}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-green-700">Yearly:</span>
                                    <span className="font-semibold text-green-800">${result.yearly}</span>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Week2Calculator;
