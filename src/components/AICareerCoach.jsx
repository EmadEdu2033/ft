import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    FlaskConical, BrainCircuit, Compass, User, Award, Check,
    ArrowRight, ArrowLeft, Download, MessageSquare, Calendar, DollarSign,
    Target, Briefcase, Clock, BarChart, Zap, BookOpen, Users, Globe,
    TrendingUp, Activity, ShieldCheck, Star, Sparkles, Wind, Loader2
} from 'lucide-react';

// --- DATABASE & CONSTANTS ---

// Course Database
const COURSE_DATABASE = {
    virtual_labs: {
        id: 'virtual_labs',
        title: 'Virtual Labs for Science Teachers',
        icon: FlaskConical,
        duration: '3 Months',
        target: 'Science teachers (Physics, Chemistry, Biology)',
        painPoints: ['Difficulty engaging students', 'Lack of lab equipment', 'Need for interactive methods'],
        prerequisites: 'Basic ICT skills',
        outcomes: ['Conduct virtual experiments', 'Increase student engagement'],
        color: 'turquoise',
    },
    steam_diploma: {
        id: 'steam_diploma',
        title: 'STEAM Education Diploma',
        icon: Compass,
        duration: '6 Months',
        target: 'Science, Math, ICT teachers',
        painPoints: ['Low salary', 'Want international school job', 'Career growth aspirations'],
        prerequisites: 'Teaching experience in STEM',
        outcomes: ['Qualify for international schools', 'Master STEAM methodology'],
        color: 'malachite',
    },
    gen_ai_diploma: {
        id: 'gen_ai_diploma',
        title: 'Generative AI for Educators Diploma',
        icon: BrainCircuit,
        duration: '3 Months',
        target: 'All teachers feeling overwhelmed',
        painPoints: ['Too much workload', 'Burnout', 'Time-consuming planning'],
        prerequisites: 'None',
        outcomes: ['Use AI tools to save 50%+ time', 'Automated grading', 'Smart lesson planning'],
        color: 'primary',
    },
};

