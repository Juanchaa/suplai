import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Traducciones en Español
const esTranslations = {
  nav: {
    home: 'Inicio',
    about: 'Quiénes Somos',
    solutions: 'Soluciones',
    sectors: 'Sectores',
    blog: 'Blog',
    contact: 'Contacto',
  },
  hero: {
    badge: 'Suministros y Dotaciones Empresariales',
    title: 'La confianza',
    titleHighlight: 'también se ve',
    subtitle: 'En SUPLAI ayudamos a las empresas a proyectar profesionalismo, confianza y seguridad a través de la presentación de su equipo humano. Especialistas en dotaciones empresariales en Colombia.',
    ctaQuote: 'Solicitar Cotización',
    ctaProducts: 'Conoce Nuestros Productos',
    stats: {
      security: 'Seguridad Garantizada',
      companies: 'Empresas Atendidas',
      experience: 'Años de Experiencia',
    },
  },
  services: {
    badge: 'Nuestros Servicios',
    title: 'Soluciones integrales para tu empresa',
    subtitle: 'Ofrecemos un portafolio completo de dotaciones empresariales para cada necesidad.',
    items: {
      corporate: {
        title: 'Dotaciones Empresariales',
        description: 'Uniformes corporativos de alta calidad para todo tipo de empresas.',
      },
      industrial: {
        title: 'Ropa Industrial',
        description: 'Prendas resistentes diseñadas para entornos de trabajo exigentes.',
      },
      protection: {
        title: 'Elementos de Protección',
        description: 'EPP y calzado de seguridad para cumplir normativas laborales.',
      },
    },
    viewMore: 'Ver más',
  },
  cta: {
    title: '¿Listo para transformar la',
    titleHighlight: 'imagen',
    titleEnd: 'de tu empresa?',
    subtitle: 'Contáctanos y descubre cómo podemos ayudarte a mejorar la presentación y seguridad de tu equipo.',
    buttonQuote: 'Solicitar Cotización',
    buttonAbout: 'Conoce Más de Nosotros',
  },
  footer: {
    description: 'Especialistas en dotaciones empresariales, uniformes corporativos, ropa industrial, calzado de seguridad y elementos de protección personal en Colombia.',
    quickLinks: 'Enlaces Rápidos',
    businessLines: 'Líneas de Negocio',
    sectors: 'Sectores',
    socialTitle: 'Síguenos en redes sociales',
    socialSubtitle: 'Mantente actualizado con nuestras últimas novedades y ofertas.',
    slogan: 'La confianza también se ve.',
    companyName: 'SUPLAI - Suministros y Dotaciones Empresariales',
    copyright: '© {{year}} SUPLAI. Todos los derechos reservados. Suministros y Dotaciones Empresariales.',
    privacyPolicy: 'Política de Privacidad',
    termsOfService: 'Términos de Servicio',
    businessLineItems: {
      workpolo: 'WorkPolo',
      office: 'Oficina',
      care: 'Cuidado',
      industrial: 'Industrial',
      custom: 'Personalizado',
      safety: 'Seguridad',
      protect: 'Protección',
    },
  },
  about: {
    title: 'Más de',
    titleHighlight: '15 años',
    titleEnd: 'acompañando empresas',
    subtitle: 'En SUPLAI creemos que la presentación de tu equipo es el reflejo de tu marca. Por eso, trabajamos cada día para ofrecerte las mejores soluciones en dotaciones empresariales.',
    history: {
      title: 'Nuestra Historia',
      p1: 'SUPLAI nació con una visión clara: transformar la manera en que las empresas colombianas presentan a sus equipos de trabajo. Desde nuestros inicios, nos hemos dedicado a ofrecer productos de la más alta calidad, combinando diseño, funcionalidad y durabilidad.',
      p2: 'A lo largo de más de 15 años, hemos tenido el privilegio de trabajar con más de 500 empresas de diferentes sectores, desde pequeñas startups hasta grandes corporaciones. Cada proyecto nos ha enseñado algo nuevo y nos ha permitido perfeccionar nuestros procesos.',
      p3: 'Hoy, nos enorgullece ser reconocidos como uno de los principales proveedores de dotaciones empresariales en Colombia, gracias a nuestro compromiso inquebrantable con la calidad y el servicio al cliente.',
    },
    mission: {
      title: 'Misión',
      text: 'Proveer dotaciones empresariales de alta calidad que permitan a las organizaciones proyectar profesionalismo, seguridad y confianza a través de la presentación de su equipo humano, contribuyendo al éxito y crecimiento de nuestros clientes.',
    },
    vision: {
      title: 'Visión',
      text: 'Ser la empresa líder en Colombia en suministros y dotaciones empresariales, reconocida por nuestra innovación, calidad excepcional y servicio al cliente, expandiendo nuestra presencia a nivel nacional e internacional.',
    },
    values: {
      badge: 'Nuestros Valores',
      title: 'Lo que nos define',
      commitment: {
        title: 'Compromiso',
        text: 'Nos comprometemos con cada cliente a entregar lo mejor de nosotros, cumpliendo plazos y superando expectativas.',
      },
      quality: {
        title: 'Calidad',
        text: 'Utilizamos solo los mejores materiales y procesos para garantizar productos duraderos y funcionales.',
      },
      service: {
        title: 'Servicio',
        text: 'El cliente es nuestra prioridad. Estamos siempre disponibles para resolver dudas y brindar asesoría.',
      },
    },
    cta: {
      title: '¿Quieres conocer más sobre',
      titleHighlight: 'nosotros',
      buttonContact: 'Contáctanos',
      buttonSolutions: 'Ver Soluciones',
    },
  },
  solutions: {
    title: 'Nuestras',
    titleHighlight: 'Soluciones',
    subtitle: 'Ofrecemos un portafolio completo de dotaciones empresariales diseñadas para satisfacer las necesidades específicas de cada sector.',
    items: {
      corporate: {
        title: 'Dotaciones Empresariales',
        description: 'Uniformes corporativos de alta calidad que reflejan la identidad y profesionalismo de tu marca.',
        features: ['Camisas y blusas ejecutivas', 'Pantalones y faldas corporativas', 'Chalecos y sacos', 'Personalización con logo'],
      },
      industrial: {
        title: 'Ropa Industrial',
        description: 'Prendas resistentes diseñadas específicamente para entornos de trabajo exigentes.',
        features: ['Overoles y monos de trabajo', 'Camisetas industriales', 'Pantalones cargo reforzados', 'Chaquetas y gabanes'],
      },
      protection: {
        title: 'Elementos de Protección',
        description: 'EPP certificado que cumple con todas las normativas de seguridad laboral.',
        features: ['Cascos de seguridad', 'Gafas protectoras', 'Guantes industriales', 'Arnés anticaídas'],
      },
      footwear: {
        title: 'Calzado de Seguridad',
        description: 'Botas y zapatos diseñados para proteger en cualquier entorno de trabajo.',
        features: ['Botas punta de acero', 'Zapatos antideslizantes', 'Calzado dieléctrico', 'Plantillas ergonómicas'],
      },
      promotional: {
        title: 'Textil Promocional',
        description: 'Artículos textiles personalizados para campañas de marketing y eventos.',
        features: ['Camisetas promocionales', 'Gorras y sombreros', 'Bolsas y morrales', 'Bordado de alta calidad'],
      },
      additional: {
        title: 'Servicios Adicionales',
        description: 'Complementamos nuestras dotaciones con servicios especializados.',
        features: ['Asesoría personalizada', 'Diseño de imagen corporativa', 'Medición y ajuste', 'Entrega a domicilio'],
      },
    },
    advantages: {
      badge: 'Ventajas',
      title: '¿Por qué elegirnos?',
      subtitle: 'Descubre los beneficios de trabajar con SUPLAI.',
      inventory: {
        title: 'Inventario Permanente',
        text: 'Stock constante para entregas rápidas.',
      },
      delivery: {
        title: 'Entregas a Tiempo',
        text: 'Cumplimos con los plazos acordados.',
      },
      price: {
        title: 'Precios Competitivos',
        text: 'La mejor relación calidad-precio.',
      },
    },
    cta: {
      title: '¿Necesitas una',
      titleHighlight: 'cotización',
      titleEnd: 'personalizada?',
      button: 'Solicitar Cotización',
    },
  },
  sectors: {
    title: 'Soluciones por',
    titleHighlight: 'Sector',
    subtitle: 'Cada industria tiene necesidades específicas. Entendemos estos requerimientos y ofrecemos soluciones a medida.',
    items: {
      health: {
        title: 'Sector Salud',
        description: 'Batas, scrubs y uniformes médicos para hospitales y clínicas.',
      },
      healthShort: 'Salud y Hospitales',
      logistics: 'Logística y Transporte',
      industry: 'Industria y Manufactura',
      industrial: {
        title: 'Sector Industrial',
        description: 'Ropa de trabajo resistente, overoles y EPP para plantas.',
      },
      services: {
        title: 'Sector Servicios',
        description: 'Uniformes corporativos para hoteles, restaurantes y retail.',
      },
      servicesShort: 'Empresas de Servicios',
      construction: {
        title: 'Sector Construcción',
        description: 'Equipo completo: cascos, chalecos reflectivos, botas de seguridad.',
      },
      constructionShort: 'Construcción',
      food: {
        title: 'Sector Alimentos',
        description: 'Uniformes higiénicos para cocinas y plantas de procesamiento.',
      },
      technology: {
        title: 'Sector Tecnología',
        description: 'Vestimenta casual-profesional para startups y empresas tech.',
      },
      offices: 'Oficinas Corporativas',
    },
    cta: {
      title: '¿A qué',
      titleHighlight: 'sector',
      titleEnd: 'pertenece tu empresa?',
      button: 'Solicitar Asesoría',
    },
  },
  blog: {
    title: 'Blog',
    titleHighlight: 'SUPLAI',
    subtitle: 'Descubre las últimas tendencias en dotaciones empresariales, consejos y mucho más.',
    readMore: 'Leer más',
    newsletter: {
      title: 'Suscríbete a nuestro blog',
      subtitle: 'Recibe artículos semanales sobre dotaciones empresariales.',
      placeholder: 'Tu correo electrónico',
      button: 'Suscribirse',
    },
  },
  contact: {
    title: 'Contáctanos',
    subtitle: 'Estamos aquí para ayudarte. Escríbenos y te responderemos en menos de 24 horas.',
    info: {
      title: 'Información de Contacto',
      description: 'Ponte en contacto con nosotros a través de cualquiera de estos canales.',
      email: 'Correo Electrónico',
      phone: 'Teléfono',
      address: 'Dirección',
      hours: 'Horario',
      hoursValue: 'Lunes a Viernes: 8:00 AM - 6:00 PM\nSábados: 9:00 AM - 1:00 PM',
    },
    form: {
      title: 'Envíanos un mensaje',
      name: 'Nombre completo',
      namePlaceholder: 'Tu nombre',
      email: 'Correo electrónico',
      emailPlaceholder: 'tu@email.com',
      company: 'Empresa',
      companyPlaceholder: 'Nombre de tu empresa',
      message: 'Mensaje',
      messagePlaceholder: 'Cuéntanos qué necesitas...',
      button: 'Enviar Mensaje',
    },
    location: {
      title: 'Encuéntranos',
      subtitle: 'Visítanos en nuestras instalaciones en Bogotá.',
    },
    faq: {
      title: 'Preguntas Frecuentes',
      q1: {
        question: '¿Cuál es el tiempo de entrega?',
        answer: 'El tiempo de entrega varía según el volumen y la personalización requerida. Para pedidos estándar, el plazo es de 5-10 días hábiles.',
      },
      q2: {
        question: '¿Tienen inventario permanente?',
        answer: 'Sí, mantenemos stock de nuestros productos más populares para entregas inmediatas.',
      },
      q3: {
        question: '¿Realizan envíos a todo Colombia?',
        answer: 'Sí, realizamos envíos a todas las ciudades de Colombia.',
      },
      q4: {
        question: '¿Ofrecen descuentos por volumen?',
        answer: 'Sí, tenemos precios especiales para pedidos grandes.',
      },
      q5: {
        question: '¿Pueden bordar o estampar nuestro logo?',
        answer: 'Absolutamente. Ofrecemos servicios de bordado y estampado de alta calidad.',
      },
    },
    cta: {
      title: '¿Prefieres que te',
      titleHighlight: 'llamemos',
      buttonCall: 'Llamar Ahora',
      buttonEmail: 'Enviar Email',
    },
  },
};

