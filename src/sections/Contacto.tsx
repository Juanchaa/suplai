import { useEffect, useRef, useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle,
  MessageCircle,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const Contacto = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    nombre: '',
    empresa: '',
    email: '',
    telefono: '',
    sector: '',
    mensaje: '',
  });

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        nombre: '',
        empresa: '',
        email: '',
        telefono: '',
        sector: '',
        mensaje: '',
      });
    }, 3000);
  };

  // const handleSubmit = (e: React.FormEvent) => {
  //   e.preventDefault();
  //   console.log("ENVIANDO FORMULARIO");
  //   emailjs
  //     .send(
  //       "service_4wyaies",
  //       "template_w2w8ojg",
  //       {
  //         nombre: formData.nombre,
  //         empresa: formData.empresa,
  //         email: formData.email,
  //         telefono: formData.telefono,
  //         sector: formData.sector,
  //         mensaje: formData.mensaje,
  //       },
  //       "FgsDm8tgYgMyaHC_k"
  //     )
  //     .then(() => {
  //       setIsSubmitted(true);
  //     })
  //     .catch((error) => {
  //       console.log("Error:", error);
  //       alert("Error al enviar el mensaje");
  //     });
  // };

  const contactInfo = [
    {
      icon: Phone,
      title: 'Teléfono',
      content: '+57 (1) 123 4567',
      subContent: 'Lunes a Viernes 8am - 6pm',
    },
    {
      icon: Mail,
      title: 'Email',
      content: 'info@suplai.com',
      subContent: 'Respondemos en 24h',
    },
    {
      icon: MapPin,
      title: 'Ubicación',
      content: 'Bogotá, Colombia',
      subContent: 'Cobertura nacional',
    },
    {
      icon: Clock,
      title: 'Horario',
      content: 'Lun - Vie: 8am - 6pm',
      subContent: 'Sáb: 9am - 1pm',
    },
  ];

  return (
    <section
      id="contacto"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-suplai-black overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-suplai-orange/10 to-transparent" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-suplai-orange/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-suplai-orange-light/5 rounded-full blur-3xl" />
      </div>

      <div className="relative w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div
            className="reveal opacity-0 inline-flex items-center gap-2 bg-suplai-orange/20 rounded-full px-4 py-2 mb-6"
            style={{ animationDelay: '0.1s' }}
          >
            <MessageCircle className="w-4 h-4 text-suplai-orange" />
            <span className="text-suplai-orange text-sm font-semibold uppercase tracking-wider">
              Contacto
            </span>
          </div>

          <h2
            className="reveal opacity-0 text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight"
            style={{ animationDelay: '0.2s' }}
          >
            ¿Listo para transformar la{' '}
            <span className="text-suplai-orange">imagen</span> de tu empresa?
          </h2>

          <p
            className="reveal opacity-0 text-lg text-white/70"
            style={{ animationDelay: '0.3s' }}
          >
            En SUPLAI creemos que un equipo bien presentado transmite confianza,
            organización y profesionalismo. Contáctanos y descubre cómo podemos
            ayudarte.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-2">
            <div className="grid sm:grid-cols-2 lg:grid-cols-1 gap-6">
              {contactInfo.map((info, index) => (
                <div
                  key={index}
                  className="reveal opacity-0 group"
                  style={{ animationDelay: `${0.3 + index * 0.1}s` }}
                >
                  <div className="flex items-start gap-4 p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-suplai-orange/50 transition-colors">
                    <div className="w-12 h-12 bg-suplai-orange/20 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-suplai-orange transition-colors">
                      <info.icon className="w-6 h-6 text-suplai-orange group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold mb-1">
                        {info.title}
                      </h4>
                      <p className="text-white/90">{info.content}</p>
                      <p className="text-white/50 text-sm">{info.subContent}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Trust Badge */}
            <div
              className="reveal opacity-0 mt-8 p-6 bg-gradient-to-r from-suplai-orange/20 to-suplai-orange-light/20 rounded-2xl border border-suplai-orange/30"
              style={{ animationDelay: '0.7s' }}
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-suplai-orange rounded-xl flex items-center justify-center">
                  <CheckCircle className="w-7 h-7 text-white" />
                </div>
                <div>
                  <p className="text-white font-semibold">
                    Respuesta garantizada en 24 horas
                  </p>
                  <p className="text-white/70 text-sm">
                    Nuestro equipo está listo para atenderte
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div
            className="reveal opacity-0 lg:col-span-3"
            style={{ animationDelay: '0.4s' }}
          >
            <div className="bg-white rounded-3xl p-8 lg:p-10 shadow-2xl">
              {isSubmitted ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-10 h-10 text-green-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-suplai-black mb-3">
                    ¡Mensaje Enviado!
                  </h3>
                  <p className="text-suplai-gray-dark">
                    Gracias por contactarnos. Nos pondremos en contacto contigo
                    pronto.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <h3 className="text-2xl font-bold text-suplai-black mb-6">
                    Solicita una Cotización
                  </h3>

                  <div className="grid sm:grid-cols-2 gap-6 mb-6">
                    <div className="space-y-2">
                      <Label htmlFor="nombre">Nombre completo *</Label>
                      <Input
                        id="nombre"
                        placeholder="Tu nombre"
                        value={formData.nombre}
                        onChange={(e) =>
                          setFormData({ ...formData, nombre: e.target.value })
                        }
                        required
                        className="h-12"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="empresa">Empresa *</Label>
                      <Input
                        id="empresa"
                        placeholder="Nombre de tu empresa"
                        value={formData.empresa}
                        onChange={(e) =>
                          setFormData({ ...formData, empresa: e.target.value })
                        }
                        required
                        className="h-12"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6 mb-6">
                    <div className="space-y-2">
                      <Label htmlFor="email">Correo electrónico *</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="tu@email.com"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        required
                        className="h-12"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="telefono">Teléfono *</Label>
                      <Input
                        id="telefono"
                        type="tel"
                        placeholder="+57 300 000 0000"
                        value={formData.telefono}
                        onChange={(e) =>
                          setFormData({ ...formData, telefono: e.target.value })
                        }
                        required
                        className="h-12"
                      />
                    </div>
                  </div>

                  <div className="space-y-2 mb-6">
                    <Label htmlFor="sector">Sector de tu empresa</Label>
                    <Select
                      value={formData.sector}
                      onValueChange={(value) =>
                        setFormData({ ...formData, sector: value })
                      }
                    >
                      <SelectTrigger className="h-12">
                        <SelectValue placeholder="Selecciona un sector" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="salud">Salud y Hospitales</SelectItem>
                        <SelectItem value="logistica">
                          Logística y Transporte
                        </SelectItem>
                        <SelectItem value="industria">
                          Industria y Manufactura
                        </SelectItem>
                        <SelectItem value="construcción">Construcción</SelectItem>
                        <SelectItem value="servicios">
                          Empresas de Servicios
                        </SelectItem>
                        <SelectItem value="oficinas">Oficinas Corporativas</SelectItem>
                        <SelectItem value="otro">Otro</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2 mb-6">
                    <Label htmlFor="mensaje">Mensaje *</Label>
                    <Textarea
                      id="mensaje"
                      placeholder="Cuéntanos sobre tus necesidades de dotación..."
                      value={formData.mensaje}
                      onChange={(e) =>
                        setFormData({ ...formData, mensaje: e.target.value })
                      }
                      required
                      rows={4}
                      className="resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full h-14 bg-suplai-orange hover:bg-suplai-orange/90 text-white text-lg font-semibold group"
                  >
                    <Send className="w-5 h-5 mr-2 group-hover:translate-x-1 transition-transform" />
                    Enviar Mensaje
                  </Button>

                  <p className="text-center text-sm text-suplai-gray-dark/60 mt-4">
                    Al enviar, aceptas nuestra política de privacidad y
                    tratamiento de datos.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contacto;
