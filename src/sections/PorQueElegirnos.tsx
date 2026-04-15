import { useEffect, useRef } from 'react';
import {
  Briefcase,
  ShieldCheck,
  ClipboardCheck,
  Package,
  Image,
  Star,
} from 'lucide-react';

const PorQueElegirnos = () => {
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

  const reasons = [
    {
      icon: Briefcase,
      title: 'Experiencia en Dotaciones Empresariales',
      description:
        'Conocemos las necesidades de las empresas colombianas y ofrecemos soluciones adaptadas a cada sector.',
      color: 'bg-blue-500',
    },
    {
      icon: Star,
      title: 'Calidad en Cada Prenda',
      description:
        'Trabajamos con materiales resistentes, cómodos y adecuados para el uso laboral diario.',
      color: 'bg-suplai-orange',
    },
    {
      icon: ClipboardCheck,
      title: 'Cumplimiento Normativo',
      description:
        'Nuestros productos ayudan a las empresas a cumplir con la normativa relacionada con dotaciones laborales y EPP en Colombia.',
      color: 'bg-green-500',
    },
    {
      icon: Package,
      title: 'Soluciones Integrales',
      description:
        'Un solo proveedor para uniformes, prendas industriales, calzado de seguridad y EPP.',
      color: 'bg-purple-500',
    },
    {
      icon: Image,
      title: 'Enfoque en Imagen Corporativa',
      description:
        'Ayudamos a que cada empresa proyecte una imagen profesional a través de su equipo humano.',
      color: 'bg-pink-500',
    },
    {
      icon: ShieldCheck,
      title: 'Garantía de Satisfacción',
      description:
        'Nos comprometemos con la calidad y satisfacción de nuestros clientes en cada entrega.',
      color: 'bg-teal-500',
    },
  ];

  return (
    <section
      id="por-que-elegirnos"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-suplai-gray-light overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-suplai-orange/5 to-transparent" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-suplai-orange/5 rounded-full blur-3xl" />

      <div className="relative w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div
            className="reveal opacity-0 inline-flex items-center gap-2 bg-suplai-orange/10 rounded-full px-4 py-2 mb-6"
            style={{ animationDelay: '0.1s' }}
          >
            <span className="w-2 h-2 bg-suplai-orange rounded-full" />
            <span className="text-suplai-orange text-sm font-semibold uppercase tracking-wider">
              Por Qué Elegir SUPLAI
            </span>
          </div>

          <h2
            className="reveal opacity-0 text-3xl sm:text-4xl lg:text-5xl font-bold text-suplai-black mb-6 leading-tight"
            style={{ animationDelay: '0.2s' }}
          >
            Un aliado estratégico para la{' '}
            <span className="text-suplai-orange">gestión</span> de sus
            dotaciones empresariales
          </h2>

          <p
            className="reveal opacity-0 text-lg text-suplai-gray-dark/80"
            style={{ animationDelay: '0.3s' }}
          >
            Nos diferenciamos por ofrecer soluciones pensadas para el entorno
            corporativo, donde la presentación del personal y la seguridad
            laboral son fundamentales.
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="reveal opacity-0 group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden"
              style={{ animationDelay: `${0.3 + index * 0.1}s` }}
            >
              {/* Hover Gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-suplai-orange/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

              {/* Content */}
              <div className="relative">
                {/* Icon */}
                <div
                  className={`w-14 h-14 ${reason.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                >
                  <reason.icon className="w-7 h-7 text-white" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-suplai-black mb-4 group-hover:text-suplai-orange transition-colors">
                  {reason.title}
                </h3>

                {/* Description */}
                <p className="text-suplai-gray-dark/70 leading-relaxed">
                  {reason.description}
                </p>
              </div>

              {/* Corner Accent */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-suplai-orange/10 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div
          className="reveal opacity-0 mt-16 text-center"
          style={{ animationDelay: '0.8s' }}
        >
          <div className="inline-flex items-center gap-4 bg-white rounded-2xl p-6 shadow-lg">
            <div className="w-12 h-12 bg-suplai-orange/10 rounded-full flex items-center justify-center">
              <Star className="w-6 h-6 text-suplai-orange" />
            </div>
            <div className="text-left">
              <p className="font-semibold text-suplai-black">
                ¿Listo para transformar la imagen de tu empresa?
              </p>
              <p className="text-sm text-suplai-gray-dark">
                Contáctanos y descubre nuestras soluciones
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PorQueElegirnos;
