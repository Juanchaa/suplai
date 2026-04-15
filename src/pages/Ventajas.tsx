import { useEffect, useRef } from 'react';
import {
  UserCheck,
  Layers,
  Palette,
  Clock,
  Shield,
  HeartHandshake,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const Ventajas = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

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

  const advantages = [
    {
      icon: UserCheck,
      title: 'Asesoría Especializada',
      description:
        'Acompañamos a cada cliente en la elección de las dotaciones adecuadas para su actividad específica.',
      highlight: 'Atención Personalizada',
    },
    {
      icon: Layers,
      title: 'Amplio Portafolio de Productos',
      description:
        'Desde uniformes administrativos hasta prendas industriales y elementos de protección personal.',
      highlight: 'Todo en Un Solo Lugar',
    },
    {
      icon: Palette,
      title: 'Personalización Corporativa',
      description:
        'Adaptamos las prendas a la identidad de cada empresa mediante bordados y acabados personalizados.',
      highlight: 'Identidad de Marca',
    },
    {
      icon: Clock,
      title: 'Cumplimiento y Responsabilidad',
      description:
        'Entregas organizadas que facilitan la gestión de dotaciones empresariales.',
      highlight: 'Puntualidad Garantizada',
    },
    {
      icon: Shield,
      title: 'Calidad y Durabilidad',
      description:
        'Productos diseñados para el uso laboral intensivo y prolongado.',
      highlight: 'Materiales Premium',
    },
    {
      icon: HeartHandshake,
      title: 'Relaciones a Largo Plazo',
      description:
        'Buscamos convertirnos en un aliado confiable para el crecimiento de nuestros clientes.',
      highlight: 'Partnership Estratégico',
    },
  ];

  return (
    <div ref={sectionRef} className="pt-24">
      {/* Page Header */}
      <section className="relative py-20 lg:py-28 bg-suplai-black overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-suplai-orange/20 to-transparent" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-suplai-orange/10 rounded-full blur-3xl" />
        </div>
        <div className="relative w-full px-4 sm:px-6 lg:px-12 xl:px-20">
          <div className="max-w-3xl">
            <div
              className="reveal opacity-0 inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-2 mb-6"
              style={{ animationDelay: '0.1s' }}
            >
              <span className="w-2 h-2 bg-suplai-orange rounded-full" />
              <span className="text-white/90 text-sm font-medium">
                Nuestras Ventajas
              </span>
            </div>
            <h1
              className="reveal opacity-0 text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6"
              style={{ animationDelay: '0.2s' }}
            >
              Ventajas de trabajar con{' '}
              <span className="text-suplai-orange">SUPLAI</span>
            </h1>
            <p
              className="reveal opacity-0 text-xl text-white/70"
              style={{ animationDelay: '0.3s' }}
            >
              Un proveedor que entiende el funcionamiento de las empresas y sus
              necesidades operativas.
            </p>
          </div>
        </div>
      </section>

      {/* Advantages Grid */}
      <section className="relative py-24 lg:py-32 bg-white overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-suplai-gray-light to-transparent" />
          <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-gradient-to-tl from-suplai-orange/5 to-transparent" />
        </div>

        <div className="relative w-full px-4 sm:px-6 lg:px-12 xl:px-20">
          {/* Header */}
          <div className="grid lg:grid-cols-2 gap-12 items-end mb-16">
            <div>
              <h2
                className="reveal opacity-0 text-3xl sm:text-4xl lg:text-5xl font-bold text-suplai-black leading-tight"
                style={{ animationDelay: '0.1s' }}
              >
                Trabajar con SUPLAI significa contar con un proveedor que{' '}
                <span className="text-suplai-orange">entiende</span> tu empresa
              </h2>
            </div>

            <div
              className="reveal opacity-0 lg:text-right"
              style={{ animationDelay: '0.2s' }}
            >
              <p className="text-lg text-suplai-gray-dark/80 mb-6">
                Entendemos el funcionamiento de las empresas y sus necesidades
                operativas. Cada ventaja está diseñada para facilitar tu gestión
                de dotaciones.
              </p>
              <Link to="/contacto">
                <Button className="bg-suplai-orange hover:bg-suplai-orange/90 text-white group">
                  Hablar con un Asesor
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Advantages Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {advantages.map((advantage, index) => (
              <div
                key={index}
                className="reveal opacity-0 group relative"
                style={{ animationDelay: `${0.2 + index * 0.1}s` }}
              >
                <div className="relative bg-white rounded-2xl p-8 border border-gray-100 hover:border-suplai-orange/30 hover:shadow-xl transition-all duration-300 h-full">
                  {/* Highlight Badge */}
                  <div className="absolute -top-3 left-8">
                    <span className="bg-suplai-orange text-white text-xs font-semibold px-3 py-1 rounded-full">
                      {advantage.highlight}
                    </span>
                  </div>

                  {/* Icon */}
                  <div className="w-14 h-14 bg-suplai-gray-light rounded-xl flex items-center justify-center mb-6 group-hover:bg-suplai-orange group-hover:scale-110 transition-all duration-300">
                    <advantage.icon className="w-7 h-7 text-suplai-orange group-hover:text-white transition-colors" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-suplai-black mb-3 group-hover:text-suplai-orange transition-colors">
                    {advantage.title}
                  </h3>
                  <p className="text-suplai-gray-dark/70 leading-relaxed">
                    {advantage.description}
                  </p>

                  {/* Hover Accent */}
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-suplai-orange to-suplai-orange-light rounded-b-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>
            ))}
          </div>

          {/* Stats Bar */}
          <div
            className="reveal opacity-0 mt-16 bg-suplai-black rounded-3xl p-8 lg:p-12"
            style={{ animationDelay: '0.7s' }}
          >
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { value: '500+', label: 'Empresas Atendidas' },
                { value: '50K+', label: 'Uniformes Entregados' },
                { value: '15+', label: 'Años de Experiencia' },
                { value: '98%', label: 'Clientes Satisfechos' },
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <p className="text-3xl lg:text-4xl font-bold text-suplai-orange mb-2">
                    {stat.value}
                  </p>
                  <p className="text-white/70 text-sm">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Ventajas;