// Assessment Questions
const ASSESSMENT_QUESTIONS = [
    {
        id: 'subject',
        section: 'Profile Building',
        text: 'What subject(s) do you teach?',
        textAr: 'ما المادة/المواد التي تدرّسها؟',
        type: 'multiple-select',
        options: [
            { value: 'Science', label: 'Science (Physics, Chem, Bio)', labelAr: 'العلوم (فيزياء، كيمياء، أحياء)' },
            { value: 'Math', label: 'Mathematics', labelAr: 'الرياضيات' },
            { value: 'Language', label: 'Language (Arabic, English, etc.)', labelAr: 'اللغات (عربي، إنجليزي، إلخ)' },
            { value: 'ICT', label: 'ICT & Computer Science', labelAr: 'تكنولوجيا المعلومات' },
            { value: 'Other', label: 'Other', labelAr: 'أخرى' },
        ],
    },
    {
        id: 'context',
        section: 'Profile Building',
        text: 'What is your current teaching context?',
        textAr: 'ما هو سياق التدريس الحالي لديك؟',
        type: 'multiple-choice',
        options: [
            { value: 'Offline', label: 'Offline (In-person)', labelAr: 'حضوري' },
            { value: 'Online', label: 'Online (Full-time)', labelAr: 'أونلاين' },
            { value: 'Hybrid', label: 'Hybrid (Mixed)', labelAr: 'هجين (مختلط)' },
        ],
    },
    {
        id: 'experience',
        section: 'Profile Building',
        text: 'Years of teaching experience?',
        textAr: 'سنوات الخبرة في التدريس؟',
        type: 'multiple-choice',
        options: [
            { value: '0-2', label: '0 - 2 Years', labelAr: '0 - 2 سنوات' },
            { value: '3-5', label: '3 - 5 Years', labelAr: '3 - 5 سنوات' },
            { value: '6-10', label: '6 - 10 Years', labelAr: '6 - 10 سنوات' },
            { value: '10+', label: '10+ Years', labelAr: 'أكثر من 10 سنوات' },
        ],
    },
    {
        id: 'school_type',
        section: 'Profile Building',
        text: 'Current school type?',
        textAr: 'نوع المدرسة الحالية؟',
        type: 'multiple-choice',
        options: [
            { value: 'Public', label: 'Public / Governmental', labelAr: 'حكومية' },
            { value: 'Private', label: 'Private (National)', labelAr: 'خاصة (وطنية)' },
            { value: 'International', label: 'International', labelAr: 'دولية' },
            { value: 'Online', label: 'Online Academy', labelAr: 'أكاديمية أونلاين' },
        ],
    },
    {
        id: 'income',
        section: 'Profile Building',
        text: 'Monthly income range (in EGP)?',
        textAr: 'نطاق الدخل الشهري (بالجنيه المصري)؟',
        type: 'multiple-choice',
        options: [
            { value: '<5k', label: 'Less than 5,000 EGP', labelAr: 'أقل من 5,000 جنيه' },
            { value: '5-10k', label: '5,000 - 10,000 EGP', labelAr: '5,000 - 10,000 جنيه' },
            { value: '10-20k', label: '10,000 - 20,000 EGP', labelAr: '10,000 - 20,000 جنيه' },
            { value: '>20k', label: 'More than 20,000 EGP', labelAr: 'أكثر من 20,000 جنيه' },
        ],
    },
    {
        id: 'pain_engagement',
        section: 'Pain Points',
        text: 'Rate your challenge with: Student engagement and interaction',
        textAr: 'قيّم التحدي: تفاعل الطلاب ومشاركتهم',
        type: 'rating',
        max: 5,
    },
    {
        id: 'pain_workload',
        section: 'Pain Points',
        text: 'Rate your challenge with: Workload and time management',
        textAr: 'قيّم التحدي: عبء العمل وإدارة الوقت',
        type: 'rating',
        max: 5,
    },
    {
        id: 'pain_income',
        section: 'Pain Points',
        text: 'Rate your challenge with: Income level satisfaction',
        textAr: 'قيّم التحدي: الرضا عن مستوى الدخل',
        type: 'rating',
        max: 5,
    },
    {
        id: 'pain_growth',
        section: 'Pain Points',
        text: 'Rate your challenge with: Career growth opportunities',
        textAr: 'قيّم التحدي: فرص النمو المهني',
        type: 'rating',
        max: 5,
    },
    {
        id: 'pain_resources',
        section: 'Pain Points',
        text: 'Rate your challenge with: Access to teaching resources/tools',
        textAr: 'قيّم التحدي: الوصول لموارد وأدوات التدريس',
        type: 'rating',
        max: 5,
    },
    {
        id: 'pain_balance',
        section: 'Pain Points',
        text: 'Rate your challenge with: Work-life balance',
        textAr: 'قيّم التحدي: التوازن بين العمل والحياة',
        type: 'rating',
        max: 5,
    },
    {
        id: 'goal_primary',
        section: 'Goals & Aspirations',
        text: 'What is your primary career goal?',
        textAr: 'ما هو هدفك المهني الأساسي؟',
        type: 'multiple-choice',
        options: [
            { value: 'higher_income', label: 'Higher Income', labelAr: 'دخل أعلى' },
            { value: 'international', label: 'Work in International Schools', labelAr: 'العمل في مدارس دولية' },
            { value: 'work_life_balance', label: 'Better Work-Life Balance', labelAr: 'توازن أفضل بين العمل والحياة' },
            { value: 'skill_mastery', label: 'Skill Mastery & Recognition', labelAr: 'إتقان المهارات والتقدير' },
            { value: 'career_shift', label: 'Career Shift (e.g., to EdTech)', labelAr: 'تحول مهني (مثل EdTech)' },
        ],
    },
    {
        id: 'goal_timeline',
        section: 'Goals & Aspirations',
        text: 'Desired timeline for this change?',
        textAr: 'الجدول الزمني المطلوب لهذا التغيير؟',
        type: 'multiple-choice',
        options: [
            { value: '3m', label: 'ASAP / 3 Months', labelAr: 'في أقرب وقت / 3 أشهر' },
            { value: '6m', label: '6 Months', labelAr: '6 أشهر' },
            { value: '1y', label: '1 Year', labelAr: 'سنة واحدة' },
            { value: '2y+', label: '2+ Years', labelAr: 'أكثر من سنتين' },
        ],
    },
    {
        id: 'goal_style',
        section: 'Goals & Aspirations',
        text: 'Preferred learning style?',
        textAr: 'أسلوب التعلم المفضل؟',
        type: 'multiple-choice',
        options: [
            { value: 'self_paced', label: 'Self-paced Online', labelAr: 'أونلاين بالسرعة الذاتية' },
            { value: 'live', label: 'Live Online Sessions', labelAr: 'جلسات أونلاين مباشرة' },
            { value: 'blended', label: 'Blended (Online + In-person)', labelAr: 'مدمج (أونلاين + حضوري)' },
            { value: 'weekend', label: 'Weekend Intensives', labelAr: 'دورات مكثفة نهاية الأسبوع' },
        ],
    },
    {
        id: 'goal_skills',
        section: 'Goals & Aspirations',
        text: 'What specific skills are you most eager to develop?',
        textAr: 'ما المهارات المحددة التي تتوق لتطويرها؟',
        type: 'open-ended',
        placeholder: 'e.g., AI tools, project-based learning, classroom management...'
    },
];

