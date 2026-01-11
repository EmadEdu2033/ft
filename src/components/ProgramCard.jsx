import { Sparkles, Target, Check, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function ProgramCard({ program }) {
    const { t } = useLanguage();

    return (
        <div className={`glass-card p-6 md:p-8 border-t-4 ${program.borderColor} hover:scale-[1.02] transition-transform duration-300`}>
            {/* Header */}
            <div className="flex items-start justify-between mb-6">
                <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center"
                    style={{
                        backgroundColor: program.gradient.includes('turquoise') ? 'rgba(20, 184, 166, 0.15)' :
                            program.gradient.includes('malachite') ? 'rgba(22, 163, 74, 0.15)' :
                                'rgba(139, 92, 246, 0.15)',
                    }}
                >
                    {program.iconComponent ? (
                        <program.iconComponent
                            className="w-7 h-7"
                            style={{
                                color: program.gradient.includes('turquoise') ? '#14b8a6' :
                                    program.gradient.includes('malachite') ? '#16a34a' :
                                        '#8b5cf6',
                            }}
                        />
                    ) : (
                        <span className="text-3xl">{program.icon}</span>
                    )}
                </div>
                <div className="px-3 py-1 bg-white/10 rounded-full">
                    <span className="text-xs text-gray-300">{t('duration')}: {program.duration}</span>
                </div>
            </div>

            {/* Title & Description */}
            <h3 className="text-xl font-bold text-white mb-3">
                {program.title}
            </h3>
            <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                {program.description}
            </p>

            {/* Perfect For Section */}
            <div className="mb-6">
                <h4 className="text-sm font-semibold text-turquoise mb-3 flex items-center gap-2">
                    <Sparkles className="w-4 h-4" />
                    {t('perfectFor')}
                </h4>
                <ul className="space-y-2">
                    {program.perfectFor.map((item, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm text-gray-300">
                            <ShieldCheck className="w-4 h-4 text-malachite flex-shrink-0 mt-0.5" />
                            <span>{item}</span>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Key Outcomes Section */}
            <div className="mb-6">
                <h4 className="text-sm font-semibold text-malachite mb-3 flex items-center gap-2">
                    <Target className="w-4 h-4" />
                    {t('keyOutcomes')}
                </h4>
                <ul className="space-y-2">
                    {program.outcomes.map((item, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm text-gray-300">
                            <Check className="w-4 h-4 text-turquoise flex-shrink-0 mt-0.5" />
                            <span>{item}</span>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
                <button className="btn-primary text-sm py-3 flex-1">
                    {t('applyNow')}
                </button>
                <button className="btn-secondary text-sm py-3 flex-1">
                    {t('downloadSyllabus')}
                </button>
            </div>
        </div>
    );
}
