import React from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Facebook,
  Instagram,
  Linkedin,
  ArrowUp,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const Footer = () => {
  const { t, i18n } = useTranslation();
  
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Arrays se recrean con cada cambio de idioma
  const quickLinks = React.useMemo(() => [
    { href: '/', label: t('nav.home') },
    { href: '/quienes-somos', label: t('nav.about') },
    { href: '/lineas-negocio', label: t('nav.solutions') },
    { href: '/sectores', label: t('nav.sectors') },
    { href: '/blog', label: t('nav.blog') },
    { href: '/contacto', label: t('nav.contact') },
  ], [t, i18n.language]);

  const lineasNegocio = React.useMemo(() => [
    t('footer.businessLineItems.workpolo'),
    t('footer.businessLineItems.office'),
    t('footer.businessLineItems.care'),
    t('footer.businessLineItems.industrial'),
    t('footer.businessLineItems.custom'),
    t('footer.businessLineItems.safety'),
    t('footer.businessLineItems.protect'),
  ], [t, i18n.language]);

  const sectores = React.useMemo(() => [
    t('sectors.items.healthShort'),
    t('sectors.items.logistics'),
    t('sectors.items.industry'),
    t('sectors.items.constructionShort'),
    t('sectors.items.servicesShort'),
    t('sectors.items.offices'),
  ], [t, i18n.language]);

  return (
    <footer className="relative bg-suplai-black pt-20 pb-8 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-suplai-orange/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-suplai-orange-light/5 rounded-full blur-3xl" />
      </div>

      <div className="relative w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <img
                src="/logo-suplai-blanco.png"
                alt="SUPLAI"
                className="h-12 w-auto"
              />
            </Link>

            <p className="text-white/70 mb-6 leading-relaxed">
              {t('footer.description')}
            </p>

            <div className="space-y-3">
              <div className="flex items-center gap-3 text-white/70">
                <Phone className="w-5 h-5 text-suplai-orange" />
                <span>+57 315 113 4555</span>
              </div>
              <div className="flex items-center gap-3 text-white/70">
                <Mail className="w-5 h-5 text-suplai-orange" />
                <span>contacto@suplai.com.co</span>
              </div>
              <div className="flex items-center gap-3 text-white/70">
                <MapPin className="w-5 h-5 text-suplai-orange" />
                <span>Cra. 127 # 22 B - 28 Bod. 18</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">{t('footer.quickLinks')}</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-white/70 hover:text-suplai-orange transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Líneas de Negocio */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">
              {t('footer.businessLines')}
            </h4>
            <ul className="space-y-3">
              {lineasNegocio.map((linea) => (
                <li key={linea}>
                  <Link
                    to="/lineas-negocio"
                    className="text-white/70 hover:text-suplai-orange transition-colors"
                  >
                    {linea}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Sectores */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">{t('footer.sectors')}</h4>
            <ul className="space-y-3">
              {sectores.map((sector) => (
                <li key={sector}>
                  <Link
                    to="/sectores"
                    className="text-white/70 hover:text-suplai-orange transition-colors"
                  >
                    {sector}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter & Social */}
        <div className="border-t border-white/10 pt-12 mb-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h4 className="text-white font-bold text-xl mb-2">
                {t('footer.socialTitle')}
              </h4>
              <p className="text-white/60 mb-4">
                {t('footer.socialSubtitle')}
              </p>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="w-12 h-12 bg-white/10 border border-white/30 rounded-xl flex items-center justify-center hover:bg-suplai-orange hover:border-suplai-orange transition-colors group"
                >
                  <Facebook className="w-5 h-5 text-white group-hover:text-white" />
                </a>
                <a
                  href="#"
                  className="w-12 h-12 bg-white/10 border border-white/30 rounded-xl flex items-center justify-center hover:bg-suplai-orange hover:border-suplai-orange transition-colors group"
                >
                  <Instagram className="w-5 h-5 text-white group-hover:text-white" />
                </a>
                <a
                  href="#"
                  className="w-12 h-12 bg-white/10 border border-white/30 rounded-xl flex items-center justify-center hover:bg-suplai-orange hover:border-suplai-orange transition-colors group"
                >
                  <Linkedin className="w-5 h-5 text-white group-hover:text-white" />
                </a>
              </div>
            </div>

            <div className="text-center md:text-right">
              <p className="text-suplai-orange font-bold text-2xl mb-2">
                {t('footer.slogan')}
              </p>
              <p className="text-white/60">
                {t('footer.companyName')}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/50 text-sm text-center md:text-left">
            {t('footer.copyright', { year: new Date().getFullYear() })}
          </p>

          <div className="flex items-center gap-6">
            <a
              href="#"
              className="text-white/50 hover:text-white text-sm transition-colors"
            >
              {t('footer.privacyPolicy')}
            </a>
            <a
              href="#"
              className="text-white/50 hover:text-white text-sm transition-colors"
            >
              {t('footer.termsOfService')}
            </a>
          </div>

          {/* Scroll to Top */}
          <button
            onClick={scrollToTop}
            className="w-12 h-12 bg-suplai-orange rounded-xl flex items-center justify-center hover:bg-suplai-orange-light transition-colors group"
          >
            <ArrowUp className="w-5 h-5 text-white group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
