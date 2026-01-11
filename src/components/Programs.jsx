import { FlaskConical, Compass, BrainCircuit } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import ProgramCard from './ProgramCard';

export default function Programs() {
    const { t } = useLanguage();

    const programs = [
        {
            id: 'virtual-labs',
            icon: '🔬',
            iconComponent: FlaskConical,
            title: t('virtualLabsTitle'),
            duration: t('virtualLabsDuration'),
            description: t('virtualLabsDesc'),
            perfectFor: [
                t('virtualLabsPerfect1'),
                t('virtualLabsPerfect2'),
                t('virtualLabsPerfect3'),
            ],
            outcomes: [
                t('virtualLabsOutcome1'),
                t('virtualLabsOutcome2'),
                t('virtualLabsOutcome3'),
            ],
            gradient: 'from-blue-500/20 to-turquoise/20',
            borderColor: 'border-turquoise/30',
        },
        {
            id: 'steam',
            icon: '⚙️',
            iconComponent: Compass,
            title: t('steamTitle'),
            duration: t('steamDuration'),
            description: t('steamDesc'),
            perfectFor: [
                t('steamPerfect1'),
                t('steamPerfect2'),
                t('steamPerfect3'),
            ],
            outcomes: [
                t('steamOutcome1'),
                t('steamOutcome2'),
                t('steamOutcome3'),
            ],
            gradient: 'from-purple-500/20 to-malachite/20',
            borderColor: 'border-malachite/30',
        },
        {
            id: 'genai',
            icon: '🤖',
            iconComponent: BrainCircuit,
            title: t('genaiTitle'),
            duration: t('genaiDuration'),
            description: t('genaiDesc'),
            perfectFor: [
                t('genaiPerfect1'),
                t('genaiPerfect2'),
                t('genaiPerfect3'),
            ],
            outcomes: [
                t('genaiOutcome1'),
                t('genaiOutcome2'),
                t('genaiOutcome3'),
            ],
            gradient: 'from-emerald-500/20 to-cyan-500/20',
            borderColor: 'border-cyan-500/30',
        },
    ];

    return (
        <section id="programs" className="section relative overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-b from-navy-950 via-primary-950/50 to-navy-950" />

            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-turquoise/5 rounded-full blur-[150px]" />

            <div className="container mx-auto px-4 md:px-6 relative z-10">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-malachite/10 border border-malachite/30 rounded-full mb-6">
                        <span className="text-sm text-malachite font-medium">Professional Development</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
                        {t('programsTitle')}
                    </h2>
                    <p className="text-lg text-gray-400 max-w-2xl mx-auto">
                        {t('programsSubtitle')}
                    </p>
                </div>

                {/* Programs Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {programs.map((program) => (
                        <ProgramCard key={program.id} program={program} />
                    ))}
                </div>

                {/* Bottom CTA */}
                <div className="text-center mt-12">
                    <p className="text-gray-400 mb-4">
                        Not sure which program is right for you?
                    </p>
                    <a
                        href="#ai-coach"
                        onClick={(e) => {
                            e.preventDefault();
                            document.querySelector('#ai-coach')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="btn-primary inline-flex items-center gap-2"
                    >
                        <span>Take the free AI assessment</span>
                        <BrainCircuit className="w-5 h-5" />
                    </a>
                </div>
            </div>
        </section>
    );
}