// Traducciones en Inglés
const enTranslations = {
  nav: {
    home: 'Home',
    about: 'About Us',
    solutions: 'Solutions',
    sectors: 'Sectors',
    blog: 'Blog',
    contact: 'Contact',
  },
  hero: {
    badge: 'Corporate Supplies and Equipment',
    title: 'Trust',
    titleHighlight: 'is also seen',
    subtitle: 'At SUPLAI, we help companies project professionalism, trust, and security through the presentation of their workforce. Specialists in corporate supplies in Colombia.',
    ctaQuote: 'Request Quote',
    ctaProducts: 'See Our Products',
    stats: {
      security: 'Security Guaranteed',
      companies: 'Companies Served',
      experience: 'Years of Experience',
    },
  },
  services: {
    badge: 'Our Services',
    title: 'Comprehensive solutions for your company',
    subtitle: 'We offer a complete portfolio of corporate supplies for every need.',
    items: {
      corporate: {
        title: 'Corporate Supplies',
        description: 'High-quality corporate uniforms for all types of companies.',
      },
      industrial: {
        title: 'Industrial Clothing',
        description: 'Resistant garments designed for demanding work environments.',
      },
      protection: {
        title: 'Protection Equipment',
        description: 'PPE and safety footwear to comply with labor regulations.',
      },
    },
    viewMore: 'View more',
  },
  cta: {
    title: 'Ready to transform your company',
    titleHighlight: 'image',
    titleEnd: '?',
    subtitle: 'Contact us and discover how we can help you improve the presentation and safety of your team.',
    buttonQuote: 'Request Quote',
    buttonAbout: 'Learn More About Us',
  },
  footer: {
    description: 'Specialists in corporate supplies, corporate uniforms, industrial clothing, safety footwear and personal protective equipment in Colombia.',
    quickLinks: 'Quick Links',
    businessLines: 'Business Lines',
    sectors: 'Sectors',
    socialTitle: 'Follow us on social media',
    socialSubtitle: 'Stay updated with our latest news and offers.',
    slogan: 'Trust is also seen.',
    companyName: 'SUPLAI - Corporate Supplies and Equipment',
    copyright: '© {{year}} SUPLAI. All rights reserved. Corporate Supplies and Equipment.',
    privacyPolicy: 'Privacy Policy',
    termsOfService: 'Terms of Service',
    businessLineItems: {
      workpolo: 'WorkPolo',
      office: 'Office',
      care: 'Care',
      industrial: 'Industrial',
      custom: 'Custom',
      safety: 'Safety',
      protect: 'Protect',
    },
  },
  about: {
    title: 'More than',
    titleHighlight: '15 years',
    titleEnd: 'accompanying companies',
    subtitle: 'At SUPLAI, we believe that your team\'s presentation is a reflection of your brand. That\'s why we work every day to offer you the best solutions in corporate supplies.',
    history: {
      title: 'Our History',
      p1: 'SUPLAI was born with a clear vision: to transform the way Colombian companies present their workforce. Since our beginnings, we have been dedicated to offering the highest quality products, combining design, functionality, and durability.',
      p2: 'Over more than 15 years, we have had the privilege of working with over 500 companies from different sectors, from small startups to large corporations. Each project has taught us something new and allowed us to perfect our processes.',
      p3: 'Today, we are proud to be recognized as one of the leading corporate supply providers in Colombia, thanks to our unwavering commitment to quality and customer service.',
    },
    mission: {
      title: 'Mission',
      text: 'To provide high-quality corporate supplies that allow organizations to project professionalism, security, and trust through the presentation of their workforce, contributing to the success and growth of our clients.',
    },
    vision: {
      title: 'Vision',
      text: 'To be the leading company in Colombia in corporate supplies and equipment, recognized for our innovation, exceptional quality, and customer service, expanding our presence nationally and internationally.',
    },
    values: {
      badge: 'Our Values',
      title: 'What defines us',
      commitment: {
        title: 'Commitment',
        text: 'We commit to each client to deliver our best, meeting deadlines and exceeding expectations.',
      },
      quality: {
        title: 'Quality',
        text: 'We use only the best materials and processes to guarantee durable and functional products.',
      },
      service: {
        title: 'Service',
        text: 'The customer is our priority. We are always available to answer questions and provide advice.',
      },
    },
    cta: {
      title: 'Want to know more about',
      titleHighlight: 'us',
      buttonContact: 'Contact Us',
      buttonSolutions: 'View Solutions',
    },
  },
  solutions: {
    title: 'Our',
    titleHighlight: 'Solutions',
    subtitle: 'We offer a complete portfolio of corporate supplies designed to meet the specific needs of each sector.',
    items: {
      corporate: {
        title: 'Corporate Supplies',
        description: 'High-quality corporate uniforms that reflect the identity and professionalism of your brand.',
        features: ['Executive shirts and blouses', 'Corporate pants and skirts', 'Vests and jackets', 'Logo customization'],
      },
      industrial: {
        title: 'Industrial Clothing',
        description: 'Resistant garments specifically designed for demanding work environments.',
        features: ['Overalls and work jumpsuits', 'Industrial t-shirts', 'Reinforced cargo pants', 'Jackets and coats'],
      },
      protection: {
        title: 'Protection Equipment',
        description: 'Certified PPE that complies with all labor safety regulations.',
        features: ['Safety helmets', 'Protective glasses', 'Industrial gloves', 'Fall protection harnesses'],
      },
      footwear: {
        title: 'Safety Footwear',
        description: 'Boots and shoes designed to protect in any work environment.',
        features: ['Steel toe boots', 'Non-slip shoes', 'Dielectric footwear', 'Ergonomic insoles'],
      },
      promotional: {
        title: 'Promotional Textiles',
        description: 'Customized textile items for marketing campaigns and events.',
        features: ['Promotional t-shirts', 'Caps and hats', 'Bags and backpacks', 'High-quality embroidery'],
      },
      additional: {
        title: 'Additional Services',
        description: 'We complement our supplies with specialized services.',
        features: ['Personalized advice', 'Corporate image design', 'Measurement and fitting', 'Home delivery'],
      },
    },
    advantages: {
      badge: 'Advantages',
      title: 'Why choose us?',
      subtitle: 'Discover the benefits of working with SUPLAI.',
      inventory: {
        title: 'Permanent Inventory',
        text: 'Constant stock for fast deliveries.',
      },
      delivery: {
        title: 'On-Time Delivery',
        text: 'We meet agreed deadlines.',
      },
      price: {
        title: 'Competitive Prices',
        text: 'The best quality-price ratio.',
      },
    },
    cta: {
      title: 'Need a',
      titleHighlight: 'custom quote',
      titleEnd: '?',
      button: 'Request Quote',
    },
  },
  sectors: {
    title: 'Solutions by',
    titleHighlight: 'Sector',
    subtitle: 'Each industry has specific needs. We understand these requirements and offer tailored solutions.',
    items: {
      health: {
        title: 'Health Sector',
        description: 'Gowns, scrubs, and medical uniforms for hospitals and clinics.',
      },
      healthShort: 'Health and Hospitals',
      logistics: 'Logistics and Transportation',
      industry: 'Industry and Manufacturing',
      industrial: {
        title: 'Industrial Sector',
        description: 'Resistant work clothes, overalls, and PPE for plants.',
      },
      services: {
        title: 'Services Sector',
        description: 'Corporate uniforms for hotels, restaurants, and retail.',
      },
      servicesShort: 'Service Companies',
      construction: {
        title: 'Construction Sector',
        description: 'Complete equipment: helmets, reflective vests, safety boots.',
      },
      constructionShort: 'Construction',
      food: {
        title: 'Food Sector',
        description: 'Hygienic uniforms for kitchens and processing plants.',
      },
      technology: {
        title: 'Technology Sector',
        description: 'Casual-professional attire for startups and tech companies.',
      },
      offices: 'Corporate Offices',
    },
    cta: {
      title: 'What',
      titleHighlight: 'sector',
      titleEnd: 'does your company belong to?',
      button: 'Request Advice',
    },
  },
  blog: {
    title: 'SUPLAI',
    titleHighlight: 'Blog',
    subtitle: 'Discover the latest trends in corporate supplies, tips, and much more.',
    readMore: 'Read more',
    newsletter: {
      title: 'Subscribe to our blog',
      subtitle: 'Receive weekly articles about corporate supplies.',
      placeholder: 'Your email address',
      button: 'Subscribe',
    },
  },
  contact: {
    title: 'Contact Us',
    subtitle: 'We are here to help you. Write to us and we will respond in less than 24 hours.',
    info: {
      title: 'Contact Information',
      description: 'Get in touch with us through any of these channels.',
      email: 'Email',
      phone: 'Phone',
      address: 'Address',
      hours: 'Hours',
      hoursValue: 'Monday to Friday: 8:00 AM - 6:00 PM\nSaturdays: 9:00 AM - 1:00 PM',
    },
    form: {
      title: 'Send us a message',
      name: 'Full name',
      namePlaceholder: 'Your name',
      email: 'Email address',
      emailPlaceholder: 'your@email.com',
      company: 'Company',
      companyPlaceholder: 'Your company name',
      message: 'Message',
      messagePlaceholder: 'Tell us what you need...',
      button: 'Send Message',
    },
    location: {
      title: 'Find Us',
      subtitle: 'Visit us at our facilities in Bogotá.',
    },
    faq: {
      title: 'Frequently Asked Questions',
      q1: {
        question: 'What is the delivery time?',
        answer: 'Delivery time varies depending on volume and customization required. For standard orders, the timeframe is 5-10 business days.',
      },
      q2: {
        question: 'Do you have permanent inventory?',
        answer: 'Yes, we maintain stock of our most popular products for immediate delivery.',
      },
      q3: {
        question: 'Do you ship throughout Colombia?',
        answer: 'Yes, we ship to all cities in Colombia.',
      },
      q4: {
        question: 'Do you offer volume discounts?',
        answer: 'Yes, we have special prices for large orders.',
      },
      q5: {
        question: 'Can you embroider or print our logo?',
        answer: 'Absolutely. We offer high-quality embroidery and printing services.',
      },
    },
    cta: {
      title: 'Would you prefer us to',
      titleHighlight: 'call you',
      buttonCall: 'Call Now',
      buttonEmail: 'Send Email',
    },
  },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      es: {
        translation: esTranslations,
      },
      en: {
        translation: enTranslations,
      },
    },
    fallbackLng: 'es',
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ['localStorage', 'navigator', 'htmlTag'],
      caches: ['localStorage'],
    },
  });

export default i18n;
