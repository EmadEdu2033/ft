import { Zap, DollarSign, Target, Award } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Hero() {
    const { t } = useLanguage();

    const scrollToSection = (sectionId) => {
        const element = document.querySelector(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
            {/* Background Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-navy-900 via-primary-900 to-navy-900" />

            {/* Animated Background Orbs */}
            <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-turquoise/20 rounded-full blur-[120px] animate-pulse" />
            <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-malachite/20 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '-2s' }} />

            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    {/* Left Column - Text Content */}
                    <div className="text-center lg:text-left order-2 lg:order-1">
                        {/* Eyebrow */}
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full mb-6 backdrop-blur-sm">
                            <span className="w-2 h-2 bg-turquoise rounded-full animate-pulse" />
                            <span className="text-sm text-gray-300">{t('eyebrow')}</span>
                        </div>

                        {/* Main Heading */}
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
                            FutureTeach – <span className="gradient-text">{t('heroTitle')}</span>
                        </h1>

                        {/* Arabic Subheading */}
                        <p className="font-arabic text-xl md:text-2xl text-light-green/90 mb-6 leading-relaxed" dir="rtl">
                            {t('heroSubtitle')}
                        </p>

                        {/* Description */}
                        <p className="text-lg text-gray-300 mb-8 leading-relaxed max-w-xl mx-auto lg:mx-0">
                            {t('heroDescription')}
                        </p>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
                            <button
                                onClick={() => scrollToSection('#ai-coach')}
                                className="btn-primary text-base md:text-lg group flex items-center justify-center gap-2"
                            >
                                <span>{t('getFreePlan')}</span>
                                <svg
                                    className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </button>
                            <button
                                onClick={() => scrollToSection('#programs')}
                                className="btn-secondary text-base md:text-lg"
                            >
                                {t('explorePrograms')}
                            </button>
                        </div>

                        {/* Arabic CTA Text */}
                        <p className="font-arabic text-turquoise text-lg" dir="rtl">
                            {t('getFreePlanAr')}
                        </p>
                    </div>

                    {/* Right Column - Hero Image */}
                    <div className="relative order-1 lg:order-2">
                        {/* Image Container with Gradient Background */}
                        <div className="relative">
                            {/* Background Gradient Circle - positioned to blend with next section */}
                            <div className="absolute inset-0 bg-gradient-to-br from-turquoise/30 to-malachite/30 rounded-full blur-3xl scale-110" />

                            {/* Main Image Container - positioned lower so bottom touches next section */}
                            <div className="relative z-10 flex justify-center">
                                <img
                                    src="/images/hero-teacher.webp"
                                    alt="Professional teacher with tablet"
                                    className="w-full max-w-lg mx-auto drop-shadow-2xl object-contain"
                                    style={{
                                        marginBottom: '-80px', /* Push image down to touch the blue section */
                                    }}
                                    onError={(e) => {
                                        e.target.style.display = 'none';
                                        e.target.nextSibling.style.display = 'flex';
                                    }}
                                />
                                {/* Fallback Placeholder */}
                                <div
                                    className="hidden w-full max-w-lg mx-auto aspect-square bg-gradient-to-br from-turquoise/20 to-malachite/20 rounded-3xl items-center justify-center border border-white/10"
                                >
                                    <div className="text-center p-8">
                                        <div className="w-24 h-24 mx-auto mb-4 bg-white/10 rounded-full flex items-center justify-center">
                                            <svg className="w-12 h-12 text-turquoise" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                            </svg>
                                        </div>
                                        <p className="text-gray-400 text-sm">Hero Image</p>
                                    </div>
                                </div>
                            </div>

                            {/* Floating UI Badges with Lucide Icons */}
                            <div className="absolute top-8 -left-4 glass-card px-4 py-2 animate-float">
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 rounded-full bg-yellow-500/20 flex items-center justify-center">
                                        <Zap className="w-4 h-4 text-yellow-400" />
                                    </div>
                                    <span className="text-sm font-medium text-white">+50% time saved</span>
                                </div>
                            </div>

                            <div className="absolute top-1/3 -right-2 md:-right-8 glass-card px-4 py-2 animate-float" style={{ animationDelay: '-2s' }}>
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
                                        <DollarSign className="w-4 h-4 text-green-400" />
                                    </div>
                                    <span className="text-sm font-medium text-white">New income opportunities</span>
                                </div>
                            </div>

                            <div className="absolute bottom-24 -left-4 glass-card px-4 py-2 animate-float" style={{ animationDelay: '-4s' }}>
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 rounded-full bg-turquoise/20 flex items-center justify-center">
                                        <Target className="w-4 h-4 text-turquoise" />
                                    </div>
                                    <span className="text-sm font-medium text-white">Personalized roadmap</span>
                                </div>
                            </div>

                            <div className="absolute bottom-12 right-8 glass-card px-4 py-2 animate-float" style={{ animationDelay: '-3s' }}>
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center">
                                        <Award className="w-4 h-4 text-purple-400" />
                                    </div>
                                    <span className="text-sm font-medium text-white">Certified programs</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
                <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-1">
                    <div className="w-1.5 h-3 bg-turquoise rounded-full animate-pulse" />
                </div>
            </div>
        </section>
    );
}
