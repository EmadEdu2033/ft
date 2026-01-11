import { useState, useRef, useEffect } from 'react';
import { LogIn, LogOut, User, Menu, X, Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import AuthModal from './AuthModal';

// Liquid Glass Logo Component with Apple iOS Effects
function LiquidGlassLogo() {
    const containerRef = useRef(null);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [isHovering, setIsHovering] = useState(false);

    useEffect(() => {
        const handleMouseMove = (e) => {
            if (!containerRef.current || !isHovering) return;

            const rect = containerRef.current.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;

            const x = (e.clientX - centerX) / 20;
            const y = (e.clientY - centerY) / 20;

            setMousePosition({ x, y });
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, [isHovering]);

    return (
        <div
            ref={containerRef}
            className="glass-container interactive relative cursor-pointer"
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => {
                setIsHovering(false);
                setMousePosition({ x: 0, y: 0 });
            }}
            style={{
                transform: isHovering
                    ? `perspective(1000px) rotateY(${mousePosition.x}deg) rotateX(${-mousePosition.y}deg)`
                    : 'perspective(1000px) rotateY(0deg) rotateX(0deg)',
                transition: isHovering ? 'transform 0.1s ease-out' : 'transform 0.4s ease-out',
            }}
        >
            <div className="lens-edge lens-edge-outer" />
            <div className="glass-logo w-12 h-12 md:w-14 md:h-14 flex items-center justify-center p-1">
                <img
                    src="/images/logo.png"
                    alt="FutureTeach Logo"
                    className="w-full h-full object-contain rounded-full"
                    style={{
                        filter: isHovering ? 'brightness(1.1) saturate(1.1)' : 'brightness(1)',
                        transition: 'filter 0.3s ease',
                    }}
                />
            </div>
            <div className="lens-edge lens-edge-inner" />
            <div className="lens-edge lens-highlight" />
            <div className="lens-edge lens-refraction" />
        </div>
    );
}

export default function Header() {
    const { language, toggleLanguage, t } = useLanguage();
    const { user, logout, isAuthenticated } = useAuth();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
    const [authMode, setAuthMode] = useState('login');

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { href: '#programs', label: t('programs') },
        { href: '#ai-coach', label: t('aiCareerCoach') },
        { href: '#how-it-works', label: t('howItWorks') },
        { href: '#resources', label: t('resources') },
        { href: '#faq', label: t('aboutContact') },
    ];

    const scrollToSection = (href) => {
        const element = document.querySelector(href);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
        setIsMobileMenuOpen(false);
    };

    const openAuthModal = (mode) => {
        setAuthMode(mode);
        setIsAuthModalOpen(true);
    };

    return (
        <>
            <header
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
                        ? 'bg-navy-900/95 backdrop-blur-lg shadow-lg shadow-black/20'
                        : 'bg-transparent'
                    }`}
            >
                <div className="container mx-auto px-4 md:px-6">
                    <nav className="flex items-center justify-between h-16 md:h-20">
                        {/* Logo */}
                        <a
                            href="#"
                            className="flex items-center gap-3 group"
                            onClick={(e) => {
                                e.preventDefault();
                                window.scrollTo({ top: 0, behavior: 'smooth' });
                            }}
                        >
                            <LiquidGlassLogo />
                            <span className="font-bold text-xl md:text-2xl text-white group-hover:text-light-green transition-colors">
                                Future<span className="gradient-text">Teach</span>
                            </span>
                        </a>

                        {/* Desktop Navigation */}
                        <div className="hidden lg:flex items-center gap-1">
                            {navLinks.map((link) => (
                                <a
                                    key={link.href}
                                    href={link.href}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        scrollToSection(link.href);
                                    }}
                                    className="px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-200"
                                >
                                    {link.label}
                                </a>
                            ))}
                        </div>

                        {/* Right Side Actions */}
                        <div className="flex items-center gap-3">
                            {/* Language Toggle */}
                            <button
                                onClick={toggleLanguage}
                                className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-gray-300 hover:text-white border border-white/20 hover:border-white/40 rounded-lg transition-all"
                                title="Toggle Language"
                            >
                                <Globe className="w-4 h-4" />
                                <span className={language === 'en' ? 'text-turquoise' : ''}>EN</span>
                                <span className="text-gray-500">|</span>
                                <span className={language === 'ar' ? 'text-turquoise' : ''}>AR</span>
                            </button>

                            {/* Auth Buttons */}
                            {isAuthenticated ? (
                                <div className="hidden md:flex items-center gap-2">
                                    <div className="flex items-center gap-2 px-3 py-1.5 bg-white/5 rounded-lg">
                                        <User className="w-4 h-4 text-turquoise" />
                                        <span className="text-sm text-white">{user?.name?.split(' ')[0] || 'User'}</span>
                                    </div>
                                    <button
                                        onClick={logout}
                                        className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-gray-300 hover:text-white hover:bg-white/10 rounded-lg transition-all"
                                    >
                                        <LogOut className="w-4 h-4" />
                                        <span>Logout</span>
                                    </button>
                                </div>
                            ) : (
                                <div className="hidden md:flex items-center gap-2">
                                    <button
                                        onClick={() => openAuthModal('login')}
                                        className="flex items-center gap-1.5 px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-white/10 rounded-lg transition-all"
                                    >
                                        <LogIn className="w-4 h-4" />
                                        <span>Sign In</span>
                                    </button>
                                    <button
                                        onClick={() => openAuthModal('register')}
                                        className="btn-primary text-sm py-2 px-4"
                                    >
                                        Get Started
                                    </button>
                                </div>
                            )}

                            {/* Mobile Menu Button */}
                            <button
                                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                                className="lg:hidden p-2 text-white hover:bg-white/10 rounded-lg transition-colors"
                                aria-label="Toggle menu"
                            >
                                {isMobileMenuOpen ? (
                                    <X className="w-6 h-6" />
                                ) : (
                                    <Menu className="w-6 h-6" />
                                )}
                            </button>
                        </div>
                    </nav>

                    {/* Mobile Menu */}
                    <div
                        className={`lg:hidden overflow-hidden transition-all duration-300 ${isMobileMenuOpen ? 'max-h-[500px] pb-4' : 'max-h-0'
                            }`}
                    >
                        <div className="flex flex-col gap-2 pt-2 border-t border-white/10">
                            {navLinks.map((link) => (
                                <a
                                    key={link.href}
                                    href={link.href}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        scrollToSection(link.href);
                                    }}
                                    className="px-4 py-3 text-gray-300 hover:text-white hover:bg-white/10 rounded-lg transition-all"
                                >
                                    {link.label}
                                </a>
                            ))}

                            <div className="flex items-center gap-3 px-4 pt-3 border-t border-white/10">
                                <button
                                    onClick={toggleLanguage}
                                    className="flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-gray-300 border border-white/20 rounded-lg"
                                >
                                    <Globe className="w-4 h-4" />
                                    <span className={language === 'en' ? 'text-turquoise' : ''}>EN</span>
                                    <span className="text-gray-500">|</span>
                                    <span className={language === 'ar' ? 'text-turquoise' : ''}>AR</span>
                                </button>

                                {isAuthenticated ? (
                                    <button
                                        onClick={() => {
                                            logout();
                                            setIsMobileMenuOpen(false);
                                        }}
                                        className="flex items-center gap-1.5 px-4 py-2 text-sm text-gray-300 hover:text-white border border-white/20 rounded-lg"
                                    >
                                        <LogOut className="w-4 h-4" />
                                        <span>Logout</span>
                                    </button>
                                ) : (
                                    <>
                                        <button
                                            onClick={() => {
                                                openAuthModal('login');
                                                setIsMobileMenuOpen(false);
                                            }}
                                            className="flex items-center gap-1.5 px-4 py-2 text-sm text-gray-300 hover:text-white border border-white/20 rounded-lg"
                                        >
                                            <LogIn className="w-4 h-4" />
                                            <span>Sign In</span>
                                        </button>
                                        <button
                                            onClick={() => {
                                                openAuthModal('register');
                                                setIsMobileMenuOpen(false);
                                            }}
                                            className="btn-primary text-sm py-2 px-4 flex-1 text-center"
                                        >
                                            Get Started
                                        </button>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* Auth Modal */}
            <AuthModal
                isOpen={isAuthModalOpen}
                onClose={() => setIsAuthModalOpen(false)}
                initialMode={authMode}
            />
        </>
    );
}
