import { motion } from 'framer-motion';
import SiteFooterBar from '../components/SiteFooterBar';

const declaraciones = [
  { texto: "No creo en las reglas", subtexto: "me gusta romper hasta las mías" },
  { texto: "No creo en héroes", subtexto: "mis personajes son humanos y se equivocan como todos los demás" },
  { texto: "No creo en villanos arquetípicos", subtexto: "todos tenemos nuestros defectos" },
  { texto: "No escribo para hacerme rico", subtexto: "pero, si lo hago, cambiaré de opinión" },
];

export default function Manifiesto() {
  return (
    <div className="min-h-screen bg-noir-deep pt-24">
      {/* Hero */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-noir-deep via-noir-dark to-noir-deep" />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'repeating-linear-gradient(90deg, transparent, transparent 100px, rgba(212,175,55,0.03) 100px, rgba(212,175,55,0.03) 101px)',
          }} />
        </div>
        
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <motion.h1 
            className="font-display text-5xl md:text-7xl text-gold mb-6 tracking-wider"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            MANIFIESTO
          </motion.h1>
          <motion.div 
            className="w-56 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          />
        </div>
      </section>

      {/* Declaraciones */}
      <section className="py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-4">
          <div className="space-y-24 md:space-y-32">
            {declaraciones.map((item, index) => (
              <motion.div
                key={index}
                className="relative"
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, margin: "-100px" }}
                transition={{ duration: 0.8, delay: 0.1 }}
              >
                {/* Línea decorativa */}
                <div className="absolute left-0 right-0 top-1/2 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent -z-10" />
                
                <div className={`text-center ${index % 2 === 0 ? 'md:text-left' : 'md:text-right'}`}>
                  <h2 className="font-display text-3xl md:text-5xl lg:text-6xl text-white mb-4 leading-tight">
                    <span className="text-gold">{item.texto.split(' ')[0]}</span>{' '}
                    <span className="text-white">{item.texto.split(' ').slice(1).join(' ')}</span>
                  </h2>
                  <p className="text-xl md:text-2xl text-text-muted italic font-serif">
                    {item.subtexto}
                  </p>
                </div>

                {/* Número de declaración */}
                <div className={`absolute top-0 ${index % 2 === 0 ? 'right-0 md:right-8' : 'left-0 md:left-8'} hidden md:block`}>
                  <span className="font-display text-8xl text-gold/10">{String(index + 1).padStart(2, '0')}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Separador final */}
      <section className="pt-16 pb-24">
        <div className="max-w-xl mx-auto px-4">
          <motion.div 
            className="text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: false }}
            transition={{ duration: 1 }}
          >
            <div className="flex items-center justify-center gap-4 mb-8">
              <div className="w-16 h-px bg-gold/50" />
              <img src="/images/sello-ums.svg" alt="Sello Uriel Montero Seijas" className="w-12 h-12 opacity-80" />
              <div className="w-16 h-px bg-gold/50" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Pie de página homologado */}
      <SiteFooterBar />
    </div>
  );
}
