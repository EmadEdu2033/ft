import { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

// Translations object
const translations = {
    en: {
        // Header
        programs: 'Programs',
        aiCareerCoach: 'AI Career Coach',
        howItWorks: 'How it works',
        resources: 'Resources for teachers',
        aboutContact: 'About / Contact',
        startFreeRoadmap: 'Start free AI roadmap',

        // Hero
        eyebrow: 'AI-powered career platform for teachers',
        heroTitle: 'Upgrade Your Teaching Career',
        heroSubtitle: 'أهلاً بك في مستقبلك المهني كمعلم في عصر الذكاء الاصطناعي',
        heroDescription: 'FutureTeach helps teachers in Egypt & MENA get a clear AI-powered roadmap. We recommend programs like Virtual Labs, STEAM Diploma, and Generative AI for Educators to help you increase income, work in better schools, and reduce burnout.',
        getFreePlan: 'Get your free AI career roadmap',
        getFreePlanAr: 'ابدأ التقييم المجاني الآن',
        explorePrograms: 'Explore programs',

        // AI Coach Section
        aiCoachTitle: 'FutureTeach AI Career Coach',
        aiCoachSubtitle: 'Your personal AI assistant that asks smart questions, analyzes your profile, pain points, and goals, then recommends a personalized roadmap and the best FutureTeach programs for you.',
        aiCoachBullet1: 'Understand your current situation (subject, experience, income)',
        aiCoachBullet2: 'Identify your biggest challenges (burnout, income, engagement…)',
        aiCoachBullet3: 'Get a clear, step-by-step learning & career plan',
        tryAiCoach: 'Try the AI Career Coach (Free)',
        tryAiCoachAr: 'جرّب أداة FutureTeach AI Career Coach',

        // How It Works
        howItWorksTitle: 'How FutureTeach Works',
        howItWorksSubtitle: 'كيف تستخدم FutureTeach خطوة بخطوة',
        step1Title: 'Create your profile',
        step1Desc: 'أخبرنا عن المادة التي تدرّسها وخبرتك ودخلك الحالي',
        step2Title: 'Take the AI Career Coach assessment',
        step2Desc: 'جاوب على أسئلة بسيطة عن التحديات وأهدافك',
        step3Title: 'Get your personalized roadmap',
        step3Desc: 'استلم خطة واضحة بالبرامج و المسارات المناسبة لك',
        step4Title: 'Start learning & upgrading',
        step4Desc: 'انضم للبرامج المقترحة و تابع تقدمك',
        tutorialTitle: 'Tutorial',
        tutorialDesc: 'Navigate easily: Use the top menu for Programs, click "Try AI Career Coach" for your personalized assessment, or scroll down to contact a human advisor.',
        watchVideo: 'Watch Video Tutorial',

        // Programs
        programsTitle: 'Our Programs',
        programsSubtitle: 'Professional diplomas and certifications designed specifically for educators',
        viewDetails: 'View Details',
        downloadSyllabus: 'Download Syllabus',
        applyNow: 'Apply Now',
        perfectFor: 'Perfect for you if...',
        keyOutcomes: 'Key Outcomes',
        duration: 'Duration',

        // Virtual Labs Program
        virtualLabsTitle: 'Virtual Labs for Science Teachers',
        virtualLabsDuration: '12 weeks',
        virtualLabsDesc: 'Master virtual laboratory tools and simulations to create engaging, interactive science lessons without expensive physical equipment.',
        virtualLabsPerfect1: 'You teach Physics, Chemistry, or Biology',
        virtualLabsPerfect2: 'Your school lacks proper lab equipment',
        virtualLabsPerfect3: 'You want to make science more interactive',
        virtualLabsOutcome1: 'Run 50+ virtual experiments',
        virtualLabsOutcome2: 'Increase student engagement by 40%',
        virtualLabsOutcome3: 'Certificate recognized by MOE',

        // STEAM Program
        steamTitle: 'STEAM Education Diploma',
        steamDuration: '16 weeks',
        steamDesc: 'Comprehensive diploma in Science, Technology, Engineering, Arts, and Mathematics education methodology for the modern classroom.',
        steamPerfect1: 'You want to integrate multiple subjects',
        steamPerfect2: 'You\'re interested in project-based learning',
        steamPerfect3: 'You want to prepare students for future careers',
        steamOutcome1: 'Design cross-curricular projects',
        steamOutcome2: 'Apply design thinking in education',
        steamOutcome3: 'Official STEAM Educator certification',

        // GenAI Program
        genaiTitle: 'Generative AI for Educators Diploma',
        genaiDuration: '8 weeks',
        genaiDesc: 'Learn to leverage AI tools like ChatGPT, DALL-E, and others to create lesson plans, assessments, and personalized learning experiences.',
        genaiPerfect1: 'You want to save time on lesson planning',
        genaiPerfect2: 'You\'re curious about AI in education',
        genaiPerfect3: 'You want to stay ahead of the curve',
        genaiOutcome1: 'Create AI-powered lesson plans',
        genaiOutcome2: 'Generate custom assessments instantly',
        genaiOutcome3: 'AI Ethics & Safety certification',

        // Value Section
        valueTitle: 'Our Impact',
        valueSubtitle: 'Transforming teaching careers across the MENA region',
        stat1Number: '500+',
        stat1Label: 'Teachers Trained',
        stat2Number: '92%',
        stat2Label: 'Report Career Improvement',
        stat3Number: '50%',
        stat3Label: 'Average Income Increase',
        stat4Number: '15+',
        stat4Label: 'Countries Reached',
        testimonial1: '"FutureTeach completely changed my career. The AI roadmap showed me exactly what I needed."',
        testimonial1Author: 'Fatima A., Science Teacher, Cairo',
        testimonial2: '"The Virtual Labs program helped me engage my students like never before."',
        testimonial2Author: 'Ahmed M., Physics Teacher, Alexandria',

        // Resources
        resourcesTitle: 'Resources for Teachers',
        resourcesSubtitle: 'Free tools and templates to enhance your teaching',
        aiLessonTemplates: 'AI Lesson Templates',
        aiLessonDesc: 'Ready-to-use lesson plans enhanced with AI',
        virtualLabScenarios: 'Virtual Lab Scenarios',
        virtualLabDesc: 'Interactive science experiments',
        assessmentRubrics: 'Assessment Rubrics',
        assessmentDesc: 'Standards-aligned grading tools',
        teacherToolkit: 'Teacher Toolkit',
        toolkitDesc: 'Essential digital tools for educators',
        comingSoon: 'Coming Soon',
        downloadSample: 'Download Sample',

        // FAQ
        faqTitle: 'Frequently Asked Questions',
        faq1Q: 'Do I need strong tech skills?',
        faq1A: 'No! Our programs are designed for teachers at all tech levels. We provide step-by-step guidance and support throughout your journey.',
        faq2Q: 'How long does each program take?',
        faq2A: 'Programs range from 8-16 weeks, with flexible schedules designed for busy teachers. You can learn at your own pace.',
        faq3Q: 'Is the AI roadmap really free?',
        faq3A: 'Yes! The AI Career Coach assessment is completely free. You\'ll get a personalized roadmap with no obligations.',
        faq4Q: 'Is there support in Arabic?',
        faq4A: 'Absolutely! All our programs and support are available in both Arabic and English. نعم، جميع برامجنا متاحة باللغة العربية.',
        faq5Q: 'Are certificates recognized?',
        faq5A: 'Yes, our certificates are recognized by Ministries of Education across the MENA region and by international educational organizations.',
        faq6Q: 'Can I get a refund if I\'m not satisfied?',
        faq6A: 'We offer a 14-day money-back guarantee on all our programs. If you\'re not satisfied, you\'ll receive a full refund.',
        faq7Q: 'How do I get support during the program?',
        faq7A: 'You\'ll have access to live Q&A sessions, a dedicated mentor, and our community forum. Support is available in Arabic and English.',
        faq8Q: 'Can I access the content after completing the program?',
        faq8A: 'Yes! You\'ll have lifetime access to all course materials and future updates.',

        // Footer
        footerMission: 'Empowering teachers with AI-powered tools and professional development to transform education across the MENA region.',
        quickLinks: 'Quick Links',
        newsletter: 'Stay Updated',
        newsletterPlaceholder: 'Enter your email',
        subscribe: 'Subscribe',
        copyright: '© 2025 FutureTeach. All rights reserved.',
        followUs: 'Follow Us',
    },
    ar: {
        // Header
        programs: 'البرامج',
        aiCareerCoach: 'مُدرب المهنة الذكي',
        howItWorks: 'كيف يعمل',
        resources: 'موارد للمعلمين',
        aboutContact: 'عنا / تواصل',
        startFreeRoadmap: 'ابدأ خريطة طريقك المجانية',

        // Hero
        eyebrow: 'منصة مهنية مدعومة بالذكاء الاصطناعي للمعلمين',
        heroTitle: 'طوّر مسيرتك المهنية كمعلم',
        heroSubtitle: 'Welcome to your professional future as a teacher in the age of AI',
        heroDescription: 'FutureTeach يساعد المعلمين في مصر والشرق الأوسط في الحصول على خارطة طريق واضحة مدعومة بالذكاء الاصطناعي. نوصي ببرامج مثل المختبرات الافتراضية، دبلوم STEAM، والذكاء الاصطناعي التوليدي للمعلمين لمساعدتك على زيادة الدخل والعمل في مدارس أفضل وتقليل الإرهاق.',
        getFreePlan: 'احصل على خريطة طريقك المهنية المجانية',
        getFreePlanAr: 'Start your free assessment now',
        explorePrograms: 'استكشف البرامج',

        // ... (remaining Arabic translations would follow the same pattern)
    }
};

export function LanguageProvider({ children }) {
    const [language, setLanguage] = useState(() => {
        if (typeof window !== 'undefined') {
            return localStorage.getItem('futureteach-lang') || 'en';
        }
        return 'en';
    });

    useEffect(() => {
        localStorage.setItem('futureteach-lang', language);
        document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
        document.documentElement.lang = language;
    }, [language]);

    const t = (key) => {
        return translations[language]?.[key] || translations.en[key] || key;
    };

    const toggleLanguage = () => {
        setLanguage(prev => prev === 'en' ? 'ar' : 'en');
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
}

export default LanguageContext;
