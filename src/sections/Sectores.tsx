import { useEffect, useRef } from 'react';
import {
  HeartPulse,
  Truck,
  Factory,
  Building,
  Briefcase,
  Landmark,
  ArrowRight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const Sectores = () => {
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

  const sectores = [
    {
      icon: HeartPulse,
      title: 'Salud y Hospitales',
      description:
        'Uniformes médicos, quirúrgicos y de enfermería diseñados para cumplir con los estándares de higiene y comodidad del sector salud.',
      image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    },
    {
      icon: Truck,
      title: 'Logística y Transporte',
      description:
        'Dotaciones resistentes y funcionales para personal operativo, conductores y equipos de distribución.',
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    },
    {
      icon: Factory,
      title: 'Industria y Manufactura',
      description:
        'Ropa industrial, overoles y EPP para entornos de producción con altos estándares de seguridad.',
      image: 'https://images.unsplash.com/photo-1565043666747-69f6646db940?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    },
    {
      icon: Building,
      title: 'Construcción',
      description:
        'Equipos de protección personal, botas de seguridad y prendas reforzadas para obra.',
      image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    },
    {
      icon: Briefcase,
      title: 'Empresas de Servicios',
      description:
        'Uniformes corporativos que proyectan profesionalismo y confianza frente a sus clientes.',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    },
    {
      icon: Landmark,
      title: 'Oficinas Corporativas',
      description:
        'Vestimenta ejecutiva y administrativa que refleja la identidad y valores de su organización.',
      image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    },
  ];

  const scrollToContact = () => {
    const element = document.querySelector('#contacto');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="sectores"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-white overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-suplai-gray-light to-transparent" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-suplai-orange/5 rounded-full blur-3xl" />
      </div>

      <div className="relative w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        {/* Header */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <div
              className="reveal opacity-0 inline-flex items-center gap-2 bg-suplai-orange/10 rounded-full px-4 py-2 mb-6"
              style={{ animationDelay: '0.1s' }}
            >
              <span className="w-2 h-2 bg-suplai-orange rounded-full" />
              <span className="text-suplai-orange text-sm font-semibold uppercase tracking-wider">
                Sectores que Atendemos
              </span>
            </div>

            <h2
              className="reveal opacity-0 text-3xl sm:text-4xl lg:text-5xl font-bold text-suplai-black mb-6 leading-tight"
              style={{ animationDelay: '0.2s' }}
            >
              Trabajamos con empresas de{' '}
              <span className="text-suplai-orange">diferentes industrias</span>
            </h2>

            <p
              className="reveal opacity-0 text-lg text-suplai-gray-dark/80 mb-8"
              style={{ animationDelay: '0.3s' }}
            >
              Cada sector tiene necesidades diferentes, por eso adaptamos
              nuestras soluciones a la realidad de cada organización. Desde el
              sector salud hasta la construcción, tenemos la experiencia para
              atender sus requerimientos específicos.
            </p>

            <Button
              onClick={scrollToContact}
              className="reveal opacity-0 bg-suplai-orange hover:bg-suplai-orange/90 text-white group"
              style={{ animationDelay: '0.4s' }}
            >
              Solicitar Información
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          {/* Featured Image */}
          <div
            className="reveal opacity-0 relative"
            style={{ animationDelay: '0.3s' }}
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                alt="Diversos sectores empresariales"
                className="w-full h-[400px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-suplai-black/70 via-suplai-black/20 to-transparent" />

              {/* Floating Stats */}
              <div className="absolute bottom-6 left-6 right-6 grid grid-cols-3 gap-4">
                {[
                  { value: '6+', label: 'Sectores' },
                  { value: '500+', label: 'Clientes' },
                  { value: '100%', label: 'Cobertura' },
                ].map((stat, index) => (
                  <div
                    key={index}
                    className="bg-white/95 backdrop-blur-sm rounded-xl p-4 text-center"
                  >
                    <p className="text-2xl font-bold text-suplai-orange">
                      {stat.value}
                    </p>
                    <p className="text-xs text-suplai-gray-dark">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Sectors Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sectores.map((sector, index) => (
            <div
              key={index}
              className="reveal opacity-0 group"
              style={{ animationDelay: `${0.4 + index * 0.1}s` }}
            >
              <div className="relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-suplai-orange/30">
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={sector.image}
                    alt={sector.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-suplai-black/80 via-suplai-black/40 to-transparent" />

                  {/* Icon */}
                  <div className="absolute top-4 left-4 w-12 h-12 bg-suplai-orange rounded-xl flex items-center justify-center shadow-lg">
                    <sector.icon className="w-6 h-6 text-white" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-suplai-black mb-3 group-hover:text-suplai-orange transition-colors">
                    {sector.title}
                  </h3>
                  <p className="text-suplai-gray-dark/70 text-sm leading-relaxed">
                    {sector.description}
                  </p>
                </div>

                {/* Bottom Accent */}
                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-suplai-orange to-suplai-orange-light transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Sectores;
