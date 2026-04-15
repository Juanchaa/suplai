import { useEffect, useRef } from 'react';
import { ArrowRight, Stethoscope, Factory, ConciergeBell, HardHat, UtensilsCrossed, Cpu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const Sectores = () => {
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

  const sectors = [
    {
      icon: Stethoscope,
      title: t('sectors.items.health.title'),
      description: t('sectors.items.health.description'),
      image: '/images/SALUD.png',
    },
    {
      icon: Factory,
      title: t('sectors.items.industrial.title'),
      description: t('sectors.items.industrial.description'),
      image: '/images/SERVICIOS GENERALES.png',
    },
    {
      icon: ConciergeBell,
      title: t('sectors.items.services.title'),
      description: t('sectors.items.services.description'),
      image: '/images/OFICINA.png',
    },
    {
      icon: HardHat,
      title: t('sectors.items.construction.title'),
      description: t('sectors.items.construction.description'),
      image: '/images/CHAQUETA 1 FRENTE Y ESPALDA.png',
    },
    {
      icon: UtensilsCrossed,
      title: t('sectors.items.food.title'),
      description: t('sectors.items.food.description'),
      image: '/images/POLO1  FRENTE Y ESPALDA.png',
    },
    {
      icon: Cpu,
      title: t('sectors.items.technology.title'),
      description: t('sectors.items.technology.description'),
      image: '/images/BUSINESS.jpg',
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
              {t('sectors.title')} <span className="text-suplai-orange">{t('sectors.titleHighlight')}</span>
            </h1>
            <p className="reveal opacity-0 text-xl text-white/80 max-w-2xl" style={{ animationDelay: '0.1s' }}>
              {t('sectors.subtitle')}
            </p>
          </div>
        </div>
      </section>

      {/* Sectors Grid */}
      <section className="py-24 bg-white">
        <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sectors.map((sector, index) => (
              <div
                key={index}
                className="reveal opacity-0 group relative rounded-2xl overflow-hidden h-80 shadow-lg cursor-pointer"
                style={{ animationDelay: `${0.1 + index * 0.1}s` }}
              >
                <img
                  src={sector.image}
                  alt={sector.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <sector.icon className="w-5 h-5 text-suplai-orange" />
                    <h3 className="text-xl font-bold text-white">{sector.title}</h3>
                  </div>
                  <p className="text-white/80 text-sm">{sector.description}</p>
                </div>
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
            {t('sectors.cta.title')} <span className="text-suplai-orange">{t('sectors.cta.titleHighlight')}</span>{t('sectors.cta.titleEnd')}
          </h2>
          <p className="reveal opacity-0 text-lg text-white/70 mb-10 max-w-2xl mx-auto" style={{ animationDelay: '0.1s' }}>
            {t('cta.subtitle')}
          </p>
          <div className="reveal opacity-0" style={{ animationDelay: '0.2s' }}>
            <Link to="/contacto">
              <Button
                size="lg"
                className="bg-suplai-orange hover:bg-suplai-orange/90 text-white px-8 py-6 text-lg font-semibold group"
              >
                {t('sectors.cta.button')}
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Sectores;
