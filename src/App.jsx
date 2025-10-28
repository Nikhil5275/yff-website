import React, { useState, useEffect } from 'react';
import { ClerkProvider, SignedIn, SignedOut, SignInButton, UserButton, useUser } from '@clerk/clerk-react';
import HomePage from './components/HomePage';
import WeekContent from './components/WeekContent';
import QuizSection from './components/Quiz/QuizSection';
import { weekContent } from './data/weekContent';
import { quizData } from './data/quizData';

// You'll need to get this from your Clerk dashboard
const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY || 'pk_test_demo_key';

if (!PUBLISHABLE_KEY) {
    console.warn("Missing Clerk Publishable Key - Authentication will not work");
}

function AppContent() {
    const { user } = useUser();
    const [currentWeek, setCurrentWeek] = useState(null);
    const [completedWeeks, setCompletedWeeks] = useState(new Set());
    const [quizUnlocked, setQuizUnlocked] = useState(false);
    const [showQuiz, setShowQuiz] = useState(false);
    const [userProgress, setUserProgress] = useState({});

    // Load user progress from Clerk user metadata
    useEffect(() => {
        if (user) {
            const progress = user.publicMetadata?.progress || {};
            setUserProgress(progress);

            // Convert progress object to completed weeks Set
            const completed = new Set();
            Object.keys(progress).forEach(week => {
                if (progress[week]?.completed) {
                    completed.add(parseInt(week));
                }
            });
            setCompletedWeeks(completed);
        }
    }, [user]);

    // Save progress to Clerk user metadata
    const saveProgress = async (weekNumber, quizScore, totalQuestions) => {
        if (!user) return;

        const isCompleted = quizScore >= totalQuestions * 0.7;
        const newProgress = {
            ...userProgress,
            [weekNumber]: {
                completed: isCompleted,
                quizScore: quizScore,
                totalQuestions: totalQuestions,
                completedAt: new Date().toISOString()
            }
        };

        setUserProgress(newProgress);

        try {
            await user.update({
                publicMetadata: {
                    ...user.publicMetadata,
                    progress: newProgress
                }
            });
        } catch (error) {
            console.error('Failed to save progress:', error);
        }
    };

    // Check if user has scrolled to bottom of content
    useEffect(() => {
        const handleScroll = () => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            const windowHeight = window.innerHeight;
            const documentHeight = document.documentElement.scrollHeight;

            if (scrollTop + windowHeight >= documentHeight * 0.9) {
                setQuizUnlocked(true);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [currentWeek]);

    // Reset quiz state when changing weeks
    useEffect(() => {
        setQuizUnlocked(false);
        setShowQuiz(false);
    }, [currentWeek]);

    const handleWeekChange = (weekNumber) => {
        setCurrentWeek(weekNumber);
    };

    const handleBackToHome = () => {
        setCurrentWeek(null);
        setQuizUnlocked(false);
        setShowQuiz(false);
    };

    const handleQuizComplete = (score, totalQuestions) => {
        if (score >= totalQuestions * 0.7) {
            setCompletedWeeks(prev => new Set([...prev, currentWeek]));
        }
        saveProgress(currentWeek, score, totalQuestions);
    };

    // Show home page if no week is selected
    if (currentWeek === null) {
        return (
            <div className="min-h-screen bg-green-50">
                {/* Header with Authentication */}
                <div className="bg-white shadow-sm border-b border-gray-200">
                    <div className="max-w-6xl mx-auto px-4 py-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <h1 className="text-2xl font-bold text-gray-800">
                                    Youth Finance Focus
                                </h1>
                                <p className="text-gray-600">
                                    Master essential money skills through interactive lessons
                                </p>
                            </div>

                            {/* Authentication Section */}
                            <div className="flex items-center space-x-4">
                                <SignedOut>
                                    <SignInButton mode="modal">
                                        <button className="btn-primary bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-medium">
                                            Sign In
                                        </button>
                                    </SignInButton>
                                </SignedOut>

                                <SignedIn>
                                    <div className="flex items-center space-x-3">
                                        <span className="text-sm text-gray-600">
                                            Welcome, {user?.firstName || 'Student'}!
                                        </span>
                                        <UserButton
                                            appearance={{
                                                elements: {
                                                    avatarBox: "w-8 h-8"
                                                }
                                            }}
                                        />
                                    </div>
                                </SignedIn>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main Content */}
                <div className="max-w-6xl mx-auto px-4 py-8">
                    <SignedOut>
                        <div className="text-center py-12">
                            <h2 className="text-3xl font-bold text-gray-800 mb-4">
                                Welcome to Youth Finance Focus
                            </h2>
                            <p className="text-xl text-gray-600 mb-8">
                                Sign in to track your progress and save your quiz scores
                            </p>
                            <SignInButton mode="modal">
                                <button className="btn-primary bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-lg font-medium text-lg">
                                    Get Started
                                </button>
                            </SignInButton>
                        </div>
                    </SignedOut>

                    <SignedIn>
                        <HomePage
                            completedWeeks={completedWeeks}
                            onWeekChange={handleWeekChange}
                            userProgress={userProgress}
                        />
                    </SignedIn>
                </div>
            </div>
        );
    }

    const currentWeekData = weekContent[currentWeek];
    const currentQuizData = quizData[currentWeek];

    return (
        <div className="min-h-screen bg-green-50">
            {/* Navigation Header */}
            <div className="bg-white shadow-sm border-b border-gray-200">
                <div className="max-w-6xl mx-auto px-4 py-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-800">
                                Youth Finance Focus
                            </h1>
                            <p className="text-gray-600">
                                Week {currentWeek}: {currentWeekData?.title}
                            </p>
                        </div>
                        <div className="flex items-center space-x-4">
                            <button
                                onClick={handleBackToHome}
                                className="btn-primary bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg font-medium"
                            >
                                ← Back to Home
                            </button>

                            <SignedIn>
                                <div className="flex items-center space-x-3">
                                    <span className="text-sm text-gray-600">
                                        {user?.firstName || 'Student'}
                                    </span>
                                    <UserButton
                                        appearance={{
                                            elements: {
                                                avatarBox: "w-8 h-8"
                                            }
                                        }}
                                    />
                                </div>
                            </SignedIn>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="max-w-4xl mx-auto p-4 lg:p-8">
                {/* Week Content */}
                <WeekContent
                    weekData={currentWeekData}
                    weekNumber={currentWeek}
                />

                {/* Quiz Section */}
                {quizUnlocked && !showQuiz && (
                    <div className="mt-12 p-6 bg-green-100 rounded-lg shadow-lg border-l-4 border-green-500">
                        <div className="text-center">
                            <h3 className="text-xl font-semibold text-green-800 mb-2">
                                🎉 Great job reading through Week {currentWeek}!
                            </h3>
                            <p className="text-green-700 mb-4">
                                You've unlocked the quiz for this week. Ready to test your knowledge?
                            </p>
                            <button
                                onClick={() => setShowQuiz(true)}
                                className="btn-primary bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-medium"
                            >
                                Start Quiz
                            </button>
                        </div>
                    </div>
                )}

                {/* Quiz Modal */}
                {showQuiz && (
                    <QuizSection
                        quizData={currentQuizData}
                        weekNumber={currentWeek}
                        onComplete={handleQuizComplete}
                        onClose={() => setShowQuiz(false)}
                    />
                )}
            </div>
        </div>
    );
}

function App() {
    return (
        <ClerkProvider publishableKey={PUBLISHABLE_KEY}>
            <AppContent />
        </ClerkProvider>
    );
}

export default App;
