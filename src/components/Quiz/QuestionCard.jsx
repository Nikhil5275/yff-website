import React from 'react';

const QuestionCard = ({ question, selectedAnswer, onAnswerSelect }) => {
    const handleAnswerClick = (answerIndex) => {
        onAnswerSelect(question.id, answerIndex);
    };

    return (
        <div className="quiz-question bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-6">
                {question.question}
            </h3>

            <div className="space-y-3">
                {question.options.map((option, index) => {
                    const isSelected = selectedAnswer === index;
                    const isCorrect = index === question.correct;

                    return (
                        <button
                            key={index}
                            onClick={() => handleAnswerClick(index)}
                            className={`w-full p-4 text-left rounded-lg border transition-all interactive-element ${isSelected
                                    ? 'border-blue-500 bg-blue-50 text-blue-800'
                                    : 'border-gray-200 hover:border-blue-300 hover:bg-blue-50'
                                }`}
                        >
                            <div className="flex items-center">
                                <div className={`w-6 h-6 rounded-full border-2 mr-3 flex items-center justify-center ${isSelected
                                        ? 'border-blue-500 bg-blue-500'
                                        : 'border-gray-300'
                                    }`}>
                                    {isSelected && (
                                        <div className="w-2 h-2 bg-white rounded-full"></div>
                                    )}
                                </div>
                                <span className="font-medium">
                                    {String.fromCharCode(65 + index)}. {option}
                                </span>
                            </div>
                        </button>
                    );
                })}
            </div>
        </div>
    );
};

export default QuestionCard;
