import { useState, useEffect, useRef } from 'react';
import { Mail, Phone, MapPin, Clock, Send, ChevronDown, ChevronUp, PhoneCall, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useTranslation } from 'react-i18next';
import emailjs from "@emailjs/browser";

const Contacto = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const { t } = useTranslation();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    empresa: "",
    mensaje: "",
  });

  const faqs = [
    {
      question: t('contact.faq.q1.question'),
      answer: t('contact.faq.q1.answer'),
    },
    {
      question: t('contact.faq.q2.question'),
      answer: t('contact.faq.q2.answer'),
    },
    {
      question: t('contact.faq.q3.question'),
      answer: t('contact.faq.q3.answer'),
    },
    {
      question: t('contact.faq.q4.question'),
      answer: t('contact.faq.q4.answer'),
    },
    {
      question: t('contact.faq.q5.question'),
      answer: t('contact.faq.q5.answer'),
    },
  ];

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

  const contactInfo = [
    {
      icon: Mail,
      title: t('contact.info.email'),
      lines: ['contacto@suplai.com', 'ventas@suplai.com'],
    },
    {
      icon: Phone,
      title: t('contact.info.phone'),
      lines: ['+57 315 113 4555', '+57 318 791 1702'],
    },
    {
      icon: MapPin,
      title: t('contact.info.address'),
      lines: ['Complejo Ind LA ESPERANZA, Cra. 127 # 22 B - 28 Bod. 18', 'Bogotá, Colombia'],
    },
    {
      icon: Clock,
      title: t('contact.info.hours'),
      lines: t('contact.info.hoursValue').split('\n'),
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("ENVIANDO FORMULARIO");
    emailjs
      .send(
        "service_4wyaies",
        "template_w2w8ojg",
        {
          nombre: formData.nombre,
          empresa: formData.empresa,
          email: formData.email,
          mensaje: formData.mensaje,
        },
        "FgsDm8tgYgMyaHC_k"
      )
      .then(() => {
        setIsSubmitted(true);
      })
      .catch((error) => {
        console.log("Error:", error);
        alert("Error al enviar el mensaje");
      });
  };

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
              {t('contact.title')}
            </h1>
            <p className="reveal opacity-0 text-xl text-white/80 max-w-2xl" style={{ animationDelay: '0.1s' }}>
              {t('contact.subtitle')}
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 bg-white">
        <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="reveal opacity-0">
              <h2 className="text-3xl font-bold text-suplai-black mb-6">{t('contact.info.title')}</h2>
              <p className="text-gray-600 mb-8">{t('contact.info.description')}</p>

              <div className="space-y-6">
                {contactInfo.map((item, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-suplai-orange/10 rounded-xl flex items-center justify-center text-suplai-orange flex-shrink-0">
                      <item.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-suplai-black">{item.title}</h4>
                      {item.lines.map((line, i) => (
                        <p key={i} className="text-gray-600">{line}</p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Form */}
            <div className="reveal opacity-0 bg-gray-50 rounded-2xl p-8" style={{ animationDelay: '0.1s' }}>
              <h3 className="text-2xl font-bold text-suplai-black mb-6">{t('contact.form.title')}</h3>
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
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <Label htmlFor="nombre">{t("contact.form.name")} *</Label>
                  <Input
                    id="nombre"
                    value={formData.nombre}
                    onChange={(e) =>
                      setFormData({ ...formData, nombre: e.target.value })
                    }
                    required
                    placeholder={t("contact.form.namePlaceholder")}
                  />
                </div>
                <div>
                  <Label htmlFor="email">{t("contact.form.email")} *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    required
                    placeholder={t("contact.form.emailPlaceholder")}
                  />
                </div>
                <div>
                  <Label htmlFor="empresa">{t("contact.form.company")}</Label>
                  <Input
                    id="empresa"
                    value={formData.empresa}
                    onChange={(e) =>
                      setFormData({ ...formData, empresa: e.target.value })
                    }
                    placeholder={t("contact.form.companyPlaceholder")}
                  />
                </div>
                <div>
                  <Label htmlFor="mensaje">{t("contact.form.message")} *</Label>
                  <Textarea
                    id="mensaje"
                    rows={4}
                    value={formData.mensaje}
                    onChange={(e) =>
                      setFormData({ ...formData, mensaje: e.target.value })
                    }
                    required
                    placeholder={t("contact.form.messagePlaceholder")}
                  />
                </div>
                <Button type="submit" className="w-full bg-suplai-orange hover:bg-suplai-orange/90 text-white py-6">
                  <Send className="w-5 h-5 mr-2" />
                  {t('contact.form.button')}
                </Button>
              </form>
            )}
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-24 bg-gray-50">
        <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20">
          <div className="text-center mb-8">
            <h2 className="reveal opacity-0 text-2xl sm:text-3xl font-bold text-suplai-black mb-2">{t('contact.location.title')}</h2>
            <p className="reveal opacity-0 text-gray-600" style={{ animationDelay: '0.1s' }}>{t('contact.location.subtitle')}</p>
          </div>
          <div className="reveal opacity-0 rounded-2xl overflow-hidden shadow-lg" style={{ animationDelay: '0.2s' }}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d7952.861127875769!2d-74.1564721!3d4.6950096!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e3f9cc5da080b05%3A0x381d1c70250ae09f!2sCentro%20Empresarial%20La%20Esperanza!5e0!3m2!1ses!2sco!4v1775766780908!5m2!1ses!2sco"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-white">
        <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20">
          <div className="text-center mb-12">
            <h2 className="reveal opacity-0 text-2xl sm:text-3xl font-bold text-suplai-black">{t('contact.faq.title')}</h2>
          </div>
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="reveal opacity-0 border border-gray-200 rounded-xl overflow-hidden"
                style={{ animationDelay: `${0.1 + index * 0.1}s` }}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors"
                >
                  <span className="font-semibold text-suplai-black">{faq.question}</span>
                  {openFaq === index ? (
                    <ChevronUp className="w-5 h-5 text-suplai-orange" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-400" />
                  )}
                </button>
                {openFaq === index && (
                  <div className="px-5 pb-5">
                    <p className="text-gray-600">{faq.answer}</p>
                  </div>
                )}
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
            {t('contact.cta.title')} <span className="text-suplai-orange">{t('contact.cta.titleHighlight')}</span>?
          </h2>
          <p className="reveal opacity-0 text-lg text-white/70 mb-10 max-w-2xl mx-auto" style={{ animationDelay: '0.1s' }}>
            {t('contact.subtitle')}
          </p>
          <div className="reveal opacity-0 flex flex-col sm:flex-row gap-4 justify-center" style={{ animationDelay: '0.2s' }}>
            <a href="tel:+5712345678">
              <Button size="lg" className="bg-suplai-orange hover:bg-suplai-orange/90 text-white px-8 py-6 text-lg font-semibold">
                <PhoneCall className="w-5 h-5 mr-2" />
                {t('contact.cta.buttonCall')}
              </Button>
            </a>
            <a href="mailto:contacto@suplai.com">
              <Button size="lg" variant="outline" className="!bg-transparent !border-2 !border-white/50 !text-white hover:!bg-white/20 hover:!border-white px-8 py-6 text-lg font-semibold">
                <Mail className="w-5 h-5 mr-2" />
                {t('contact.cta.buttonEmail')}
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contacto;
