# Youth Finance Focus

An interactive 9-week financial literacy course website built with React and Tailwind CSS, designed specifically for youth financial education.

## Features

- **9 Weeks of Content**: Complete financial education curriculum covering topics from basic finance to retirement planning
- **Interactive Elements**: Unique hands-on activities for each week including simulators, calculators, and games
- **Khan Academy-Style Quizzes**: Multiple choice questions with immediate feedback and explanations
- **Progress Tracking**: Visual progress indicators and completion tracking
- **Mobile Responsive**: Works seamlessly on desktop, tablet, and mobile devices
- **Scroll Detection**: Quizzes unlock only after reading through content

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:3000`

### Building for Production

```bash
npm run build
```

## Course Structure

### Week 1: Introduction to Finance
- **Interactive Element**: Financial Decision Simulator
- **Topics**: What is finance, why it's important, everyday financial decisions

### Week 2: Earning Money
- **Interactive Element**: Income Calculator
- **Topics**: Ways to earn income, active vs passive income, career paths

### Week 3: Risky Situations
- **Interactive Element**: Risk vs Reward Slider
- **Topics**: Understanding risk, financial risk vs reward, investing basics

### Week 4: Needs and Wants
- **Interactive Element**: Needs vs Wants Sorter
- **Topics**: Prioritizing spending, identifying wants vs needs, budgeting choices

### Week 5: Taxes
- **Interactive Element**: Tax Calculator
- **Topics**: Purpose of taxes, types of taxes, how taxes affect income

### Week 6: Debt
- **Interactive Element**: Debt Interest Calculator
- **Topics**: What is debt, good vs bad debt, managing borrowing responsibly

### Week 7: Old Age (Retirement)
- **Interactive Element**: Compound Interest Visualizer
- **Topics**: Why saving early matters, compound interest, retirement accounts

### Week 8: Budget Creation
- **Interactive Element**: Budget Builder
- **Topics**: Building a personal budget, income vs expenses, saving goals

### Week 9: Review
- **Interactive Element**: Financial Goal Tracker
- **Topics**: Recap of all concepts, applying financial literacy in real life

## Technology Stack

- **Frontend**: React 18 with hooks
- **Styling**: Tailwind CSS
- **Build Tool**: Vite
- **State Management**: React hooks (useState, useReducer)
- **No External Dependencies**: Uses only pre-installed libraries

## Project Structure

```
src/
├── components/
│   ├── Navigation/
│   │   ├── Sidebar.jsx
│   │   └── MobileNavigation.jsx
│   ├── InteractiveElements/
│   │   ├── InteractiveElement.jsx
│   │   ├── Week1Simulator.jsx
│   │   ├── Week2Calculator.jsx
│   │   ├── Week3RiskSlider.jsx
│   │   ├── Week4Sorter.jsx
│   │   ├── Week5TaxCalculator.jsx
│   │   ├── Week6DebtCalculator.jsx
│   │   ├── Week7CompoundInterest.jsx
│   │   ├── Week8BudgetBuilder.jsx
│   │   └── Week9GoalTracker.jsx
│   ├── Quiz/
│   │   ├── QuizSection.jsx
│   │   └── QuestionCard.jsx
│   └── WeekContent.jsx
├── data/
│   ├── weekContent.js
│   └── quizData.js
├── styles/
│   └── global.css
├── App.jsx
└── main.jsx
```

## Key Features Explained

### Interactive Elements
Each week includes a unique interactive element that reinforces the learning objectives:
- **Simulators**: Practice decision-making in realistic scenarios
- **Calculators**: See how financial concepts work with real numbers
- **Games**: Learn through engaging, hands-on activities

### Quiz System
- Questions unlock only after scrolling through content
- Immediate feedback with explanations
- Score tracking and progress indicators
- Retake functionality

### Responsive Design
- Mobile-first approach
- Collapsible navigation on mobile
- Touch-friendly interactive elements
- Optimized for all screen sizes

## Contributing

This project is designed as a complete educational tool. To modify content:

1. **Update Week Content**: Edit `src/data/weekContent.js`
2. **Modify Quiz Questions**: Edit `src/data/quizData.js`
3. **Customize Interactive Elements**: Modify components in `src/components/InteractiveElements/`

## License

This project is created for educational purposes. Feel free to use and modify for your own educational needs.
