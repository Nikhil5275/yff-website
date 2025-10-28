import React from 'react';
import Week1Simulator from './Week1Simulator';
import Week2Calculator from './Week2Calculator';
import Week3RiskSlider from './Week3RiskSlider';
import Week4Sorter from './Week4Sorter';
import Week5TaxCalculator from './Week5TaxCalculator';
import Week6DebtCalculator from './Week6DebtCalculator';
import Week7CompoundInterest from './Week7CompoundInterest';
import Week8BudgetBuilder from './Week8BudgetBuilder';
import Week9GoalTracker from './Week9GoalTracker';

const InteractiveElement = ({ weekNumber }) => {
    const components = {
        1: Week1Simulator,
        2: Week2Calculator,
        3: Week3RiskSlider,
        4: Week4Sorter,
        5: Week5TaxCalculator,
        6: Week6DebtCalculator,
        7: Week7CompoundInterest,
        8: Week8BudgetBuilder,
        9: Week9GoalTracker
    };

    const Component = components[weekNumber];

    if (!Component) return null;

    return (
        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-6 border border-green-200">
            <h3 className="text-xl font-semibold text-green-800 mb-4 flex items-center">
                <span className="mr-2">🎮</span>
                Interactive Activity
            </h3>
            <Component />
        </div>
    );
};

export default InteractiveElement;
