import React from 'react';
import { useUser } from '@clerk/clerk-react';

const UserProfile = ({ userProgress, completedWeeks }) => {
    const { user } = useUser();

    const totalWeeks = 9;
    const completedCount = completedWeeks.size;
    const completionPercentage = Math.round((completedCount / totalWeeks) * 100);

    // Calculate average quiz score
    const quizScores = Object.values(userProgress).filter(progress => progress.quizScore);
    const averageScore = quizScores.length > 0
        ? Math.round(quizScores.reduce((sum, progress) => sum + (progress.quizScore / progress.totalQuestions), 0) / quizScores.length * 100)
        : 0;

    return (
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
            <div className="flex items-center space-x-4 mb-6">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-2xl font-bold text-green-600">
                        {user?.firstName?.charAt(0) || 'S'}
                    </span>
                </div>
                <div>
                    <h2 className="text-2xl font-bold text-gray-800">
                        {user?.firstName || 'Student'}'s Progress
                    </h2>
                    <p className="text-gray-600">
                        {user?.emailAddresses?.[0]?.emailAddress || 'student@example.com'}
                    </p>
                </div>
            </div>

            {/* Progress Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div className="bg-green-50 rounded-lg p-4 text-center">
                    <div className="text-3xl font-bold text-green-600 mb-2">
                        {completedCount}/{totalWeeks}
                    </div>
                    <div className="text-sm text-green-700">Weeks Completed</div>
                </div>

                <div className="bg-blue-50 rounded-lg p-4 text-center">
                    <div className="text-3xl font-bold text-blue-600 mb-2">
                        {completionPercentage}%
                    </div>
                    <div className="text-sm text-blue-700">Course Progress</div>
                </div>

                <div className="bg-purple-50 rounded-lg p-4 text-center">
                    <div className="text-3xl font-bold text-purple-600 mb-2">
                        {averageScore}%
                    </div>
                    <div className="text-sm text-purple-700">Average Quiz Score</div>
                </div>
            </div>

            {/* Detailed Progress */}
            <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Quiz Results</h3>
                {Object.keys(userProgress).length > 0 ? (
                    <div className="space-y-3">
                        {Object.entries(userProgress)
                            .sort(([a], [b]) => parseInt(a) - parseInt(b))
                            .map(([week, progress]) => (
                                <div key={week} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                    <div className="flex items-center space-x-3">
                                        <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                                            <span className="text-sm font-bold text-green-600">{week}</span>
                                        </div>
                                        <div>
                                            <div className="font-medium text-gray-800">Week {week}</div>
                                            <div className="text-sm text-gray-600">
                                                Completed: {new Date(progress.completedAt).toLocaleDateString()}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="font-semibold text-gray-800">
                                            {progress.quizScore}/{progress.totalQuestions}
                                        </div>
                                        <div className="text-sm text-gray-600">
                                            {Math.round((progress.quizScore / progress.totalQuestions) * 100)}%
                                        </div>
                                    </div>
                                </div>
                            ))}
                    </div>
                ) : (
                    <div className="text-center py-8 text-gray-500">
                        <p>No quiz results yet. Complete some weeks to see your progress!</p>
                    </div>
                )}
            </div>

            {/* Achievement Badges */}
            <div className="mt-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Achievements</h3>
                <div className="flex flex-wrap gap-3">
                    {completedCount >= 1 && (
                        <div className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-medium">
                            🎯 First Week Complete
                        </div>
                    )}
                    {completedCount >= 3 && (
                        <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                            📚 Getting Started
                        </div>
                    )}
                    {completedCount >= 5 && (
                        <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                            💪 Halfway There
                        </div>
                    )}
                    {completedCount >= 7 && (
                        <div className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">
                            🚀 Almost Done
                        </div>
                    )}
                    {completedCount >= 9 && (
                        <div className="bg-gold-100 text-gold-800 px-3 py-1 rounded-full text-sm font-medium">
                            🏆 Course Complete
                        </div>
                    )}
                    {averageScore >= 90 && (
                        <div className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-medium">
                            🧠 Quiz Master
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default UserProfile;