const TOTAL_QUESTIONS = ASSESSMENT_QUESTIONS.length;

// --- AI LOGIC ---
function generateRoadmap(answers) {
    const recommendations = new Set();
    const painPoints = [];
    const {
        subject,
        experience,
        goal_primary,
        pain_engagement,
        pain_workload,
        pain_income,
        pain_growth,
        pain_resources,
        pain_balance,
    } = answers;

    const isSTEM = subject?.includes('Science') || subject?.includes('Math') || subject?.includes('ICT');
    const isScience = subject?.includes('Science');
    const longExperience = experience === '6-10' || experience === '10+';

    if (pain_engagement >= 4) painPoints.push({ label: 'Student Engagement', icon: Users });
    if (pain_workload >= 4) painPoints.push({ label: 'High Workload', icon: Clock });
    if (pain_balance <= 2) painPoints.push({ label: 'Poor Work-Life Balance', icon: Wind });
    if (pain_income >= 4) painPoints.push({ label: 'Income Dissatisfaction', icon: DollarSign });
    if (pain_growth >= 4) painPoints.push({ label: 'Lack of Growth', icon: TrendingUp });
    if (pain_resources >= 4) painPoints.push({ label: 'Limited Resources', icon: BookOpen });

    if (isScience && goal_primary === 'international' && pain_workload >= 4) {
        recommendations.add(COURSE_DATABASE.virtual_labs);
        recommendations.add(COURSE_DATABASE.steam_diploma);
        recommendations.add(COURSE_DATABASE.gen_ai_diploma);

        return {
            recommendations: Array.from(recommendations),
            topPainPoints: painPoints,
            summary: "Your path is clear: master virtual labs for engagement, get STEAM certified for international schools, and use AI to reclaim your time."
        };
    }

    if (subject?.includes('ICT') && pain_engagement >= 4 && pain_workload >= 4) {
        recommendations.add(COURSE_DATABASE.gen_ai_diploma);
        recommendations.add(COURSE_DATABASE.virtual_labs);

        return {
            recommendations: Array.from(recommendations),
            topPainPoints: painPoints,
            summary: "Your path is focused on efficiency and engagement. First, leverage AI to automate tasks, then use Virtual Labs to create interactive lessons."
        };
    }

    if (isScience && (pain_engagement >= 4 || pain_resources >= 4)) {
        recommendations.add(COURSE_DATABASE.virtual_labs);
    }

    if (isSTEM && (goal_primary === 'higher_income' || goal_primary === 'international') && longExperience) {
        recommendations.add(COURSE_DATABASE.steam_diploma);
    }

    if (pain_workload >= 4 || pain_balance <= 2) {
        recommendations.add(COURSE_DATABASE.gen_ai_diploma);
    }

    if (recommendations.size === 0) {
        if (isSTEM) {
            recommendations.add(COURSE_DATABASE.steam_diploma);
        } else {
            recommendations.add(COURSE_DATABASE.gen_ai_diploma);
        }
    }

    return {
        recommendations: Array.from(recommendations),
        topPainPoints: painPoints.slice(0, 3),
        summary: "Based on your profile, we've identified key areas for growth. This personalized roadmap is designed to help you achieve your goals efficiently."
    };
}

