import React, { useState, useEffect } from 'react';
import QuestionCard from './QuestionCard';

const QuizSection = ({ quizData, weekNumber, onComplete, onClose }) => {
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [answers, setAnswers] = useState({});
    const [showResults, setShowResults] = useState(false);
    const [score, setScore] = useState(0);

    const totalQuestions = quizData.length;

    const handleAnswerSelect = (questionId, answerIndex) => {
        setAnswers(prev => ({
            ...prev,
            [questionId]: answerIndex
        }));
    };

    const handleNext = () => {
        if (currentQuestion < totalQuestions - 1) {
            setCurrentQuestion(prev => prev + 1);
        } else {
            calculateScore();
            setShowResults(true);
        }
    };

    const handlePrevious = () => {
        if (currentQuestion > 0) {
            setCurrentQuestion(prev => prev - 1);
        }
    };

    const calculateScore = () => {
        let correct = 0;
        quizData.forEach(question => {
            if (answers[question.id] === question.correct) {
                correct++;
            }
        });
        setScore(correct);
        onComplete(correct, totalQuestions);
    };

    const handleRetake = () => {
        setCurrentQuestion(0);
        setAnswers({});
        setShowResults(false);
        setScore(0);
    };

    const handleClose = () => {
        onClose();
    };

    if (showResults) {
        const percentage = Math.round((score / totalQuestions) * 100);
        const passed = percentage >= 70;

        return (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                <div className="bg-white rounded-lg p-8 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
                    <div className="text-center space-y-6">
                        <div className={`text-6xl ${passed ? 'text-green-500' : 'text-yellow-500'}`}>
                            {passed ? '🎉' : '👍'}
                        </div>

                        <div>
                            <h2 className="text-2xl font-bold text-gray-800 mb-2">
                                {passed ? 'Great Job!' : 'Good Effort!'}
                            </h2>
                            <p className="text-gray-600">
                                You completed Week {weekNumber} quiz
                            </p>
                        </div>

                        <div className={`p-6 rounded-lg ${passed ? 'bg-green-50 border border-green-200' : 'bg-yellow-50 border border-yellow-200'
                            }`}>
                            <div className="text-4xl font-bold mb-2">
                                <span className={passed ? 'text-green-600' : 'text-yellow-600'}>
                                    {score}/{totalQuestions}
                                </span>
                            </div>
                            <div className={`text-lg font-semibold ${passed ? 'text-green-700' : 'text-yellow-700'
                                }`}>
                                {percentage}% Correct
                            </div>
                            <p className={`mt-2 ${passed ? 'text-green-600' : 'text-yellow-600'
                                }`}>
                                {passed
                                    ? 'You passed! You understand the key concepts.'
                                    : 'Keep studying! Review the material and try again.'
                                }
                            </p>
                        </div>

                        <div className="space-y-3">
                            <button
                                onClick={handleRetake}
                                className="w-full btn-primary bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-lg font-medium"
                            >
                                Retake Quiz
                            </button>
                            <button
                                onClick={handleClose}
                                className="w-full btn-primary bg-gray-500 hover:bg-gray-600 text-white py-3 rounded-lg font-medium"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-8 max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
                <div className="space-y-6">
                    {/* Quiz Header */}
                    <div className="text-center border-b border-gray-200 pb-4">
                        <h2 className="text-2xl font-bold text-gray-800 mb-2">
                            Week {weekNumber} Quiz
                        </h2>
                        <div className="flex justify-center items-center space-x-4">
                            <div className="text-sm text-gray-600">
                                Question {currentQuestion + 1} of {totalQuestions}
                            </div>
                            <div className="w-32 bg-gray-200 rounded-full h-2">
                                <div
                                    className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                                    style={{ width: `${((currentQuestion + 1) / totalQuestions) * 100}%` }}
                                ></div>
                            </div>
                        </div>
                    </div>

                    {/* Question Card */}
                    <QuestionCard
                        question={quizData[currentQuestion]}
                        selectedAnswer={answers[quizData[currentQuestion].id]}
                        onAnswerSelect={handleAnswerSelect}
                    />

                    {/* Navigation */}
                    <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                        <button
                            onClick={handlePrevious}
                            disabled={currentQuestion === 0}
                            className={`px-4 py-2 rounded-lg font-medium transition-all ${currentQuestion === 0
                                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                    : 'btn-primary bg-gray-500 hover:bg-gray-600 text-white'
                                }`}
                        >
                            Previous
                        </button>

                        <button
                            onClick={handleNext}
                            disabled={answers[quizData[currentQuestion].id] === undefined}
                            className={`px-6 py-2 rounded-lg font-medium transition-all ${answers[quizData[currentQuestion].id] === undefined
                                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                    : 'btn-primary bg-blue-500 hover:bg-blue-600 text-white'
                                }`}
                        >
                            {currentQuestion === totalQuestions - 1 ? 'Finish Quiz' : 'Next'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default QuizSection;
