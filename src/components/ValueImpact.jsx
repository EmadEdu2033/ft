import { Users, Clock, TrendingUp, Globe, GraduationCap, Quote } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function ValueImpact() {
    const { t } = useLanguage();

    const stats = [
        {
            number: t('stat1Number'),
            label: t('stat1Label'),
            icon: GraduationCap,
            color: 'turquoise',
        },
        {
            number: t('stat2Number'),
            label: t('stat2Label'),
            icon: TrendingUp,
            color: 'malachite',
        },
        {
            number: t('stat3Number'),
            label: t('stat3Label'),
            icon: Clock,
            color: 'turquoise',
        },
        {
            number: t('stat4Number'),
            label: t('stat4Label'),
            icon: Globe,
            color: 'malachite',
        },
    ];

    const testimonials = [
        {
            quote: t('testimonial1'),
            author: t('testimonial1Author'),
            icon: Users,
        },
        {
            quote: t('testimonial2'),
            author: t('testimonial2Author'),
            icon: Users,
        },
    ];

    return (
        <section className="section relative overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-b from-navy-950 to-primary-950" />

            <div className="container mx-auto px-4 md:px-6 relative z-10">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
                        {t('valueTitle')}
                    </h2>
                    <p className="text-lg text-gray-400">
                        {t('valueSubtitle')}
                    </p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
                    {stats.map((stat, index) => {
                        const Icon = stat.icon;
                        return (
                            <div
                                key={index}
                                className="glass-card p-6 text-center"
                            >
                                <div
                                    className="w-12 h-12 mx-auto mb-3 rounded-xl flex items-center justify-center"
                                    style={{
                                        backgroundColor: stat.color === 'turquoise' ? 'rgba(20, 184, 166, 0.15)' : 'rgba(22, 163, 74, 0.15)',
                                    }}
                                >
                                    <Icon
                                        className="w-6 h-6"
                                        style={{ color: stat.color === 'turquoise' ? '#14b8a6' : '#16a34a' }}
                                    />
                                </div>
                                <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                                    {stat.number}
                                </div>
                                <div className="text-sm text-gray-400">
                                    {stat.label}
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Testimonials */}
                <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                    {testimonials.map((testimonial, index) => (
                        <div
                            key={index}
                            className="glass-card p-6 md:p-8"
                        >
                            {/* Quote Icon */}
                            <div className="mb-4">
                                <Quote className="w-8 h-8 text-turquoise opacity-50" />
                            </div>

                            {/* Quote */}
                            <p className="text-gray-200 text-lg mb-6 leading-relaxed">
                                {testimonial.quote}
                            </p>

                            {/* Author */}
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-turquoise/20 to-malachite/20 flex items-center justify-center">
                                    <Users className="w-6 h-6 text-turquoise" />
                                </div>
                                <div>
                                    <div className="text-white font-medium">{testimonial.author.split(',')[0]}</div>
                                    <div className="text-sm text-gray-500">{testimonial.author.split(',').slice(1).join(',')}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Disclaimer */}
                <p className="text-center text-xs text-gray-600 mt-8">
                    * Statistics are illustrative placeholders
                </p>
            </div>
        </section>
    );
}
