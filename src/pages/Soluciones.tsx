import { useEffect, useRef } from 'react';
import { Shirt, Wrench, HardHat, Footprints, Tag, Target, Package, Zap, DollarSign, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import LineasNegocio from '../sections/LineasNegocio';

const Solutions = () => {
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

  const solutions = [
    {
      icon: Shirt,
      title: t('solutions.items.corporate.title'),
      description: t('solutions.items.corporate.description'),
      features: t('solutions.items.corporate.features', { returnObjects: true }) as string[],
    },
    {
      icon: Wrench,
      title: t('solutions.items.industrial.title'),
      description: t('solutions.items.industrial.description'),
      features: t('solutions.items.industrial.features', { returnObjects: true }) as string[],
    },
    {
      icon: HardHat,
      title: t('solutions.items.protection.title'),
      description: t('solutions.items.protection.description'),
      features: t('solutions.items.protection.features', { returnObjects: true }) as string[],
    },
    {
      icon: Footprints,
      title: t('solutions.items.footwear.title'),
      description: t('solutions.items.footwear.description'),
      features: t('solutions.items.footwear.features', { returnObjects: true }) as string[],
    },
    {
      icon: Tag,
      title: t('solutions.items.promotional.title'),
      description: t('solutions.items.promotional.description'),
      features: t('solutions.items.promotional.features', { returnObjects: true }) as string[],
    },
    {
      icon: Target,
      title: t('solutions.items.additional.title'),
      description: t('solutions.items.additional.description'),
      features: t('solutions.items.additional.features', { returnObjects: true }) as string[],
    },
  ];

  const advantages = [
    {
      icon: Package,
      title: t('solutions.advantages.inventory.title'),
      description: t('solutions.advantages.inventory.text'),
    },
    {
      icon: Zap,
      title: t('solutions.advantages.delivery.title'),
      description: t('solutions.advantages.delivery.text'),
    },
    {
      icon: DollarSign,
      title: t('solutions.advantages.price.title'),
      description: t('solutions.advantages.price.text'),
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
              {t('solutions.title')} <span className="text-suplai-orange">{t('solutions.titleHighlight')}</span>
            </h1>
            <p className="reveal opacity-0 text-xl text-white/80 max-w-2xl" style={{ animationDelay: '0.1s' }}>
              {t('solutions.subtitle')}
            </p>
          </div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-24 bg-white">
        <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {solutions.map((solution, index) => (
              <div
                key={index}
                className="reveal opacity-0 bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border-2 border-transparent hover:border-suplai-orange"
                style={{ animationDelay: `${0.1 + index * 0.1}s` }}
              >
                <div className="w-16 h-16 bg-suplai-orange/10 rounded-2xl flex items-center justify-center text-suplai-orange text-3xl mb-6">
                  <solution.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-suplai-black mb-3">{solution.title}</h3>
                <p className="text-gray-600 mb-4">{solution.description}</p>
                <ul className="space-y-2 text-gray-600 text-sm">
                  {solution.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-center gap-2">
                      <span className="text-suplai-orange">✓</span> {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      { /* business line */}
      <LineasNegocio/>
      {/* Advantages */}
      <section className="py-24 bg-gray-50">
        <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="reveal opacity-0 inline-flex items-center gap-2 bg-suplai-orange/10 rounded-full px-4 py-2 mb-6">
              <span className="w-2 h-2 bg-suplai-orange rounded-full" />
              <span className="text-suplai-orange text-sm font-semibold uppercase tracking-wider">
                {t('solutions.advantages.badge')}
              </span>
            </div>
            <h2 className="reveal opacity-0 text-3xl sm:text-4xl font-bold text-suplai-black mb-4">
              {t('solutions.advantages.title')}
            </h2>
            <p className="reveal opacity-0 text-gray-600" style={{ animationDelay: '0.1s' }}>
              {t('solutions.advantages.subtitle')}
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {advantages.map((advantage, index) => (
              <div
                key={index}
                className="reveal opacity-0 bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-shadow"
                style={{ animationDelay: `${0.1 + index * 0.1}s` }}
              >
                <div className="w-16 h-16 bg-suplai-orange/10 rounded-full flex items-center justify-center text-suplai-orange text-2xl mx-auto mb-4">
                  <advantage.icon className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold text-suplai-black mb-2">{advantage.title}</h3>
                <p className="text-gray-600 text-sm">{advantage.description}</p>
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
            {t('solutions.cta.title')} <span className="text-suplai-orange">{t('solutions.cta.titleHighlight')}</span>{t('solutions.cta.titleEnd')}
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
                {t('solutions.cta.button')}
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Solutions;
