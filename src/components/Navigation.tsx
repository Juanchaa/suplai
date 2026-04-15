import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import LanguageSelector from './LanguageSelector';

const Navigation = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { t } = useTranslation();

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { href: '/', label: t('nav.home') },
    { href: '/quienes-somos', label: t('nav.about') },
    { href: '/lineas-negocio', label: t('nav.solutions') },
    { href: '/sectores', label: t('nav.sectors') },
    { href: '/blog', label: t('nav.blog') },
    { href: '/contacto', label: t('nav.contact') },
  ];

  const isActive = (path: string) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-lg py-3">
        <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2">
              <img
                src="/logo-suplai.png"
                alt="SUPLAI"
                className="h-10 w-auto"
              />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`text-sm font-medium transition-colors hover:text-suplai-orange ${
                    isActive(link.href)
                      ? 'text-suplai-orange'
                      : 'text-suplai-gray-dark'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* CTA Button & Language Selector */}
            <div className="hidden lg:flex items-center gap-4">
              <LanguageSelector />
              <Link to="/contacto">
                <Button className="bg-suplai-orange hover:bg-suplai-orange/90 text-white px-6">
                  <Phone className="w-4 h-4 mr-2" />
                  {t('nav.contact')}
                </Button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg transition-colors text-suplai-black hover:bg-suplai-gray-light"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-300 ${
          isMobileMenuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={() => setIsMobileMenuOpen(false)}
        />
        <div
          className={`absolute top-0 right-0 h-full w-80 bg-white shadow-2xl transition-transform duration-300 ${
            isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="p-6 pt-20">
            <div className="flex flex-col gap-4">
              {/* Language Selector Mobile */}
              <div className="pb-4 border-b border-gray-100">
                <LanguageSelector />
              </div>
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`text-lg font-medium py-2 border-b border-gray-100 transition-colors ${
                    isActive(link.href)
                      ? 'text-suplai-orange'
                      : 'text-suplai-gray-dark hover:text-suplai-orange'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link to="/contacto">
                <Button className="bg-suplai-orange hover:bg-suplai-orange/90 text-white mt-4 w-full">
                  <Phone className="w-4 h-4 mr-2" />
                  {t('nav.contact')}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navigation;
