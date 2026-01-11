import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import Modal from './Modal';
import AICareerCoach from './AICareerCoach';

export default function AICareerCoachSection() {
    const { t } = useLanguage();
    const [isModalOpen, setIsModalOpen] = useState(false);

    const features = [
        {
            icon: '✓',
            text: t('aiCoachBullet1'),
        },
        {
            icon: '✓',
            text: t('aiCoachBullet2'),
        },
        {
            icon: '✓',
            text: t('aiCoachBullet3'),
        },
    ];

    return (
        <section id="ai-coach" className="section relative overflow-hidden">
            {/* Dark Background Strip */}
            <div className="absolute inset-0 bg-gradient-to-b from-navy-950 via-primary-950 to-navy-950" />

            {/* Subtle Pattern Overlay */}
            <div className="absolute inset-0 opacity-5" style={{
                backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
                backgroundSize: '40px 40px',
            }} />

            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    {/* Left Column - Content */}
                    <div>
                        {/* Section Badge */}
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-turquoise/10 border border-turquoise/30 rounded-full mb-6">
                            <span className="w-2 h-2 bg-turquoise rounded-full" />
                            <span className="text-sm text-turquoise font-medium">AI-Powered</span>
                        </div>

                        {/* Title */}
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
                            {t('aiCoachTitle')}
                        </h2>

                        {/* Subtitle */}
                        <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                            {t('aiCoachSubtitle')}
                        </p>

                        {/* Feature List */}
                        <ul className="space-y-4 mb-8">
                            {features.map((feature, index) => (
                                <li
                                    key={index}
                                    className="flex items-start gap-3 text-gray-200"
                                >
                                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-malachite/20 text-malachite flex items-center justify-center text-sm font-bold">
                                        {feature.icon}
                                    </span>
                                    <span className="text-base md:text-lg">{feature.text}</span>
                                </li>
                            ))}
                        </ul>

                        {/* CTA Button */}
                        <button
                            onClick={() => setIsModalOpen(true)}
                            className="btn-primary text-lg group inline-flex items-center gap-3"
                        >
                            <span>{t('tryAiCoach')}</span>
                            <svg
                                className="w-5 h-5 group-hover:rotate-12 transition-transform"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                        </button>

                        {/* Arabic CTA */}
                        <p className="mt-4 font-arabic text-turquoise" dir="rtl">
                            {t('tryAiCoachAr')}
                        </p>
                    </div>

                    {/* Right Column - AI Coach Preview Card */}
                    <div className="relative">
                        {/* Glow Effect */}
                        <div className="absolute inset-0 bg-gradient-to-r from-turquoise/20 to-malachite/20 rounded-3xl blur-xl" />

                        {/* Card */}
                        <div className="relative glass-card p-6 md:p-8">
                            {/* Card Header */}
                            <div className="flex items-center gap-4 mb-6 pb-6 border-b border-white/10">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-turquoise to-malachite flex items-center justify-center">
                                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-white">FutureTeach AI Career Coach</h3>
                                    <p className="text-sm text-gray-400">Personalized career guidance</p>
                                </div>
                            </div>

                            {/* Mock Chat Interface */}
                            <div className="space-y-4">
                                {/* AI Message */}
                                <div className="flex gap-3">
                                    <div className="w-8 h-8 rounded-full bg-turquoise/20 flex items-center justify-center flex-shrink-0">
                                        <span className="text-lg">🤖</span>
                                    </div>
                                    <div className="flex-1 bg-white/5 rounded-2xl rounded-tl-sm p-4">
                                        <p className="text-gray-200 text-sm">
                                            Hello! I'm your FutureTeach AI Career Coach. I'll help you discover the best path for your teaching career. Let's start with a few questions...
                                        </p>
                                    </div>
                                </div>

                                {/* Question Preview */}
                                <div className="flex gap-3">
                                    <div className="w-8 h-8 rounded-full bg-turquoise/20 flex items-center justify-center flex-shrink-0">
                                        <span className="text-lg">🤖</span>
                                    </div>
                                    <div className="flex-1 bg-white/5 rounded-2xl rounded-tl-sm p-4">
                                        <p className="text-gray-200 text-sm mb-3">
                                            What subject do you currently teach?
                                        </p>
                                        <div className="flex flex-wrap gap-2">
                                            {['Mathematics', 'Science', 'Languages', 'Other'].map((subject) => (
                                                <span
                                                    key={subject}
                                                    className="px-3 py-1.5 bg-white/10 rounded-lg text-xs text-gray-300 border border-white/10"
                                                >
                                                    {subject}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* Typing Indicator */}
                                <div className="flex gap-3 items-center">
                                    <div className="w-8 h-8 rounded-full bg-malachite/20 flex items-center justify-center flex-shrink-0">
                                        <span className="text-lg">👩‍🏫</span>
                                    </div>
                                    <div className="flex gap-1">
                                        <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                                        <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                                        <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                                    </div>
                                </div>
                            </div>

                            {/* Start Button */}
                            <button
                                onClick={() => setIsModalOpen(true)}
                                className="w-full mt-6 py-4 bg-gradient-to-r from-turquoise to-malachite text-white font-semibold rounded-xl hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                            >
                                <span>Start Your Assessment</span>
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* AI Career Coach Modal */}
            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
                <AICareerCoach onComplete={() => setIsModalOpen(false)} />
            </Modal>
        </section>
    );
}
