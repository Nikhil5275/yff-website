import React from 'react';

const Sidebar = ({ currentWeek, completedWeeks, onWeekChange }) => {
    const weeks = Array.from({ length: 9 }, (_, i) => i + 1);

    return (
        <div className="fixed left-0 top-0 h-full w-64 bg-white shadow-lg z-10 lg:block hidden">
            <div className="p-4 lg:p-6">
                <h1 className="text-2xl font-bold text-gray-800 mb-2">
                    Youth Finance Focus
                </h1>
                <p className="text-sm text-gray-600 mb-6">
                    9-Week Financial Literacy Journey
                </p>

                <nav className="space-y-2">
                    {weeks.map((week) => {
                        const isCompleted = completedWeeks.has(week);
                        const isCurrent = currentWeek === week;

                        return (
                            <button
                                key={week}
                                onClick={() => onWeekChange(week)}
                                className={`w-full text-left p-3 rounded-lg transition-all duration-200 ${isCurrent
                                    ? 'bg-primary-500 text-white shadow-md'
                                    : isCompleted
                                        ? 'bg-green-100 text-green-800 hover:bg-green-200'
                                        : 'text-gray-600 hover:bg-gray-100 hover:text-gray-800'
                                    }`}
                            >
                                <div className="flex items-center justify-between">
                                    <div>
                                        <div className="font-medium">
                                            Week {week}
                                        </div>
                                        <div className="text-xs opacity-75">
                                            {getWeekTitle(week)}
                                        </div>
                                    </div>
                                    {isCompleted && (
                                        <span className="text-green-600">✓</span>
                                    )}
                                </div>
                            </button>
                        );
                    })}
                </nav>

                {/* Progress Summary */}
                <div className="mt-8 p-4 bg-gray-50 rounded-lg">
                    <h3 className="font-semibold text-gray-800 mb-2">Progress</h3>
                    <div className="flex items-center">
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                            <div
                                className="bg-green-500 h-2 rounded-full transition-all duration-300"
                                style={{ width: `${(completedWeeks.size / 9) * 100}%` }}
                            ></div>
                        </div>
                        <span className="ml-2 text-sm text-gray-600">
                            {completedWeeks.size}/9
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
};

const getWeekTitle = (weekNumber) => {
    const titles = {
        1: 'Introduction',
        2: 'Earning Money',
        3: 'Risk & Reward',
        4: 'Needs vs Wants',
        5: 'Taxes',
        6: 'Debt',
        7: 'Retirement',
        8: 'Budgeting',
        9: 'Review'
    };
    return titles[weekNumber] || '';
};

export default Sidebar;
