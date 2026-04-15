import { useEffect, useRef, useState } from 'react';
import {
  Shirt,
  Building2,
  Stethoscope,
  Wrench,
  Paintbrush,
  Footprints,
  HardHat,
  ChevronRight,
  Check,
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';

interface LineaNegocio {
  id: string;
  icon: React.ElementType;
  title: string;
  subtitle: string;
  description: string;
  benefits: string[];
  keywords: string;
  image: string;
  color: string;
}

const LineasNegocio = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [selectedLinea, setSelectedLinea] = useState<LineaNegocio | null>(null);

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

  const lineas: LineaNegocio[] = [
    {
      id: 'workpolo',
      icon: Shirt,
      title: 'WorkPolo',
      subtitle: 'Camisas tipo polo empresariales',
      description:
        'Las camisas tipo polo de WorkPolo combinan comodidad, resistencia y presentación profesional, ideales para equipos que requieren una imagen corporativa moderna en su jornada laboral. Estas prendas son utilizadas por empresas de servicios, logística y áreas comerciales que buscan uniformes cómodos sin perder una presentación corporativa.',
      benefits: [
        'Telas duraderas y confortables',
        'Ideal para jornadas laborales prolongadas',
        'Imagen profesional para equipos operativos o comerciales',
        'Posibilidad de personalización corporativa',
      ],
      keywords: 'camisas polo empresariales, uniformes corporativos Colombia, dotaciones empresariales',
      image: 'https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      color: 'from-blue-500 to-blue-600',
    },
    {
      id: 'office',
      icon: Building2,
      title: 'Office',
      subtitle: 'Camisas administrativas corporativas',
      description:
        'La línea Office está diseñada para empresas que desean proyectar una imagen profesional y elegante en sus áreas administrativas. Estas prendas son ideales para equipos de atención al cliente, áreas administrativas y personal corporativo que representan la identidad de la organización frente a clientes y aliados.',
      benefits: [
        'Cortes modernos y profesionales',
        'Telas cómodas para ambientes laborales',
        'Imagen corporativa uniforme',
        'Ideal para oficinas y empresas de servicios',
      ],
      keywords: 'camisas empresariales Colombia, uniformes administrativos, dotaciones corporativas',
      image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      color: 'from-suplai-orange to-suplai-orange-light',
    },
    {
      id: 'care',
      icon: Stethoscope,
      title: 'Care',
      subtitle: 'Uniformes para el sector salud',
      description:
        'La línea Care ofrece uniformes diseñados para profesionales del sector salud, donde la presentación, la comodidad y la higiene son fundamentales. Estos uniformes permiten a clínicas, hospitales y centros médicos contar con personal bien presentado y preparado para sus actividades diarias.',
      benefits: [
        'Telas cómodas y resistentes',
        'Facilidad de lavado y mantenimiento',
        'Diseños funcionales para entornos clínicos',
        'Imagen profesional en instituciones de salud',
      ],
      keywords: 'uniformes sector salud Colombia, dotaciones para clínicas y hospitales',
      image: 'https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      color: 'from-teal-500 to-teal-600',
    },
    {
      id: 'industrial',
      icon: Wrench,
      title: 'Industrial',
      subtitle: 'Jeans y prendas industriales',
      description:
        'La línea Industrial está diseñada para entornos de trabajo exigentes donde la resistencia y la durabilidad son esenciales. Estas prendas ofrecen protección y comodidad para trabajadores en sectores como construcción, manufactura, logística e industria.',
      benefits: [
        'Alta resistencia al desgaste',
        'Telas reforzadas para trabajo industrial',
        'Comodidad durante jornadas operativas',
        'Ideal para ambientes productivos',
      ],
      keywords: 'dotaciones industriales Colombia, ropa industrial para empresas',
      image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      color: 'from-gray-700 to-gray-800',
    },
    {
      id: 'custom',
      icon: Paintbrush,
      title: 'Custom',
      subtitle: 'Prendas corporativas personalizadas',
      description:
        'Con Custom, las empresas pueden desarrollar prendas adaptadas a su identidad corporativa, fortaleciendo la imagen de marca a través de la presentación de su equipo humano.',
      benefits: [
        'Personalización con bordado o estampación',
        'Adaptación a colores corporativos',
        'Prendas alineadas con la identidad empresarial',
        'Fortalecimiento de la imagen de marca',
      ],
      keywords: 'uniformes personalizados para empresas, dotaciones empresariales personalizadas',
      image: 'https://images.unsplash.com/photo-1558171813-4c088753af8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      color: 'from-purple-500 to-purple-600',
    },
    {
      id: 'safety',
      icon: Footprints,
      title: 'Safety',
      subtitle: 'Calzado industrial de seguridad',
      description:
        'La línea Safety ofrece calzado industrial diseñado para proteger al trabajador en entornos operativos, cumpliendo con estándares de seguridad laboral.',
      benefits: [
        'Protección para el trabajador',
        'Suelas antideslizantes',
        'Materiales resistentes',
        'Comodidad para uso prolongado',
      ],
      keywords: 'calzado de seguridad industrial Colombia, calzado industrial para empresas',
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      color: 'from-red-500 to-red-600',
    },
    {
      id: 'protect',
      icon: HardHat,
      title: 'Protect',
      subtitle: 'Elementos de protección personal',
      description:
        'La línea Protect incluye equipos diseñados para garantizar la seguridad del trabajador en diferentes actividades laborales.',
      benefits: [
        'Protección para diversas tareas laborales',
        'Productos esenciales para seguridad ocupacional',
        'Apoyo al cumplimiento de normativas laborales',
        'Complemento ideal para dotaciones empresariales',
      ],
      keywords: 'elementos de protección personal Colombia, EPP para empresas',
      image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      color: 'from-yellow-500 to-yellow-600',
    },
  ];

  return (
    <section
      id="lineas-negocio"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-suplai-gray-light overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-white to-transparent" />
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-suplai-orange/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-suplai-orange-light/5 rounded-full blur-3xl" />
      </div>

      <div className="relative w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div
            className="reveal opacity-0 inline-flex items-center gap-2 bg-suplai-orange/10 rounded-full px-4 py-2 mb-6"
            style={{ animationDelay: '0.1s' }}
          >
            <span className="w-2 h-2 bg-suplai-orange rounded-full" />
            <span className="text-suplai-orange text-sm font-semibold uppercase tracking-wider">
              Nuestras Líneas de Negocio
            </span>
          </div>

          <h2
            className="reveal opacity-0 text-3xl sm:text-4xl lg:text-5xl font-bold text-suplai-black mb-6 leading-tight"
            style={{ animationDelay: '0.2s' }}
          >
            Soluciones integrales para{' '}
            <span className="text-suplai-orange">cada necesidad</span>
          </h2>

          <p
            className="reveal opacity-0 text-lg text-suplai-gray-dark/80"
            style={{ animationDelay: '0.3s' }}
          >
            Ofrecemos un portafolio completo de dotaciones empresariales,
            diseñado para atender los requerimientos específicos de cada sector
            y actividad laboral.
          </p>
        </div>

        {/* Lineas Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {lineas.map((linea, index) => (
            <div
              key={linea.id}
              className="reveal opacity-0 group cursor-pointer"
              style={{ animationDelay: `${0.3 + index * 0.1}s` }}
              onClick={() => setSelectedLinea(linea)}
            >
              <div className="relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 h-full">
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={linea.image}
                    alt={linea.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${linea.color} opacity-60`} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                  {/* Icon */}
                  <div className="absolute top-4 left-4 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                    <linea.icon className="w-6 h-6 text-white" />
                  </div>

                  {/* Title Overlay */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-2xl font-bold text-white mb-1">
                      {linea.title}
                    </h3>
                    <p className="text-white/80 text-sm">{linea.subtitle}</p>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <p className="text-suplai-gray-dark/70 text-sm line-clamp-3 mb-4">
                    {linea.description}
                  </p>

                  <div className="flex items-center text-suplai-orange font-semibold text-sm group-hover:gap-2 transition-all">
                    <span>Ver más detalles</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Detail Dialog */}
      <Dialog open={!!selectedLinea} onOpenChange={() => setSelectedLinea(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          {selectedLinea && (
            <>
              <div className="relative h-64 -mx-6 -mt-6 mb-6 overflow-hidden">
                <img
                  src={selectedLinea.image}
                  alt={selectedLinea.title}
                  className="w-full h-full object-cover"
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-t ${selectedLinea.color} opacity-70`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
                      <selectedLinea.icon className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-3xl font-bold text-white">
                      {selectedLinea.title}
                    </h3>
                  </div>
                  <p className="text-white/90">{selectedLinea.subtitle}</p>
                </div>
              </div>

              <DialogHeader>
                <DialogTitle className="text-2xl font-bold text-suplai-black">
                  Descripción
                </DialogTitle>
                <DialogDescription className="text-suplai-gray-dark/80 text-base leading-relaxed">
                  {selectedLinea.description}
                </DialogDescription>
              </DialogHeader>

              <div className="mt-6">
                <h4 className="text-lg font-bold text-suplai-black mb-4">
                  Beneficios
                </h4>
                <ul className="space-y-3">
                  {selectedLinea.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-suplai-orange/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-4 h-4 text-suplai-orange" />
                      </div>
                      <span className="text-suplai-gray-dark">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 p-4 bg-suplai-gray-light rounded-xl">
                <p className="text-xs text-suplai-gray-dark/60 uppercase tracking-wider mb-1">
                  Keywords SEO
                </p>
                <p className="text-sm text-suplai-gray-dark">
                  {selectedLinea.keywords}
                </p>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default LineasNegocio;
