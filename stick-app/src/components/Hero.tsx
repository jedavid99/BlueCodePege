import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useSite } from '../store/site';
import { es, tx, useDict } from '../i18n';

/** Efecto typewriter idéntico al del diseño original, con palabras configurables. */
function useTypewriter(words: string[], speed: number, pause: number) {
  const [text, setText] = useState('');

  useEffect(() => {
    if (words.length === 0) return;
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      const current = words[wordIndex % words.length];
      if (isDeleting) {
        charIndex -= 1;
        setText(current.substring(0, charIndex));
      } else {
        charIndex += 1;
        setText(current.substring(0, charIndex));
      }

      let next = isDeleting ? Math.max(25, speed / 2.5) : speed;

      if (!isDeleting && charIndex === current.length) {
        next = pause; // pausa antes de borrar
        isDeleting = true;
      } else if (isDeleting && charIndex <= 0) {
        isDeleting = false;
        charIndex = 0;
        wordIndex = (wordIndex + 1) % words.length;
        next = 400; // pausa antes de la siguiente palabra
      }

      timer = setTimeout(tick, next);
    };

    tick();
    return () => clearTimeout(timer);
  }, [words, speed, pause]);

  return text;
}

export function Hero() {
  const site = useSite();
  const d = useDict();
  const { hero } = site;

  // Orden de la portada tal y como está configurado; las desactivadas no se muestran.
  const images = heroImages(site);

  // Textos traducidos solo si el panel no los ha editado (las referencias son
  // estables, así que el typewriter no se reinicia en cada render).
  const words = tx(hero.words, es.hero.words, d.hero.words);
  const line2 = tx(hero.line2, es.hero.line2, d.hero.line2);
  const line3 = tx(hero.line3, es.hero.line3, d.hero.line3);
  const subtitle = tx(hero.subtitle, es.hero.subtitle, d.hero.subtitle);
  const note = tx(hero.note, es.hero.note, d.hero.note);
  const ctaPrimary = tx(hero.ctaPrimary.label, es.hero.ctaPrimary, d.hero.ctaPrimary);
  const ctaSecondary = tx(hero.ctaSecondary.label, es.hero.ctaSecondary, d.hero.ctaSecondary);

  const typed = useTypewriter(words, hero.speed, hero.pause);

  return (
    <section className="relative w-full min-h-[760px] lg:min-h-[860px] flex items-center justify-center overflow-hidden bg-[#f8f9ff]" id="inicio">
      {/* Fondo animado: carrusel continuo de proyectos (z-0) */}
      {images.length > 0 && (
        <div className="absolute inset-0 z-0 flex flex-col justify-center opacity-70 pointer-events-none select-none overflow-hidden">
          <div className="animate-marquee py-4" aria-hidden="true">
            {[...images, ...images].map((item, i) => (
              <div
                key={`${item.id}-${i}`}
                className="mr-6 w-72 h-44 sm:w-96 sm:h-56 rounded-2xl overflow-hidden border border-slate-300/80 shadow-lg shadow-slate-400/20 bg-white flex-shrink-0"
              >
                <img alt={item.alt} className="w-full h-full object-cover" src={item.src} loading="eager" />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Velo radial: deja ver el carrusel en los bordes y protege la legibilidad del texto */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 62% 55% at 50% 50%, rgba(248,249,255,0.97) 0%, rgba(248,249,255,0.92) 45%, rgba(248,249,255,0.55) 70%, rgba(248,249,255,0.15) 100%)',
        }}
      />

      {/* Halo de resplandor azul cobalto */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-blue-500/10 blur-[130px] rounded-full pointer-events-none z-0" />

      {/* Contenido en primer plano */}
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="relative z-10 w-full px-4 sm:px-6 lg:px-8 py-16 text-center max-w-4xl mx-auto flex flex-col items-center"
      >
        <h1 className="font-headline-lg text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-bold tracking-tight leading-[1.05] uppercase text-slate-900">
          {/* H1 estable con keyword: el typewriter es decorativo para los
              buscadores (su texto cambia en cada rastreo, lo que hacía
              inestable la señal de la página). */}
          <span className="sr-only">{d.hero.a11yTitle}</span>
          <span aria-hidden="true">
            <span className="relative inline-block border-b-4 border-blue-500 pb-1">
              <span className="text-blue-600">{typed}</span>
              <span className="typewriter-cursor" />
            </span>
            .<br />
            <span className="text-slate-900">{line2}</span>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-blue-600 to-sky-500">
              {line3}
            </span>
          </span>
        </h1>

        <p className="mt-6 max-w-2xl mx-auto text-base sm:text-lg md:text-xl text-slate-600 font-normal leading-relaxed">
          {subtitle}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
          <a
            className="px-8 py-3.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold uppercase tracking-wider rounded-lg shadow-lg shadow-blue-600/25 transition-all duration-200"
            href={hero.ctaPrimary.href}
          >
            {ctaPrimary}
          </a>
          <a
            className="px-8 py-3.5 bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 text-xs font-bold uppercase tracking-wider rounded-lg shadow-sm hover:border-blue-400 transition-all duration-200"
            href={hero.ctaSecondary.href}
          >
            {ctaSecondary}
          </a>
        </div>

        <p className="mt-8 text-xs sm:text-sm text-slate-500 font-medium max-w-xl text-center">{note}</p>
      </motion.div>
    </section>
  );
}

/** Imágenes habilitadas, en el orden configurado desde el panel. */
function heroImages(site: ReturnType<typeof useSite>): { id: string; src: string; alt: string }[] {
  return site.heroImages.filter((img) => img.enabled && img.src.trim() !== '');
}
