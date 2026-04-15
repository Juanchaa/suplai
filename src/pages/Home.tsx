import { useEffect, useRef } from 'react';
import { ArrowRight, Shield, Users, Award, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const Home = () => {
  const heroRef = useRef<HTMLDivElement>(null);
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

    const elements = heroRef.current?.querySelectorAll('.reveal');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const stats = [
    { icon: Shield, label: t('hero.stats.security'), value: '100%' },
    { icon: Users, label: t('hero.stats.companies'), value: '120+' },
    { icon: Award, label: t('hero.stats.experience'), value: '15+' },
  ];

  const clientes = [
    { src: "/images/alianza.png", alt: "Alianza Logística" },
    { src: "/images/amaya.png", alt: "Amaya" },
    { src: "/images/creamos.png", alt: "Creamos Marketing" },
    { src: "/images/ic-ingenieria.png", alt: "IC Ingeniería" },
    { src: "/images/jrconsulting.png", alt: "JR Consulting" },
    { src: "/images/logimiles.png", alt: "LogiMiles" },
    { src: "/images/mi-mascota.png", alt: "Mi Mascota" },
    { src: "/images/multidrogas.png", alt: "Multidrogas" },
    { src: "/images/rpotecto.png", alt: "Rpotecto" },
  ];

  const features = [
    { 
      title: t('services.items.corporate.title'),
      description: t('services.items.corporate.description'),
      link: '/lineas-negocio',
      image: '/images/OFICINA.png',
    },
    {
      title: t('services.items.industrial.title'),
      description: t('services.items.industrial.description'),
      link: '/lineas-negocio',
      image: '/images/CHAQUETA 1 FRENTE Y ESPALDA.png',
    },
    {
      title: t('services.items.protection.title'),
      description: t('services.items.protection.description'),
      link: '/lineas-negocio',
      image: '/images/EPP.png',
    },
  ];

  return (
    <div ref={heroRef}>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Video with Overlay */}
        <div className="absolute inset-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
            poster="https://images.unsplash.com/photo-1558171813-4c088753af8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
          >
            <source
              src="https://res.cloudinary.com/do8fooi46/video/upload/v1775492011/video_home1_luhr0h.mp4"
              type="video/mp4"
            />
          </video>
          <div className="absolute inset-0 bg-gradient-to-r from-suplai-black/90 via-suplai-black/75 to-suplai-black/50" />
          <div className="absolute inset-0 bg-gradient-to-t from-suplai-black/80 via-transparent to-suplai-black/40" />
        </div>

        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-suplai-orange/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-suplai-orange-light/10 rounded-full blur-3xl animate-pulse delay-1000" />
        </div>

        {/* Content */}
        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-12 xl:px-20 pt-32 pb-16">
          <div className="max-w-4xl">
            {/* Badge */}
            <div
              className="reveal opacity-0 inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8"
              style={{ animationDelay: '0.1s' }}
            >
              <span className="w-2 h-2 bg-suplai-orange rounded-full animate-pulse" />
              <span className="text-white/90 text-sm font-medium">
                {t('hero.badge')}
              </span>
            </div>

            {/* Main Heading */}
            <h1
              className="reveal opacity-0 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6"
              style={{ animationDelay: '0.2s' }}
            >
              {t('hero.title')}
              <span className="block text-suplai-orange">{t('hero.titleHighlight')}</span>
            </h1>

            {/* Subtitle */}
            <p
              className="reveal opacity-0 text-lg sm:text-xl text-white/80 max-w-2xl mb-10 leading-relaxed"
              style={{ animationDelay: '0.3s' }}
            >
              {t('hero.subtitle')}
            </p>

            {/* CTA Buttons */}
            <div
              className="reveal opacity-0 flex flex-col sm:flex-row gap-4 mb-16"
              style={{ animationDelay: '0.4s' }}
            >
              <Link to="/contacto">
                <Button
                  size="lg"
                  className="bg-suplai-orange hover:bg-suplai-orange/90 text-white px-8 py-6 text-lg font-semibold group border-2 border-suplai-orange hover:border-suplai-orange/90"
                >
                  {t('hero.ctaQuote')}
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/lineas-negocio">
                <Button
                  size="lg"
                  variant="outline"
                  className="!bg-transparent !border-2 !border-white/50 !text-white hover:!bg-white/20 hover:!border-white px-8 py-6 text-lg font-semibold"
                >
                  {t('hero.ctaProducts')}
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div
              className="reveal opacity-0 grid grid-cols-3 gap-6 sm:gap-12"
              style={{ animationDelay: '0.5s' }}
            >
              {stats.map((stat, index) => (
                <div key={index} className="text-center sm:text-left">
                  <div className="flex items-center justify-center sm:justify-start gap-2 mb-2">
                    <stat.icon className="w-5 h-5 text-suplai-orange" />
                    <span className="text-2xl sm:text-3xl font-bold text-white">
                      {stat.value}
                    </span>
                  </div>
                  <p className="text-white/60 text-xs sm:text-sm">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Gradient */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
      </section>

      {/* Services Section */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="reveal opacity-0 inline-flex items-center gap-2 bg-suplai-orange/10 rounded-full px-4 py-2 mb-6">
              <span className="w-2 h-2 bg-suplai-orange rounded-full" />
              <span className="text-suplai-orange text-sm font-semibold uppercase tracking-wider">
                {t('services.badge')}
              </span>
            </div>
            <h2 className="reveal opacity-0 text-3xl sm:text-4xl lg:text-5xl font-bold text-suplai-black mb-6">
              {t('services.title')}
            </h2>
            <p className="reveal opacity-0 text-lg text-gray-600">
              {t('services.subtitle')}
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Link
                key={index}
                to={feature.link}
                className="reveal opacity-0 group"
                style={{ animationDelay: `${0.2 + index * 0.1}s` }}
              >
                <div className="relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                  <div className="relative h-56 overflow-hidden" style={{height: '40%'}}>
                    <img
                      src={feature.image}
                      alt={feature.title}
                      className="w-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-suplai-black/80 via-suplai-black/40 to-transparent" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-suplai-black mb-2 group-hover:text-suplai-orange transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 mb-4">{feature.description}</p>
                    <div className="flex items-center text-suplai-orange font-semibold text-sm">
                      <span>{t('services.viewMore')}</span>
                      <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 lg:py-32 bg-suplai-black relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-suplai-orange/10 to-transparent" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-suplai-orange/10 rounded-full blur-3xl" />
        </div>

        <div className="relative w-full px-4 sm:px-6 lg:px-12 xl:px-20">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="reveal opacity-0 text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
              {t('cta.title')} <span className="text-suplai-orange">{t('cta.titleHighlight')}</span>{t('cta.titleEnd')}
            </h2>
            <p className="reveal opacity-0 text-lg text-white/70 mb-10">
              {t('cta.subtitle')}
            </p>
            <div className="reveal opacity-0 flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contacto">
                <Button
                  size="lg"
                  className="bg-suplai-orange hover:bg-suplai-orange/90 text-white px-8 py-6 text-lg font-semibold group border-2 border-suplai-orange hover:border-suplai-orange/90"
                >
                  {t('cta.buttonQuote')}
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/quienes-somos">
                <Button
                  size="lg"
                  variant="outline"
                  className="!bg-transparent !border-2 !border-white/50 !text-white hover:!bg-white/20 hover:!border-white px-8 py-6 text-lg font-semibold"
                >
                  {t('cta.buttonAbout')}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Clients Section */}

      <section className="clientes-section">
      <div className="clients-header">
        <h2>
          Nuestros <span>Clientes</span>
        </h2>
        <p>
          Empresas que confían en nosotros para sus dotaciones empresariales
        </p>
      </div>

      <div className="clients-carousel">
        <div className="clients-track">
          {[...clientes, ...clientes].map((cliente, index) => (
            <div className="client-logo" key={index}>
              <img src={cliente.src} alt={cliente.alt} loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </section>
    </div>
  );
};

export default Home;