// --- MAIN COMPONENT ---
export default function AICareerCoach({ onComplete }) {
    const [currentView, setCurrentView] = useState('assessment');
    const [assessmentData, setAssessmentData] = useState(null);
    const [roadmap, setRoadmap] = useState(null);

    const finishAssessment = (answers) => {
        setAssessmentData(answers);
        setCurrentView('processing');

        setTimeout(() => {
            const generatedRoadmap = generateRoadmap(answers);
            setRoadmap(generatedRoadmap);
            setCurrentView('results');
        }, 3000);
    };

    const restartAssessment = () => {
        setAssessmentData(null);
        setRoadmap(null);
        setCurrentView('assessment');
    };

    return (
        <div className="w-full max-w-4xl mx-auto">
            <AnimatePresence mode="wait">
                <motion.div
                    key={currentView}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.4 }}
                >
                    {currentView === 'assessment' && <AssessmentModule onFinish={finishAssessment} />}
                    {currentView === 'processing' && <ProcessingPage />}
                    {currentView === 'results' && <ResultsPage roadmap={roadmap} onRestart={restartAssessment} onComplete={onComplete} />}
                </motion.div>
            </AnimatePresence>
        </div>
    );
}

// --- SUB COMPONENTS ---

function AssessmentModule({ onFinish }) {
    const [currentStep, setCurrentStep] = useState(0);
    const [answers, setAnswers] = useState({});
    const [direction, setDirection] = useState(1);

    const currentQuestion = ASSESSMENT_QUESTIONS[currentStep];
    const progress = ((currentStep + 1) / TOTAL_QUESTIONS) * 100;

    const handleAnswer = (questionId, value) => {
        const newAnswers = { ...answers, [questionId]: value };
        setAnswers(newAnswers);

        setTimeout(() => {
            setDirection(1);
            if (currentStep < TOTAL_QUESTIONS - 1) {
                setCurrentStep(currentStep + 1);
            } else {
                onFinish(newAnswers);
            }
        }, 300);
    };

    const handleMultiSelect = (questionId, value) => {
        const currentValues = answers[questionId] || [];
        let newValues;
        if (currentValues.includes(value)) {
            newValues = currentValues.filter((v) => v !== value);
        } else {
            newValues = [...currentValues, value];
        }
        setAnswers({ ...answers, [questionId]: newValues });
    };

    const handleTextAnswer = (questionId, value) => {
        setAnswers({ ...answers, [questionId]: value });
    };

    const goBack = () => {
        if (currentStep > 0) {
            setDirection(-1);
            setCurrentStep(currentStep - 1);
        }
    };

    const isNextDisabled = () => {
        const currentAnswer = answers[currentQuestion.id];
        if (currentQuestion.type === 'multiple-select') {
            return !currentAnswer || currentAnswer.length === 0;
        }
        if (currentQuestion.type === 'open-ended') {
            return !currentAnswer || currentAnswer.trim() === '';
        }
        return currentAnswer === undefined;
    };

    const cardVariants = {
        enter: (direction) => ({ x: direction > 0 ? 300 : -300, opacity: 0 }),
        center: { x: 0, opacity: 1 },
        exit: (direction) => ({ x: direction < 0 ? 300 : -300, opacity: 0 }),
    };

    return (
        <div className="p-6">
            {/* Header */}
            <div className="flex items-center gap-4 mb-6 pb-4 border-b border-white/10">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-turquoise to-malachite flex items-center justify-center">
                    <BrainCircuit className="w-6 h-6 text-white" />
                </div>
                <div>
                    <h2 className="text-xl font-bold text-white">FutureTeach AI Career Coach</h2>
                    <p className="text-sm text-gray-400">{currentQuestion.section}</p>
                </div>
            </div>

            {/* Progress Bar */}
            <div className="mb-8">
                <div className="flex justify-between items-center text-sm text-gray-400 mb-2">
                    <span>Question {currentStep + 1} of {TOTAL_QUESTIONS}</span>
                    <span>{Math.round(progress)}% Complete</span>
                </div>
                <div className="w-full bg-white/10 rounded-full h-2">
                    <motion.div
                        className="bg-gradient-to-r from-turquoise to-malachite h-2 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 0.5 }}
                    />
                </div>
            </div>

            {/* Question Area */}
            <div className="relative min-h-[320px] overflow-hidden">
                <AnimatePresence initial={false} custom={direction}>
                    <motion.div
                        key={currentStep}
                        custom={direction}
                        variants={cardVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{ x: { type: 'spring', stiffness: 300, damping: 30 }, opacity: { duration: 0.2 } }}
                        className="absolute w-full"
                    >
                        <QuestionCard
                            question={currentQuestion}
                            onAnswer={handleAnswer}
                            onMultiSelect={handleMultiSelect}
                            onTextAnswer={handleTextAnswer}
                            currentAnswer={answers[currentQuestion.id]}
                        />
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Navigation */}
            <div className="flex justify-between items-center mt-6 pt-4 border-t border-white/10">
                <button
                    onClick={goBack}
                    disabled={currentStep === 0}
                    className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors disabled:opacity-30"
                >
                    <ArrowLeft size={16} />
                    Back
                </button>

                {(currentQuestion.type === 'multiple-select' || currentQuestion.type === 'open-ended') && (
                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleAnswer(currentQuestion.id, answers[currentQuestion.id])}
                        disabled={isNextDisabled()}
                        className="bg-gradient-to-r from-turquoise to-malachite text-white font-semibold py-3 px-8 rounded-xl disabled:opacity-50 flex items-center gap-2"
                    >
                        {currentStep === TOTAL_QUESTIONS - 1 ? 'Get My Roadmap' : 'Next'}
                        <ArrowRight size={16} />
                    </motion.button>
                )}
            </div>
        </div>
    );
}

