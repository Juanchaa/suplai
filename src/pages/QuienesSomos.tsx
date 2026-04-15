import { useEffect, useRef } from 'react';
import { Check, Star, Heart, ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const QuienesSomos = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { t } = useTranslation();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in-up');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    const elements = sectionRef.current?.querySelectorAll('.reveal');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const values = [
    {
      icon: Check,
      title: t('about.values.commitment.title'),
      description: t('about.values.commitment.text'),
    },
    {
      icon: Star,
      title: t('about.values.quality.title'),
      description: t('about.values.quality.text'),
    },
    {
      icon: Heart,
      title: t('about.values.service.title'),
      description: t('about.values.service.text'),
    },
  ];

  return (
    <div ref={sectionRef} className="pt-20">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-suplai-black overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-suplai-orange/10 rounded-full blur-3xl" />
        </div>
        <div className="relative w-full px-4 sm:px-6 lg:px-12 xl:px-20">
          <div className="max-w-4xl">
            <h1 className="reveal opacity-0 text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
              {t('about.title')} <span className="text-suplai-orange">{t('about.titleHighlight')}</span> {t('about.titleEnd')}
            </h1>
            <p className="reveal opacity-0 text-xl text-white/80 max-w-2xl" style={{ animationDelay: '0.1s' }}>
              {t('about.subtitle')}
            </p>
          </div>
        </div>
      </section>

      {/* About Content */}
      <section className="py-24 bg-white">
        <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="reveal opacity-0">
              <img
                src="/images/NOSOTROS.png"
                alt="Nuestro Equipo"
                className="rounded-2xl shadow-2xl w-full"
              />
            </div>
            <div className="reveal opacity-0" style={{ animationDelay: '0.1s' }}>
              <h2 className="text-3xl sm:text-4xl font-bold text-suplai-black mb-6">
                {t('about.history.title')}
              </h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                {t('about.history.p1')}
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                {t('about.history.p2')}
              </p>
              <p className="text-gray-600 leading-relaxed">
                {t('about.history.p3')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-gray-50">
        <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 reveal opacity-0">
              <h2 className="text-3xl font-bold text-suplai-black mb-4">{t('about.mission.title')}</h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                {t('about.mission.text')}
              </p>
              <h2 className="text-3xl font-bold text-suplai-black mb-4">{t('about.vision.title')}</h2>
              <p className="text-gray-600 leading-relaxed">
                {t('about.vision.text')}
              </p>
            </div>
            <div className="order-1 lg:order-2 reveal opacity-0" style={{ animationDelay: '0.1s' }}>
              <img
                src="/images/ACOMPANAMOS.png"
                alt="Misión y Visión"
                className="rounded-2xl shadow-2xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-white">
        <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="reveal opacity-0 inline-flex items-center gap-2 bg-suplai-orange/10 rounded-full px-4 py-2 mb-6">
              <Sparkles className="w-4 h-4 text-suplai-orange" />
              <span className="text-suplai-orange text-sm font-semibold uppercase tracking-wider">
                {t('about.values.badge')}
              </span>
            </div>
            <h2 className="reveal opacity-0 text-3xl sm:text-4xl font-bold text-suplai-black">
              {t('about.values.title')}
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="reveal opacity-0 bg-gray-50 rounded-2xl p-8 text-center hover:shadow-lg transition-shadow"
                style={{ animationDelay: `${0.1 + index * 0.1}s` }}
              >
                <div className="w-16 h-16 bg-suplai-orange rounded-full flex items-center justify-center text-white text-2xl mx-auto mb-4">
                  <value.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-suplai-black mb-2">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-suplai-black relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-suplai-orange/10 to-transparent" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-suplai-orange/10 rounded-full blur-3xl" />
        </div>
        <div className="relative w-full px-4 sm:px-6 lg:px-12 xl:px-20 text-center">
          <h2 className="reveal opacity-0 text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            {t('about.cta.title')} <span className="text-suplai-orange">{t('about.cta.titleHighlight')}</span>?
          </h2>
          <p className="reveal opacity-0 text-lg text-white/70 mb-10 max-w-2xl mx-auto" style={{ animationDelay: '0.1s' }}>
            {t('cta.subtitle')}
          </p>
          <div className="reveal opacity-0 flex flex-col sm:flex-row gap-4 justify-center" style={{ animationDelay: '0.2s' }}>
            <Link to="/contacto">
              <Button
                size="lg"
                className="bg-suplai-orange hover:bg-suplai-orange/90 text-white px-8 py-6 text-lg font-semibold group"
              >
                {t('about.cta.buttonContact')}
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link to="/lineas-negocio">
              <Button
                size="lg"
                variant="outline"
                className="!bg-transparent !border-2 !border-white/50 !text-white hover:!bg-white/20 hover:!border-white px-8 py-6 text-lg font-semibold"
              >
                {t('about.cta.buttonSolutions')}
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default QuienesSomos;
