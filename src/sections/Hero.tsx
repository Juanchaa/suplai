import { useEffect, useRef } from 'react';
import { ArrowRight, Shield, Users, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);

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

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const stats = [
    { icon: Shield, label: 'Seguridad Garantizada', value: '100%' },
    { icon: Users, label: 'Empresas Atendidas', value: '500+' },
    { icon: Award, label: 'Años de Experiencia', value: '15+' },
  ];

  return (
    <section
      id="inicio"
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1556761175-5973dc0f32e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-suplai-black/95 via-suplai-black/80 to-suplai-black/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-suplai-black/80 via-transparent to-suplai-black/40" />
      </div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-suplai-orange/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-suplai-orange-light/10 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-12 xl:px-20 pt-24 pb-16">
        <div className="max-w-4xl">
          {/* Badge */}
          <div
            className="reveal opacity-0 inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8"
            style={{ animationDelay: '0.1s' }}
          >
            <span className="w-2 h-2 bg-suplai-orange rounded-full animate-pulse" />
            <span className="text-white/90 text-sm font-medium">
              Suministros y Dotaciones Empresariales
            </span>
          </div>

          {/* Main Heading */}
          <h1
            className="reveal opacity-0 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6"
            style={{ animationDelay: '0.2s' }}
          >
            La confianza
            <span className="block text-suplai-orange">también se ve</span>
          </h1>

          {/* Subtitle */}
          <p
            className="reveal opacity-0 text-lg sm:text-xl text-white/80 max-w-2xl mb-10 leading-relaxed"
            style={{ animationDelay: '0.3s' }}
          >
            En SUPLAI ayudamos a las empresas a proyectar profesionalismo,
            confianza y seguridad a través de la presentación de su equipo
            humano. Especialistas en dotaciones empresariales en Colombia.
          </p>

          {/* CTA Buttons */}
          <div
            className="reveal opacity-0 flex flex-col sm:flex-row gap-4 mb-16"
            style={{ animationDelay: '0.4s' }}
          >
            <Button
              size="lg"
              onClick={() => scrollToSection('#contacto')}
              className="bg-suplai-orange hover:bg-suplai-orange/90 text-white px-8 py-6 text-lg font-semibold group"
            >
              Solicitar Cotización
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              onClick={() => scrollToSection('#lineas-negocio')}
              className="bg-suplai-black hover:bg-suplai-gray-dark text-white px-8 py-6 text-lg font-semibold"
            >
              Conoce Nuestros Productos
            </Button>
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
  );
};

export default Hero;