function QuestionCard({ question, onAnswer, onMultiSelect, onTextAnswer, currentAnswer }) {
    const [textValue, setTextValue] = useState(currentAnswer || '');

    useEffect(() => {
        if (question.type === 'open-ended') {
            setTextValue(currentAnswer || '');
        }
    }, [currentAnswer, question.type]);

    const renderInput = () => {
        switch (question.type) {
            case 'multiple-choice':
                return (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {question.options.map((option) => (
                            <motion.button
                                key={option.value}
                                onClick={() => onAnswer(question.id, option.value)}
                                className={`w-full p-4 rounded-xl border-2 text-left transition-all ${currentAnswer === option.value
                                        ? 'bg-turquoise/20 border-turquoise text-white'
                                        : 'bg-white/5 border-white/10 hover:bg-white/10 text-gray-300'
                                    }`}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                <span className="block font-medium">{option.label}</span>
                                {option.labelAr && (
                                    <span className="block text-sm text-gray-500 font-arabic mt-1" dir="rtl">{option.labelAr}</span>
                                )}
                            </motion.button>
                        ))}
                    </div>
                );

            case 'multiple-select':
                return (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {question.options.map((option) => (
                            <motion.button
                                key={option.value}
                                onClick={() => onMultiSelect(question.id, option.value)}
                                className={`w-full p-4 rounded-xl border-2 text-left transition-all flex items-center justify-between ${currentAnswer?.includes(option.value)
                                        ? 'bg-turquoise/20 border-turquoise text-white'
                                        : 'bg-white/5 border-white/10 hover:bg-white/10 text-gray-300'
                                    }`}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                <div>
                                    <span className="block font-medium">{option.label}</span>
                                    {option.labelAr && (
                                        <span className="block text-sm text-gray-500 font-arabic mt-1" dir="rtl">{option.labelAr}</span>
                                    )}
                                </div>
                                {currentAnswer?.includes(option.value) && (
                                    <Check size={20} className="text-turquoise flex-shrink-0" />
                                )}
                            </motion.button>
                        ))}
                    </div>
                );

            case 'rating':
                return (
                    <div className="flex flex-col items-center gap-4 pt-4">
                        <div className="flex justify-between w-full max-w-md text-sm text-gray-500 px-2">
                            <span>Not a problem</span>
                            <span>Major problem</span>
                        </div>
                        <div className="flex items-center gap-3">
                            {Array.from({ length: question.max }, (_, i) => i + 1).map((value) => (
                                <motion.button
                                    key={value}
                                    onClick={() => onAnswer(question.id, value)}
                                    className={`w-12 h-12 rounded-full border-2 flex items-center justify-center font-bold text-lg transition-all ${currentAnswer === value
                                            ? 'bg-turquoise/30 border-turquoise text-white scale-110'
                                            : 'bg-white/5 border-white/20 hover:bg-white/10 text-gray-400'
                                        }`}
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                >
                                    {value}
                                </motion.button>
                            ))}
                        </div>
                    </div>
                );

            case 'open-ended':
                return (
                    <textarea
                        value={textValue}
                        onChange={(e) => {
                            setTextValue(e.target.value);
                            onTextAnswer(question.id, e.target.value);
                        }}
                        placeholder={question.placeholder}
                        className="w-full h-32 p-4 rounded-xl bg-white/5 border-2 border-white/10 focus:border-turquoise focus:ring-0 focus:outline-none text-white placeholder-gray-500 transition-colors resize-none"
                    />
                );

            default:
                return null;
        }
    };

    return (
        <div className="w-full">
            <h3 className="text-xl md:text-2xl font-semibold text-white mb-2 text-center">
                {question.text}
            </h3>
            {question.textAr && (
                <p className="text-turquoise text-center font-arabic mb-6" dir="rtl">
                    {question.textAr}
                </p>
            )}
            {renderInput()}
        </div>
    );
}

