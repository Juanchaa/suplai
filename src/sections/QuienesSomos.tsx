import { useEffect, useRef } from 'react';
import { Check, Target, Users, TrendingUp, Award } from 'lucide-react';

const QuienesSomos = () => {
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

  const features = [
    {
      icon: Target,
      title: 'Experiencia en Dotaciones',
      description: 'Años de conocimiento especializado',
    },
    {
      icon: Users,
      title: 'Entorno Empresarial Colombiano',
      description: 'Conocemos el mercado local',
    },
    {
      icon: Award,
      title: 'Productos de Alta Calidad',
      description: 'Materiales duraderos y confortables',
    },
    {
      icon: TrendingUp,
      title: 'Acompañamiento Cercano',
      description: 'Atención personalizada a cada empresa',
    },
  ];

  const values = [
    'Experiencia en dotaciones corporativas',
    'Conocimiento del entorno empresarial colombiano',
    'Productos de alta calidad',
    'Acompañamiento cercano a cada empresa',
  ];

  return (
    <section
      id="quienes-somos"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-white overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, #F26A1B 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="relative w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            {/* Section Label */}
            <div
              className="reveal opacity-0 inline-flex items-center gap-2 bg-suplai-orange/10 rounded-full px-4 py-2 mb-6"
              style={{ animationDelay: '0.1s' }}
            >
              <span className="w-2 h-2 bg-suplai-orange rounded-full" />
              <span className="text-suplai-orange text-sm font-semibold uppercase tracking-wider">
                Quiénes Somos
              </span>
            </div>

            {/* Title */}
            <h2
              className="reveal opacity-0 text-3xl sm:text-4xl lg:text-5xl font-bold text-suplai-black mb-6 leading-tight"
              style={{ animationDelay: '0.2s' }}
            >
              SUPLAI es una empresa{' '}
              <span className="text-suplai-orange">colombiana</span> enfocada en
              el suministro profesional
            </h2>

            {/* Description */}
            <p
              className="reveal opacity-0 text-lg text-suplai-gray-dark/80 mb-8 leading-relaxed"
              style={{ animationDelay: '0.3s' }}
            >
              Creada para atender las necesidades de organizaciones que valoran
              la presentación de su personal, la seguridad laboral y el
              cumplimiento normativo. Entendemos que el equipo humano es el
              principal representante de una empresa.
            </p>

            {/* Values List */}
            <div
              className="reveal opacity-0 space-y-4 mb-10"
              style={{ animationDelay: '0.4s' }}
            >
              {values.map((value, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-suplai-orange/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-4 h-4 text-suplai-orange" />
                  </div>
                  <span className="text-suplai-gray-dark">{value}</span>
                </div>
              ))}
            </div>

            {/* Quote */}
            <div
              className="reveal opacity-0 bg-suplai-gray-light rounded-2xl p-6 border-l-4 border-suplai-orange"
              style={{ animationDelay: '0.5s' }}
            >
              <p className="text-suplai-black font-semibold text-lg italic">
                "En SUPLAI creemos que la imagen de un equipo también comunica
                la calidad de una empresa."
              </p>
            </div>
          </div>

          {/* Right Content - Image & Features */}
          <div className="relative">
            {/* Main Image */}
            <div
              className="reveal opacity-0 relative rounded-3xl overflow-hidden shadow-2xl"
              style={{ animationDelay: '0.3s' }}
            >
              <img
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                alt="Equipo SUPLAI"
                className="w-full h-[400px] lg:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-suplai-black/60 via-transparent to-transparent" />

              {/* Floating Card */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-xl">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-suplai-orange rounded-xl flex items-center justify-center">
                    <Award className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-suplai-black">
                      15+ Años
                    </p>
                    <p className="text-suplai-gray-dark">
                      de experiencia en el sector
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Feature Cards */}
            <div className="grid grid-cols-2 gap-4 mt-6">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="reveal opacity-0 bg-white rounded-xl p-5 shadow-lg border border-gray-100 hover:shadow-xl hover:border-suplai-orange/20 transition-all group"
                  style={{ animationDelay: `${0.4 + index * 0.1}s` }}
                >
                  <feature.icon className="w-8 h-8 text-suplai-orange mb-3 group-hover:scale-110 transition-transform" />
                  <h4 className="font-semibold text-suplai-black mb-1">
                    {feature.title}
                  </h4>
                  <p className="text-sm text-suplai-gray-dark/70">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QuienesSomos;
