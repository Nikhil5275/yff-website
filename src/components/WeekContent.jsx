import React from 'react';
import InteractiveElement from './InteractiveElements/InteractiveElement';

const WeekContent = ({ weekData, weekNumber }) => {
    if (!weekData) return null;

    return (
        <div className="space-y-8">
            {/* Week Header */}
            <div className="text-center py-8 bg-white rounded-lg shadow-sm">
                <h1 className="text-3xl font-bold text-gray-800 mb-2">
                    Week {weekNumber}: {weekData.title}
                </h1>
                <div className="flex flex-wrap justify-center gap-2 mt-4">
                    {weekData.topics.map((topic, index) => (
                        <span
                            key={index}
                            className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium"
                        >
                            {topic}
                        </span>
                    ))}
                </div>
            </div>

            {/* Main Content */}
            <div className="bg-white rounded-lg shadow-sm p-8">
                <div className="prose prose-lg max-w-none">
                    {weekData.content.split('\n\n').map((paragraph, index) => (
                        <p key={index} className="mb-6 text-gray-700 leading-relaxed">
                            {paragraph.split(/(\*\*.*?\*\*)/).map((part, partIndex) => {
                                if (part.startsWith('**') && part.endsWith('**')) {
                                    return <strong key={partIndex} className="font-semibold text-gray-800">{part.slice(2, -2)}</strong>;
                                }
                                return part;
                            })}
                        </p>
                    ))}
                </div>
            </div>

            {/* Activities Section */}
            <div className="bg-green-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-green-800 mb-4 flex items-center">
                    <span className="mr-2">🎯</span>
                    Activities & Discussion
                </h3>
                <div className="space-y-3">
                    {weekData.activities.map((activity, index) => (
                        <div key={index} className="flex items-start">
                            <span className="flex-shrink-0 w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-medium mr-3 mt-0.5">
                                {index + 1}
                            </span>
                            <p className="text-green-700">{activity}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Interactive Element */}
            <InteractiveElement weekNumber={weekNumber} />

            {/* Key Takeaway */}
            <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-r-lg">
                <h3 className="text-lg font-semibold text-green-800 mb-2 flex items-center">
                    <span className="mr-2">💡</span>
                    Key Takeaway
                </h3>
                <p className="text-green-700 font-medium">
                    {weekData.keyTakeaway}
                </p>
            </div>
        </div>
    );
};

export default WeekContent;
