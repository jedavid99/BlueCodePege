import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useSite, whatsappHref } from '../store/site';
import { es, tx, useDict } from '../i18n';

/**
 * Botón flotante de WhatsApp con panel de consulta desplegable.
 *
 * En lugar de saltar directo a `wa.me`, el clic abre una tarjeta (estilo chat)
 * donde el cliente elige el tipo de app y escribe su consulta; al enviar se
 * abre WhatsApp con el mensaje ya compuesto:
 *
 *   <saludo configurable>
 *   Tipo de app: Apps Móviles
 *   Consulta: texto del cliente
 *
 * Posición y textos base siguen configurables desde el panel de administración.
 */

/** Tipos de producto: se reutilizan las etiquetas del formulario de contacto. */
const APP_TYPES = ['saas', 'cloud', 'mobile', 'security', 'other'] as const;

export function WhatsAppFab() {
  const site = useSite();
  const d = useDict();

  const [open, setOpen] = useState(false);
  const [type, setType] = useState<string>(APP_TYPES[0]);
  const [text, setText] = useState('');

  const panelRef = useRef<HTMLDivElement>(null);
  const fabRef = useRef<HTMLButtonElement>(null);
  const areaRef = useRef<HTMLTextAreaElement>(null);

  // Etiqueta traducida solo si el panel no la ha cambiado
  const label = tx(site.whatsapp.label, es.whatsapp.label, d.whatsapp.label);
  const right = site.whatsapp.position !== 'izquierda';
  const side = right ? 'right-4 sm:right-6' : 'left-4 sm:left-6';

  // Opción elegida: «other» vive en el diccionario del panel de consulta
  const typeLabel = type === 'other' ? d.whatsapp.other : d.contact.types[type] ?? type;

  /** Texto final que llega a WhatsApp (saludo + tipo + consulta). */
  const composed = [
    site.whatsapp.message.trim(),
    `${d.whatsapp.typeLabel}: ${typeLabel}`,
    text.trim() ? `${d.whatsapp.messageLabel}: ${text.trim()}` : '',
  ]
    .filter(Boolean)
    .join('\n\n');

  const sendHref = whatsappHref({ ...site.whatsapp, message: composed });
  const canSend = Boolean(sendHref) && text.trim().length > 0;

  // Cierre con Escape y con clic fuera (el clic en el propio FAB lo alterna)
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (panelRef.current?.contains(target) || fabRef.current?.contains(target)) return;
      setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [open]);

  // Al abrir, el foco cae en el área de texto
  useEffect(() => {
    if (!open) return;
    const id = window.setTimeout(() => areaRef.current?.focus(), 140);
    return () => window.clearTimeout(id);
  }, [open]);

  // Sin número válido (o desactivado en el panel) no se pinta nada
  if (!whatsappHref(site.whatsapp)) return null;

  const handleSend = (e: FormEvent) => {
    e.preventDefault();
    if (!canSend || !sendHref) return;
    window.open(sendHref, '_blank', 'noopener,noreferrer');
    setOpen(false);
  };

  return (
    <>
      {/* Tarjeta de consulta */}
      <AnimatePresence>
        {open && (
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="false"
            aria-label={d.whatsapp.title}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 340, damping: 28 }}
            className={`fixed bottom-24 z-50 w-[min(92vw,22rem)] rounded-2xl bg-white border border-slate-200 shadow-[0_18px_50px_rgba(15,23,42,0.28)] overflow-hidden ${
              right ? 'origin-bottom-right' : 'origin-bottom-left'
            } ${side}`}
          >
            {/* Cabecera */}
            <div className="flex items-start gap-3 px-4 py-3.5 border-b border-slate-100">
              <span className="w-8 h-8 shrink-0 rounded-full bg-[#25D366] flex items-center justify-center text-white" aria-hidden="true">
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
                </svg>
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold text-slate-900 leading-tight">{d.whatsapp.title}</p>
                <p className="text-[11px] text-slate-500 leading-snug mt-0.5">{d.whatsapp.intro}</p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={d.whatsapp.close}
                className="shrink-0 -mr-1 -mt-0.5 w-8 h-8 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 flex items-center justify-center transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            {/* Cuerpo: tipo de app + consulta */}
            <form onSubmit={handleSend} className="p-4 space-y-3">
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-600 mb-1.5" htmlFor="wa-type">
                  {d.whatsapp.typeLabel}
                </label>
                <select
                  id="wa-type"
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:border-[#25D366] focus:bg-white transition-all cursor-pointer"
                >
                  {APP_TYPES.map((value) => (
                    <option key={value} value={value}>
                      {value === 'other' ? d.whatsapp.other : d.contact.types[value]}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-600 mb-1.5" htmlFor="wa-message">
                  {d.whatsapp.messageLabel} <span className="text-[#1fbc5b]">*</span>
                </label>
                <textarea
                  id="wa-message"
                  ref={areaRef}
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder={d.whatsapp.placeholder}
                  rows={4}
                  maxLength={600}
                  required
                  className="w-full px-3.5 py-3 bg-slate-100 border border-transparent rounded-xl text-sm text-slate-900 placeholder-slate-400 resize-none focus:outline-none focus:bg-white focus:border-[#25D366] transition-all"
                />
              </div>

              {/* Pie: aviso + envío */}
              <div className="flex items-center justify-between gap-3 pt-0.5">
                <p className="text-[11px] text-slate-400 leading-tight">
                  {text.length}/600
                </p>
                <button
                  type="submit"
                  disabled={!canSend}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                    canSend
                      ? 'bg-[#25D366] hover:bg-[#1fbc5b] text-white shadow-[0_6px_16px_rgba(37,211,102,0.35)] hover:-translate-y-0.5 cursor-pointer'
                      : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  <span>{d.whatsapp.send}</span>
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    send
                  </span>
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Botón flotante: alterna el panel */}
      <motion.button
        ref={fabRef}
        type="button"
        initial={{ opacity: 0, scale: 0.6, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 1, type: 'spring', stiffness: 260, damping: 18 }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label={label}
        className={`group fixed bottom-5 z-40 flex items-center gap-2.5 pl-3.5 pr-4 py-3 rounded-full bg-[#25D366] text-[#111B21] shadow-[0_8px_24px_rgba(37,211,102,0.45)] hover:bg-[#1fbc5b] transition-colors cursor-pointer ${
          right ? 'right-4 sm:right-6' : 'left-4 sm:left-6'
        }`}
      >
        <span className="w-7 h-7 flex items-center justify-center shrink-0 text-white" aria-hidden="true">
          <svg viewBox="0 0 24 24" className="w-7 h-7 fill-current">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
          </svg>
        </span>
        <span className="hidden sm:block text-xs font-bold uppercase tracking-wider whitespace-nowrap">
          {label}
        </span>
      </motion.button>
    </>
  );
}
