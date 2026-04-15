import { useState, useEffect, useRef } from 'react';
import { Calendar, Tag, ArrowRight, ChevronLeft, Clock, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useTranslation } from 'react-i18next';

interface Article {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
}

const Blog = () => {
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const { t, i18n } = useTranslation();

  const isSpanish = i18n.language === 'es';

  const articles: Article[] = isSpanish ? [
    {
      id: 1,
      title: 'Tendencias en telas inteligentes para uniformes empresariales en 2025',
      excerpt: 'Descubre cómo la tecnología está revolucionando la industria textil con telas que regulan temperatura, repelen líquidos y monitorean la salud del usuario.',
      content: `El mundo textil está experimentando una revolución tecnológica sin precedentes. Las telas inteligentes, también conocidas como "smart fabrics" o "e-textiles", están transformando la industria de los uniformes empresariales, ofreciendo funcionalidades que hace apenas unos años parecían ciencia ficción.

## ¿Qué son las telas inteligentes?

Las telas inteligentes son materiales textiles que han sido integrados con componentes electrónicos o tecnológicos avanzados que les permiten responder a estímulos externos, monitorear datos o interactuar con el entorno. Estas innovaciones no solo mejoran el confort del usuario, sino que también aportan beneficios significativos en términos de seguridad, productividad y bienestar.

## Principales tendencias para 2025

### 1. Regulación térmica adaptativa
Una de las innovaciones más prometedoras es el desarrollo de telas capaces de regular la temperatura corporal de forma autónoma. Estos materiales utilizan tecnología de fase cambiante (PCM) que absorbe o libera calor según las necesidades del usuario.

### 2. Propiedades antimicrobianas permanentes
Las nuevas telas incorporan nanopartículas de plata u otros compuestos que inhiben el crecimiento de bacterias, hongos y virus, manteniendo las prendas frescas y seguras durante más tiempo.

### 3. Repelencia avanzada de líquidos
Los tratamientos hidrofóbicos de nueva generación no solo repelen el agua, sino también aceites, grasas y otras sustancias que pueden manchar la ropa.

### 4. Monitoreo de signos vitales
Los uniformes del futuro incorporarán sensores flexibles capaces de monitorear signos vitales como frecuencia cardíaca, temperatura corporal y nivel de estrés.

En SUPLAI estamos atentos a estas innovaciones y trabajamos para incorporar las tecnologías más prometedoras a nuestras líneas de productos.`,
      image: '/images/telas-inteligentes.png',
      category: 'Tecnología',
      date: '15 de enero, 2025',
      readTime: '5 min',
      author: 'Equipo SUPLAI',
    },
    {
      id: 2,
      title: 'Uniformes sostenibles: la nueva tendencia en dotación empresarial',
      excerpt: 'Las empresas están adoptando cada vez más uniformes fabricados con materiales reciclados y procesos eco-amigables. Conoce las ventajas.',
      content: `En un mundo cada vez más consciente del impacto ambiental, las empresas están buscando formas de reducir su huella ecológica en todos los aspectos de su operación. Una de las áreas donde esta tendencia está creciendo rápidamente es en las dotaciones empresariales, con el auge de los uniformes sostenibles.

## ¿Qué hace que un uniforme sea sostenible?

Un uniforme sostenible se caracteriza por varios factores clave que minimizan su impacto ambiental a lo largo de todo su ciclo de vida:

- **Materiales reciclados**: Fabricados con plástico reciclado (PET), algodón orgánico o fibras regeneradas
- **Procesos eco-amigables**: Producción con menor consumo de agua y energía, sin químicos tóxicos
- **Durabilidad**: Prendas diseñadas para durar más tiempo, reduciendo la necesidad de reposiciones frecuentes
- **Reciclabilidad**: Diseñados para ser reciclados al final de su vida útil

## Materiales innovadores

### Poliéster reciclado (rPET)
El poliéster reciclado se fabrica a partir de botellas de plástico recicladas. Este material tiene las mismas propiedades que el poliéster virgen pero con una huella de carbono significativamente menor.

### Algodón orgánico
Cultivado sin pesticidas ni fertilizantes sintéticos, el algodón orgánico protege la salud de los agricultores y los ecosistemas locales.

### Lyocell (Tencel)
Esta fibra de origen vegetal se produce a partir de pulpa de madera de bosques gestionados de forma sostenible.

En SUPLAI estamos comprometidos con ofrecer opciones sostenibles a nuestros clientes.`,
      image: '/images/uniformes-sostenibles.png',
      category: 'Sostenibilidad',
      date: '8 de enero, 2025',
      readTime: '4 min',
      author: 'Equipo SUPLAI',
    },
    {
      id: 3,
      title: 'La evolución del uniforme corporativo: comodidad, imagen y productividad',
      excerpt: 'El uniforme corporativo ha evolucionado significativamente. Analizamos cómo el diseño moderno impacta en la productividad y bienestar.',
      content: `El uniforme corporativo ha recorrido un largo camino desde sus orígenes. Lo que comenzó como una simple forma de identificar a los empleados se ha transformado en una poderosa herramienta de branding, un factor de bienestar laboral y un elemento clave para la productividad.

## Del uniforme rígido al diseño ergonómico

Los uniformes tradicionales solían priorizar la apariencia sobre el confort. Trajes rígidos, telas pesadas y cortes poco flexibles eran la norma. Sin embargo, la investigación moderna ha demostrado que la comodidad del empleado tiene un impacto directo en su rendimiento.

Hoy, los diseñadores de uniformes corporativos aplican principios de ergonomía para crear prendas que se adaptan al cuerpo humano y a sus movimientos naturales.

## La psicología del color en los uniformes

El color de un uniforme no es una elección estética casual. Los psicólogos del color han demostrado que diferentes tonos pueden influir en el estado de ánimo, la percepción y el comportamiento:

- **Azul**: Transmite confianza, profesionalismo y tranquilidad
- **Rojo**: Evoca energía, pasión y urgencia
- **Verde**: Asociado con naturaleza, crecimiento y equilibrio
- **Negro**: Proyecta autoridad, elegancia y sofisticación

## Tecnología textil: el futuro del confort

Los avances en tecnología textil han revolucionado la industria de los uniformes:

- Telas transpirables y de secado rápido
- Tejidos elásticos de cuatro direcciones
- Tratamientos antimicrobianos
- Protección UV

En SUPLAI entendemos esta evolución y trabajamos para ofrecer soluciones de dotación que equilibren estética, funcionalidad y confort.`,
      image: '/images/evolucion-uniforme.png',
      category: 'Tendencias',
      date: '2 de enero, 2025',
      readTime: '6 min',
      author: 'Equipo SUPLAI',
    },
  ] : [
    {
      id: 1,
      title: 'Smart Fabric Trends for Corporate Uniforms in 2025',
      excerpt: 'Discover how technology is revolutionizing the textile industry with fabrics that regulate temperature, repel liquids, and monitor user health.',
      content: `The textile world is experiencing an unprecedented technological revolution. Smart fabrics, also known as "e-textiles," are transforming the corporate uniform industry, offering functionalities that just a few years ago seemed like science fiction.

## What are smart fabrics?

Smart fabrics are textile materials integrated with electronic components or advanced technology that allow them to respond to external stimuli, monitor data, or interact with the environment. These innovations not only improve user comfort but also provide significant benefits in terms of safety, productivity, and well-being.

## Main trends for 2025

### 1. Adaptive Thermal Regulation
One of the most promising innovations is the development of fabrics capable of autonomously regulating body temperature. These materials use Phase Change Material (PCM) technology that absorbs or releases heat according to the user's needs.

### 2. Permanent Antimicrobial Properties
New fabrics incorporate silver nanoparticles or other compounds that inhibit the growth of bacteria, fungi, and viruses, keeping garments fresh and safe for longer periods.

### 3. Advanced Liquid Repellency
Next-generation hydrophobic treatments not only repel water but also oils, greases, and other substances that can stain clothing.

### 4. Vital Signs Monitoring
Uniforms of the future will incorporate flexible sensors capable of monitoring vital signs such as heart rate, body temperature, and stress levels.

At SUPLAI, we stay attentive to these innovations and work to incorporate the most promising technologies into our product lines.`,
      image: '/images/telas-inteligentes.png',
      category: 'Technology',
      date: 'January 15, 2025',
      readTime: '5 min',
      author: 'SUPLAI Team',
    },
    {
      id: 2,
      title: 'Sustainable Uniforms: The New Trend in Corporate Attire',
      excerpt: 'Companies are increasingly adopting uniforms made from recycled materials and eco-friendly processes. Learn about the benefits.',
      content: `In an increasingly environmentally conscious world, companies are looking for ways to reduce their ecological footprint in all aspects of their operations. One area where this trend is growing rapidly is in corporate attire, with the rise of sustainable uniforms.

## What makes a uniform sustainable?

A sustainable uniform is characterized by several key factors that minimize its environmental impact throughout its entire lifecycle:

- **Recycled materials**: Made from recycled plastic (PET), organic cotton, or regenerated fibers
- **Eco-friendly processes**: Production with lower water and energy consumption, without toxic chemicals
- **Durability**: Garments designed to last longer, reducing the need for frequent replacements
- **Recyclability**: Designed to be recycled at the end of their useful life

## Innovative materials

### Recycled Polyester (rPET)
Recycled polyester is made from recycled plastic bottles. This material has the same properties as virgin polyester but with a significantly lower carbon footprint.

### Organic Cotton
Grown without pesticides or synthetic fertilizers, organic cotton protects the health of farmers and local ecosystems.

### Lyocell (Tencel)
This plant-based fiber is produced from wood pulp from sustainably managed forests.

At SUPLAI, we are committed to offering sustainable options to our customers.`,
      image: '/images/uniformes-sostenibles.png',
      category: 'Sustainability',
      date: 'January 8, 2025',
      readTime: '4 min',
      author: 'SUPLAI Team',
    },
    {
      id: 3,
      title: 'The Evolution of Corporate Uniforms: Comfort, Image, and Productivity',
      excerpt: 'Corporate uniforms have evolved significantly. We analyze how modern design impacts productivity and well-being.',
      content: `Corporate uniforms have come a long way since their origins. What began as a simple way to identify employees has transformed into a powerful branding tool, a factor in workplace well-being, and a key element for productivity.

## From rigid uniforms to ergonomic design

Traditional uniforms used to prioritize appearance over comfort. Rigid suits, heavy fabrics, and inflexible cuts were the norm. However, modern research has shown that employee comfort has a direct impact on their performance.

Today, corporate uniform designers apply ergonomic principles to create garments that adapt to the human body and its natural movements.

## The psychology of color in uniforms

The color of a uniform is not a casual aesthetic choice. Color psychologists have shown that different tones can influence mood, perception, and behavior:

- **Blue**: Conveys trust, professionalism, and calm
- **Red**: Evokes energy, passion, and urgency
- **Green**: Associated with nature, growth, and balance
- **Black**: Projects authority, elegance, and sophistication

## Textile technology: the future of comfort

Advances in textile technology have revolutionized the uniform industry:

- Breathable and quick-drying fabrics
- Four-way stretch fabrics
- Antimicrobial treatments
- UV protection

At SUPLAI, we understand this evolution and work to offer supply solutions that balance aesthetics, functionality, and comfort.`,
      image: '/images/evolucion-uniforme.png',
      category: 'Trends',
      date: 'January 2, 2025',
      readTime: '6 min',
      author: 'SUPLAI Team',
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

  if (selectedArticle) {
    return (
      <div className="pt-20 min-h-screen bg-white">
        {/* Article Header */}
        <section className="pt-32 pb-16 bg-suplai-black">
          <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20">
            <div className="max-w-4xl mx-auto">
              <button
                onClick={() => setSelectedArticle(null)}
                className="flex items-center gap-2 text-white/70 hover:text-suplai-orange transition-colors mb-6"
              >
                <ChevronLeft className="w-5 h-5" />
                {isSpanish ? 'Volver al blog' : 'Back to blog'}
              </button>
              <div className="inline-flex items-center gap-2 bg-suplai-orange/20 text-suplai-orange px-4 py-1 rounded-full text-sm font-semibold mb-4">
                <Tag className="w-4 h-4" />
                {selectedArticle.category}
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
                {selectedArticle.title}
              </h1>
              <div className="flex items-center gap-6 text-white/70 text-sm">
                <span className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  {selectedArticle.date}
                </span>
                <span className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  {selectedArticle.author}
                </span>
                <span className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  {selectedArticle.readTime}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Article Content */}
        <section className="py-16">
          <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20">
            <div className="max-w-3xl mx-auto">
              <img
                src={selectedArticle.image}
                alt={selectedArticle.title}
                className="w-full h-64 sm:h-80 object-cover rounded-2xl mb-10"
              />
              <div className="prose prose-lg max-w-none">
                {selectedArticle.content.split('\n\n').map((paragraph, index) => {
                  if (paragraph.startsWith('## ')) {
                    return (
                      <h2 key={index} className="text-2xl font-bold text-suplai-black mt-8 mb-4">
                        {paragraph.replace('## ', '')}
                      </h2>
                    );
                  }
                  if (paragraph.startsWith('### ')) {
                    return (
                      <h3 key={index} className="text-xl font-semibold text-suplai-black mt-6 mb-3">
                        {paragraph.replace('### ', '')}
                      </h3>
                    );
                  }
                  if (paragraph.startsWith('- ')) {
                    return (
                      <ul key={index} className="list-disc list-inside space-y-2 text-gray-700 mb-4">
                        {paragraph.split('\n').map((item, i) => (
                          <li key={i}>{item.replace('- ', '')}</li>
                        ))}
                      </ul>
                    );
                  }
                  return (
                    <p key={index} className="text-gray-700 leading-relaxed mb-4">
                      {paragraph}
                    </p>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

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
              {t('blog.title')} <span className="text-suplai-orange">{t('blog.titleHighlight')}</span>
            </h1>
            <p className="reveal opacity-0 text-xl text-white/80 max-w-2xl" style={{ animationDelay: '0.1s' }}>
              {t('blog.subtitle')}
            </p>
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-24 bg-white">
        <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article, index) => (
              <article
                key={article.id}
                className="reveal opacity-0 bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow cursor-pointer group"
                style={{ animationDelay: `${0.1 + index * 0.1}s` }}
                onClick={() => setSelectedArticle(article)}
              >
                <div className="h-56 overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {article.date}
                    </span>
                    <span className="text-suplai-orange font-medium">{article.category}</span>
                  </div>
                  <h3 className="text-xl font-bold text-suplai-black mb-2 group-hover:text-suplai-orange transition-colors line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-3 mb-4">{article.excerpt}</p>
                  <div className="flex items-center text-suplai-orange font-semibold text-sm">
                    <span>{t('blog.readMore')}</span>
                    <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 bg-gray-50">
        <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20">
          <div className="max-w-xl mx-auto text-center">
            <h2 className="reveal opacity-0 text-2xl sm:text-3xl font-bold text-suplai-black mb-4">
              {t('blog.newsletter.title')}
            </h2>
            <p className="reveal opacity-0 text-gray-600 mb-6" style={{ animationDelay: '0.1s' }}>
              {t('blog.newsletter.subtitle')}
            </p>
            <form className="reveal opacity-0 flex gap-3" style={{ animationDelay: '0.2s' }}>
              <Input
                type="email"
                placeholder={t('blog.newsletter.placeholder')}
                className="flex-1"
              />
              <Button className="bg-suplai-orange hover:bg-suplai-orange/90 text-white">
                {t('blog.newsletter.button')}
              </Button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;
