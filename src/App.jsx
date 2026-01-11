import { LanguageProvider } from './context/LanguageContext';
import { AuthProvider } from './context/AuthContext';
import Header from './components/Header';
import Hero from './components/Hero';
import AICareerCoachSection from './components/AICareerCoachSection';
import HowItWorks from './components/HowItWorks';
import Programs from './components/Programs';
import ValueImpact from './components/ValueImpact';
import Resources from './components/Resources';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

function App() {
    return (
        <AuthProvider>
            <LanguageProvider>
                <div className="min-h-screen">
                    {/* Animated Background */}
                    <div className="animated-bg" />

                    {/* Header */}
                    <Header />

                    {/* Main Content */}
                    <main>
                        {/* Hero Section */}
                        <Hero />

                        {/* AI Career Coach Section */}
                        <AICareerCoachSection />

                        {/* How It Works Section */}
                        <HowItWorks />

                        {/* Programs Section */}
                        <Programs />

                        {/* Value & Impact Section */}
                        <ValueImpact />

                        {/* Resources Section */}
                        <Resources />

                        {/* FAQ Section */}
                        <FAQ />
                    </main>

                    {/* Footer */}
                    <Footer />
                </div>
            </LanguageProvider>
        </AuthProvider>
    );
}

export default App;
