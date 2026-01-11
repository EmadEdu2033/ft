import { FileText, FlaskConical, ClipboardCheck, Wrench, Download, Clock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Resources() {
    const { t } = useLanguage();

    const resources = [
        {
            icon: FileText,
            color: 'turquoise',
            title: t('aiLessonTemplates'),
            description: t('aiLessonDesc'),
            status: 'available',
        },
        {
            icon: FlaskConical,
            color: 'malachite',
            title: t('virtualLabScenarios'),
            description: t('virtualLabDesc'),
            status: 'available',
        },
        {
            icon: ClipboardCheck,
            color: 'turquoise',
            title: t('assessmentRubrics'),
            description: t('assessmentDesc'),
            status: 'coming',
        },
        {
            icon: Wrench,
            color: 'malachite',
            title: t('teacherToolkit'),
            description: t('toolkitDesc'),
            status: 'coming',
        },
    ];

    return (
        <section id="resources" className="section relative overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-b from-primary-950 to-navy-950" />

            <div className="container mx-auto px-4 md:px-6 relative z-10">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-turquoise/10 border border-turquoise/30 rounded-full mb-6">
                        <span className="text-sm text-turquoise font-medium">Free Resources</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
                        {t('resourcesTitle')}
                    </h2>
                    <p className="text-lg text-gray-400 max-w-2xl mx-auto">
                        {t('resourcesSubtitle')}
                    </p>
                </div>

                {/* Resources Grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {resources.map((resource, index) => {
                        const Icon = resource.icon;
                        return (
                            <div
                                key={index}
                                className="glass-card p-6 relative overflow-hidden group"
                            >
                                {/* Status Badge */}
                                {resource.status === 'coming' && (
                                    <div className="absolute top-4 right-4">
                                        <span className="flex items-center gap-1 px-2 py-1 bg-orange-500/20 text-orange-400 text-xs rounded-full">
                                            <Clock className="w-3 h-3" />
                                            {t('comingSoon')}
                                        </span>
                                    </div>
                                )}

                                {/* Icon */}
                                <div
                                    className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"
                                    style={{
                                        backgroundColor: resource.color === 'turquoise' ? 'rgba(20, 184, 166, 0.15)' : 'rgba(22, 163, 74, 0.15)',
                                    }}
                                >
                                    <Icon
                                        className="w-7 h-7"
                                        style={{ color: resource.color === 'turquoise' ? '#14b8a6' : '#16a34a' }}
                                    />
                                </div>

                                {/* Content */}
                                <h3 className="text-lg font-semibold text-white mb-2">
                                    {resource.title}
                                </h3>
                                <p className="text-sm text-gray-400 mb-4">
                                    {resource.description}
                                </p>

                                {/* Action */}
                                <button
                                    className={`text-sm font-medium ${resource.status === 'coming'
                                            ? 'text-gray-500 cursor-not-allowed'
                                            : 'text-turquoise hover:text-light-green'
                                        } transition-colors flex items-center gap-2`}
                                    disabled={resource.status === 'coming'}
                                >
                                    {resource.status === 'coming' ? t('comingSoon') : t('downloadSample')}
                                    {resource.status !== 'coming' && (
                                        <Download className="w-4 h-4" />
                                    )}
                                </button>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
