import React, { useState } from 'react';

const MobileNavigation = ({ currentWeek, completedWeeks, onWeekChange }) => {
    const [isOpen, setIsOpen] = useState(false);
    const weeks = Array.from({ length: 9 }, (_, i) => i + 1);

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

    return (
        <>
            {/* Mobile Header */}
            <div className="lg:hidden bg-white shadow-sm border-b border-gray-200 p-4">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-lg font-bold text-gray-800">
                            Youth Finance Focus
                        </h1>
                        <p className="text-sm text-gray-600">
                            Week {currentWeek}: {getWeekTitle(currentWeek)}
                        </p>
                    </div>
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            {isOpen && (
                <div className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-50">
                    <div className="bg-white h-full w-80 shadow-lg">
                        <div className="p-4">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-xl font-bold text-gray-800">
                                    Course Navigation
                                </h2>
                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
                                >
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>

                            <nav className="space-y-2">
                                {weeks.map((week) => {
                                    const isCompleted = completedWeeks.has(week);
                                    const isCurrent = currentWeek === week;

                                    return (
                                        <button
                                            key={week}
                                            onClick={() => {
                                                onWeekChange(week);
                                                setIsOpen(false);
                                            }}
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
                </div>
            )}
        </>
    );
};

export default MobileNavigation;