function ProcessingPage() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[400px] text-center p-6">
            <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                className="mb-8"
            >
                <Loader2 size={64} className="text-turquoise" />
            </motion.div>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                AI is analyzing your profile...
            </h2>
            <p className="text-lg text-gray-400">
                Crafting your personalized career roadmap.
            </p>
        </div>
    );
}

function ResultsPage({ roadmap, onRestart, onComplete }) {
    if (!roadmap) {
        return (
            <div className="text-center min-h-[400px] flex flex-col justify-center items-center p-6">
                <h2 className="text-2xl font-bold text-white mb-4">Oops!</h2>
                <p className="text-gray-400 mb-8">Something went wrong generating your roadmap.</p>
                <button onClick={onRestart} className="btn-primary">
                    Try Again
                </button>
            </div>
        );
    }

    const { recommendations, topPainPoints, summary } = roadmap;

    return (
        <div className="space-y-8 p-6">
            {/* Header */}
            <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-turquoise to-malachite flex items-center justify-center">
                    <Award className="w-8 h-8 text-white" />
                </div>
                <h1 className="text-2xl md:text-3xl font-bold text-white mb-3">
                    Your Personalized Career Roadmap
                </h1>
                <p className="text-gray-400 max-w-2xl mx-auto">{summary}</p>
            </div>

            {/* Pain Points */}
            {topPainPoints.length > 0 && (
                <div className="glass-card p-6">
                    <div className="flex items-center gap-3 mb-4">
                        <Target className="w-6 h-6 text-turquoise" />
                        <h2 className="text-xl font-bold text-white">Top Challenges Identified</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        {topPainPoints.map((point) => (
                            <div key={point.label} className="p-3 bg-white/5 rounded-lg flex items-center gap-3">
                                <point.icon className="w-5 h-5 text-turquoise" />
                                <span className="text-gray-300">{point.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Roadmap */}
            <div className="glass-card p-6">
                <div className="flex items-center gap-3 mb-6">
                    <Sparkles className="w-6 h-6 text-malachite" />
                    <h2 className="text-xl font-bold text-white">Your Learning Journey</h2>
                </div>
                <RoadmapVisualization recommendations={recommendations} />
            </div>

            {/* Course Details */}
            <div className="glass-card p-6">
                <div className="flex items-center gap-3 mb-6">
                    <BookOpen className="w-6 h-6 text-turquoise" />
                    <h2 className="text-xl font-bold text-white">Recommended Courses</h2>
                </div>
                <div className="space-y-4">
                    {recommendations.map((course) => (
                        <CourseDetailCard key={course.id} course={course} />
                    ))}
                </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="btn-primary flex items-center justify-center gap-2">
                    <Download size={18} />
                    Download Roadmap (PDF)
                </button>
                <button className="btn-secondary flex items-center justify-center gap-2">
                    <MessageSquare size={18} />
                    Speak to a Career Coach
                </button>
            </div>

            {/* Restart */}
            <div className="text-center">
                <button onClick={onRestart} className="text-gray-500 hover:text-turquoise transition-colors text-sm">
                    <Activity size={14} className="inline mr-1" />
                    Retake Assessment
                </button>
            </div>
        </div>
    );
}

function RoadmapVisualization({ recommendations }) {
    const journeySteps = [
        { id: 'start', title: 'You Are Here', subtitle: 'Your journey begins', icon: User, color: 'turquoise' },
        ...recommendations.map(course => ({
            id: course.id,
            title: course.title,
            subtitle: course.duration,
            icon: course.icon,
            color: course.color
        })),
        { id: 'finish', title: 'Career Goals Achieved', subtitle: 'Journey complete!', icon: Award, color: 'malachite' }
    ];

    return (
        <div className="relative w-full max-w-lg mx-auto">
            {journeySteps.map((step, index) => {
                const Icon = step.icon;
                const isLast = index === journeySteps.length - 1;

                return (
                    <motion.div
                        className="flex gap-6"
                        key={step.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.2 }}
                    >
                        {/* Left Column (Icon & Line) */}
                        <div className="flex flex-col items-center relative">
                            <div className={`w-14 h-14 rounded-full bg-${step.color}/20 border-2 border-${step.color} flex items-center justify-center flex-shrink-0 z-10 relative`}
                                style={{
                                    backgroundColor: step.color === 'turquoise' ? 'rgba(20, 184, 166, 0.2)' :
                                        step.color === 'malachite' ? 'rgba(22, 163, 74, 0.2)' :
                                            'rgba(6, 78, 59, 0.2)',
                                    borderColor: step.color === 'turquoise' ? '#14b8a6' :
                                        step.color === 'malachite' ? '#16a34a' : '#064e3b'
                                }}>
                                <Icon className="w-7 h-7" style={{
                                    color: step.color === 'turquoise' ? '#14b8a6' :
                                        step.color === 'malachite' ? '#16a34a' : '#a7f3d0'
                                }} />
                            </div>

                            {!isLast && (
                                <div className="w-0.5 h-12 bg-gradient-to-b from-turquoise/50 to-malachite/50" />
                            )}
                        </div>

                        {/* Right Column (Content) */}
                        <div className="pb-6 pt-2 flex-1">
                            <span className="text-xs font-semibold text-turquoise uppercase tracking-wider">
                                Step {index + 1}
                            </span>
                            <h3 className="text-lg font-bold text-white mt-1">{step.title}</h3>
                            <p className="text-gray-500 text-sm">{step.subtitle}</p>
                        </div>
                    </motion.div>
                );
            })}
        </div>
    );
}

function CourseDetailCard({ course }) {
    const Icon = course.icon;

    return (
        <div className="p-5 bg-white/5 rounded-xl border-l-4 border-turquoise">
            <div className="flex flex-col md:flex-row justify-between md:items-center gap-3 mb-4">
                <div className="flex items-center gap-3">
                    <Icon className="w-8 h-8 text-turquoise" />
                    <h3 className="text-lg font-bold text-white">{course.title}</h3>
                </div>
                <span className="text-sm text-gray-400 bg-white/10 px-3 py-1 rounded-full w-fit">{course.duration}</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <h4 className="text-sm font-semibold text-gray-400 mb-2">Key Outcomes</h4>
                    <ul className="space-y-1">
                        {course.outcomes.map((outcome) => (
                            <li key={outcome} className="flex items-start gap-2 text-sm text-gray-300">
                                <Check className="w-4 h-4 text-malachite mt-0.5 flex-shrink-0" />
                                <span>{outcome}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h4 className="text-sm font-semibold text-gray-400 mb-2">Perfect For You If...</h4>
                    <ul className="space-y-1">
                        {course.painPoints.map((point) => (
                            <li key={point} className="flex items-start gap-2 text-sm text-gray-300">
                                <ShieldCheck className="w-4 h-4 text-turquoise mt-0.5 flex-shrink-0" />
                                <span>{point}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
}
