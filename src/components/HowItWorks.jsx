import { User, BrainCircuit, Map, Rocket, PlayCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function HowItWorks() {
    const { t } = useLanguage();

    const steps = [
        {
            number: 1,
            icon: User,
            color: 'turquoise',
            title: t('step1Title'),
            description: t('step1Desc'),
        },
        {
            number: 2,
            icon: BrainCircuit,
            color: 'malachite',
            title: t('step2Title'),
            description: t('step2Desc'),
        },
        {
            number: 3,
            icon: Map,
            color: 'turquoise',
            title: t('step3Title'),
            description: t('step3Desc'),
        },
        {
            number: 4,
            icon: Rocket,
            color: 'malachite',
            title: t('step4Title'),
            description: t('step4Desc'),
        },
    ];

    return (
        <section id="how-it-works" className="section relative overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-b from-primary-950 to-navy-950" />

            <div className="container mx-auto px-4 md:px-6 relative z-10">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
                        {t('howItWorksTitle')}
                    </h2>
                    <p className="font-arabic text-xl text-turquoise" dir="rtl">
                        {t('howItWorksSubtitle')}
                    </p>
                </div>

                {/* Steps Timeline */}
                <div className="max-w-5xl mx-auto">
                    <div className="grid md:grid-cols-4 gap-6 md:gap-4">
                        {steps.map((step, index) => {
                            const Icon = step.icon;
                            return (
                                <div key={step.number} className="relative">
                                    {/* Connector Line (desktop) */}
                                    {index < steps.length - 1 && (
                                        <div className="hidden md:block absolute top-12 left-1/2 w-full h-0.5 bg-gradient-to-r from-turquoise/50 to-malachite/50" />
                                    )}

                                    {/* Step Card */}
                                    <div className="relative glass-card p-6 text-center h-full">
                                        {/* Step Number Badge */}
                                        <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-gradient-to-br from-turquoise to-malachite flex items-center justify-center text-white font-bold text-sm">
                                            {step.number}
                                        </div>

                                        {/* Icon */}
                                        <div
                                            className="w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center mt-2"
                                            style={{
                                                backgroundColor: step.color === 'turquoise' ? 'rgba(20, 184, 166, 0.15)' : 'rgba(22, 163, 74, 0.15)',
                                            }}
                                        >
                                            <Icon
                                                className="w-8 h-8"
                                                style={{ color: step.color === 'turquoise' ? '#14b8a6' : '#16a34a' }}
                                            />
                                        </div>

                                        {/* Title */}
                                        <h3 className="text-lg font-semibold text-white mb-2">
                                            {step.title}
                                        </h3>

                                        {/* Description */}
                                        <p className="font-arabic text-sm text-gray-300" dir="rtl">
                                            {step.description}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Tutorial Card */}
                <div className="max-w-3xl mx-auto mt-16">
                    <div className="glass-card p-8 md:p-10">
                        <div className="flex flex-col md:flex-row items-center gap-6">
                            {/* Video Placeholder */}
                            <div className="w-full md:w-1/3 aspect-video bg-white/5 rounded-xl flex items-center justify-center border border-white/10 group cursor-pointer hover:border-turquoise/50 transition-colors">
                                <div className="w-16 h-16 rounded-full bg-turquoise/20 flex items-center justify-center group-hover:bg-turquoise/30 transition-colors">
                                    <PlayCircle className="w-10 h-10 text-turquoise" />
                                </div>
                            </div>

                            {/* Tutorial Content */}
                            <div className="flex-1 text-center md:text-left">
                                <div className="inline-flex items-center gap-2 px-3 py-1 bg-malachite/10 border border-malachite/30 rounded-full mb-4">
                                    <span className="text-sm text-malachite font-medium">{t('tutorialTitle')}</span>
                                </div>
                                <p className="text-gray-300 mb-4">
                                    {t('tutorialDesc')}
                                </p>
                                <button className="btn-secondary text-sm">
                                    {t('watchVideo')}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
