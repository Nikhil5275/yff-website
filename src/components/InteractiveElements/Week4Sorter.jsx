import React, { useState } from 'react';

const Week4Sorter = () => {
    const [items, setItems] = useState([
        { id: 1, name: 'Food', category: null, isNeed: true },
        { id: 2, name: 'New Video Game', category: null, isNeed: false },
        { id: 3, name: 'Rent', category: null, isNeed: true },
        { id: 4, name: 'Designer Shoes', category: null, isNeed: false },
        { id: 5, name: 'Transportation', category: null, isNeed: true },
        { id: 6, name: 'Streaming Subscription', category: null, isNeed: false },
        { id: 7, name: 'Medicine', category: null, isNeed: true },
        { id: 8, name: 'Concert Tickets', category: null, isNeed: false }
    ]);

    const [score, setScore] = useState(0);
    const [showResults, setShowResults] = useState(false);

    const handleItemClick = (itemId) => {
        const updatedItems = items.map(item => {
            if (item.id === itemId) {
                return { ...item, category: item.category === null ? 'needs' : item.category === 'needs' ? 'wants' : null };
            }
            return item;
        });
        setItems(updatedItems);
    };

    const checkAnswers = () => {
        let correct = 0;
        items.forEach(item => {
            if ((item.category === 'needs' && item.isNeed) ||
                (item.category === 'wants' && !item.isNeed)) {
                correct++;
            }
        });
        setScore(correct);
        setShowResults(true);
    };

    const resetGame = () => {
        setItems(items.map(item => ({ ...item, category: null })));
        setScore(0);
        setShowResults(false);
    };

    const needsItems = items.filter(item => item.category === 'needs');
    const wantsItems = items.filter(item => item.category === 'wants');
    const unassignedItems = items.filter(item => item.category === null);

    return (
        <div className="space-y-6">
            <p className="text-gray-700">
                Sort these items into "Needs" and "Wants"! Click on items to move them between categories.
            </p>

            <div className="grid md:grid-cols-3 gap-4">
                {/* Unassigned Items */}
                <div className="space-y-3">
                    <h4 className="font-semibold text-gray-800 text-center">Items to Sort</h4>
                    <div className="min-h-32 p-3 border-2 border-dashed border-gray-300 rounded-lg">
                        {unassignedItems.map(item => (
                            <button
                                key={item.id}
                                onClick={() => handleItemClick(item.id)}
                                className="w-full p-2 mb-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm transition-all interactive-element"
                            >
                                {item.name}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Needs Column */}
                <div className="space-y-3">
                    <h4 className="font-semibold text-green-800 text-center">✅ Needs</h4>
                    <div className="min-h-32 p-3 border-2 border-green-300 rounded-lg bg-green-50">
                        {needsItems.map(item => (
                            <button
                                key={item.id}
                                onClick={() => handleItemClick(item.id)}
                                className={`w-full p-2 mb-2 rounded-lg text-sm transition-all interactive-element ${item.isNeed ? 'bg-green-200 hover:bg-green-300' : 'bg-red-200 hover:bg-red-300'
                                    }`}
                            >
                                {item.name}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Wants Column */}
                <div className="space-y-3">
                    <h4 className="font-semibold text-blue-800 text-center">🎯 Wants</h4>
                    <div className="min-h-32 p-3 border-2 border-blue-300 rounded-lg bg-blue-50">
                        {wantsItems.map(item => (
                            <button
                                key={item.id}
                                onClick={() => handleItemClick(item.id)}
                                className={`w-full p-2 mb-2 rounded-lg text-sm transition-all interactive-element ${!item.isNeed ? 'bg-blue-200 hover:bg-blue-300' : 'bg-red-200 hover:bg-red-300'
                                    }`}
                            >
                                {item.name}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="text-center space-y-4">
                <button
                    onClick={checkAnswers}
                    disabled={unassignedItems.length > 0}
                    className={`px-6 py-3 rounded-lg font-medium transition-all ${unassignedItems.length > 0
                            ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                            : 'btn-primary bg-purple-500 hover:bg-purple-600 text-white'
                        }`}
                >
                    Check My Answers
                </button>

                {showResults && (
                    <div className="space-y-4">
                        <div className={`p-4 rounded-lg ${score >= 6 ? 'bg-green-50 border border-green-200' : 'bg-yellow-50 border border-yellow-200'
                            }`}>
                            <h5 className={`font-semibold mb-2 ${score >= 6 ? 'text-green-800' : 'text-yellow-800'
                                }`}>
                                {score >= 6 ? '🎉 Great job!' : '👍 Good effort!'}
                            </h5>
                            <p className={`${score >= 6 ? 'text-green-700' : 'text-yellow-700'
                                }`}>
                                You got {score} out of {items.length} correct!
                            </p>
                        </div>

                        <button
                            onClick={resetGame}
                            className="btn-primary bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg font-medium"
                        >
                            Try Again
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Week4Sorter;
