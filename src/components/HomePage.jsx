import React from 'react';
import UserProfile from './UserProfile';

const HomePage = ({ completedWeeks, onWeekChange, userProgress = {} }) => {
    const weeks = Array.from({ length: 9 }, (_, i) => i + 1);

    const getWeekTitle = (weekNumber) => {
        const titles = {
            1: 'Introduction to Finance',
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

    const getWeekDescription = (weekNumber) => {
        const descriptions = {
            1: 'Learn how money shapes our everyday choices and why financial literacy matters.',
            2: 'Discover different ways to earn income and turn your skills into cash.',
            3: 'Understand the balance between financial safety and potential rewards.',
            4: 'Master the art of spending wisely by distinguishing needs from wants.',
            5: 'Explore where your money goes and how taxes fund our communities.',
            6: 'Learn about borrowing responsibly and the difference between good and bad debt.',
            7: 'Plan for your future with compound interest and retirement savings.',
            8: 'Create your personal money map with budgeting skills.',
            9: 'Review all concepts and build your comprehensive financial plan.'
        };
        return descriptions[weekNumber] || '';
    };

    const getWeekIcon = (weekNumber) => {
        const icons = {
            1: '🎯',
            2: '💼',
            3: '⚖️',
            4: '🛒',
            5: '🏛️',
            6: '📊',
            7: '🌱',
            8: '📋',
            9: '🎓'
        };
        return icons[weekNumber] || '📚';
    };

    return (
        <div className="min-h-screen bg-green-50">
            {/* Header */}
            <div className="bg-white shadow-sm">
                <div className="max-w-6xl mx-auto px-4 py-8">
                    <div className="text-center">
                        <h1 className="text-4xl font-bold text-gray-800 mb-4">
                            Youth Finance Focus
                        </h1>
                        <p className="text-xl text-gray-600 mb-2">
                            9-Week Financial Literacy Journey
                        </p>
                        <p className="text-gray-500">
                            Master essential money skills through interactive lessons and activities
                        </p>
                    </div>
                </div>
            </div>

            {/* User Profile */}
            <UserProfile userProgress={userProgress} completedWeeks={completedWeeks} />

            {/* Progress Overview */}
            <div className="max-w-6xl mx-auto px-4 py-8">
                <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
                    <h2 className="text-2xl font-semibold text-gray-800 mb-4">Your Progress</h2>
                    <div className="flex items-center space-x-4">
                        <div className="flex-1 bg-gray-200 rounded-full h-4">
                            <div
                                className="bg-green-500 h-4 rounded-full transition-all duration-300"
                                style={{ width: `${(completedWeeks.size / 9) * 100}%` }}
                            ></div>
                        </div>
                        <div className="text-lg font-semibold text-gray-700">
                            {completedWeeks.size} of 9 weeks completed
                        </div>
                    </div>
                </div>

                {/* Week Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {weeks.map((week) => {
                        const isCompleted = completedWeeks.has(week);
                        const weekProgress = userProgress[week];
                        const quizScore = weekProgress?.quizScore;
                        const totalQuestions = weekProgress?.totalQuestions;

                        return (
                            <div
                                key={week}
                                onClick={() => onWeekChange(week)}
                                className={`bg-white rounded-lg shadow-sm p-6 cursor-pointer transition-all duration-200 hover:shadow-lg hover:scale-105 interactive-element ${isCompleted ? 'border-l-4 border-green-500' : 'border-l-4 border-gray-200'
                                    }`}
                            >
                                <div className="flex items-center justify-between mb-4">
                                    <div className="text-3xl">{getWeekIcon(week)}</div>
                                    {isCompleted && (
                                        <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                                            ✓ Completed
                                        </div>
                                    )}
                                </div>

                                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                                    Week {week}
                                </h3>

                                <h4 className="text-lg font-medium text-gray-700 mb-3">
                                    {getWeekTitle(week)}
                                </h4>

                                <p className="text-gray-600 text-sm leading-relaxed">
                                    {getWeekDescription(week)}
                                </p>

                                {/* Quiz Score Display */}
                                {weekProgress && (
                                    <div className="mt-3 p-2 bg-blue-50 rounded-lg">
                                        <div className="text-sm text-blue-800">
                                            <strong>Quiz Score:</strong> {quizScore}/{totalQuestions}
                                            ({Math.round((quizScore / totalQuestions) * 100)}%)
                                        </div>
                                        {weekProgress.completedAt && (
                                            <div className="text-xs text-blue-600 mt-1">
                                                Completed: {new Date(weekProgress.completedAt).toLocaleDateString()}
                                            </div>
                                        )}
                                    </div>
                                )}

                                <div className="mt-4 pt-4 border-t border-gray-100">
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm text-gray-500">
                                            {isCompleted ? 'Review content' : 'Start learning'}
                                        </span>
                                        <div className="text-green-500">
                                            →
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Call to Action */}
                <div className="mt-12 text-center">
                    <div className="bg-gradient-to-r from-green-100 to-green-200 rounded-lg p-8">
                        <h3 className="text-2xl font-semibold text-green-800 mb-4">
                            Ready to Start Your Financial Journey?
                        </h3>
                        <p className="text-green-700 mb-6">
                            Begin with Week 1 to learn the fundamentals of personal finance, or jump to any week that interests you most.
                        </p>
                        <button
                            onClick={() => onWeekChange(1)}
                            className="btn-primary bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-lg font-medium text-lg"
                        >
                            Start with Week 1
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HomePage;
