/** Clases compartidas de los formularios del panel (misma identidad visual). */
import { useState } from 'react';
import { useProfile } from './profile';

/* ------------------------------------------------------------------ *
 * Tablas del panel: misma identidad visual y densidad ajustable desde
 * Ajustes → Preferencias («Densidad de las tablas»).
 * ------------------------------------------------------------------ */

export const TABLE_SHELL = 'bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden';
export const TABLE_SCROLL = 'overflow-x-auto';
export const TABLE_BASE = 'w-full min-w-[960px] text-left border-separate border-spacing-0';

export interface TableDensity {
  compact: boolean;
  /** Fila de cabecera */
  head: string;
  /** Celda de cabecera */
  th: string;
  /** Celda de cuerpo */
  td: string;
  /** Fila de cuerpo (rayado + hover) */
  row: string;
  /** Contenedor de fila de acciones */
  actions: string;
}

export function useTableDensity(): TableDensity {
  const compact = useProfile().prefs.density === 'compacta';
  return {
    compact,
    head: 'bg-slate-50',
    th: `sticky top-0 z-10 bg-slate-50 border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500 ${
      compact ? 'px-2.5 py-2' : 'px-3 py-3'
    }`,
    td: `border-b border-slate-100 align-middle ${compact ? 'px-2.5 py-2' : 'px-3 py-3.5'}`,
    row: 'transition-colors odd:bg-white even:bg-slate-50/50 hover:bg-blue-50/60',
    actions: compact ? 'px-3 py-1.5' : 'px-4 py-2.5',
  };
}

export const inputClass =
  'w-full bg-white border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-shadow';

export const labelClass = 'block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5';
export const hintClass = 'mt-1.5 text-xs text-slate-500';
export const sectionClass = 'bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6';
export const titleClass = 'flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-600';

/** Interruptor accesible (checkbox con apariencia de switch). */
export function Switch({
  checked,
  onChange,
  label,
  hint,
  disabled,
}: {
  checked: boolean;
  onChange: (value: boolean) => void;
  label: string;
  hint?: string;
  disabled?: boolean;
}) {
  return (
    <div className={`flex items-start justify-between gap-4 py-3 ${disabled ? 'opacity-50' : ''}`}>
      <div className="min-w-0">
        <label className="block text-sm font-semibold text-slate-800 cursor-pointer">{label}</label>
        {hint && <p className="mt-0.5 text-xs text-slate-500 leading-relaxed">{hint}</p>}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={`relative shrink-0 w-11 h-6 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-200 ${
          checked ? 'bg-blue-600' : 'bg-slate-300'
        } ${disabled ? 'cursor-not-allowed' : 'cursor-pointer'}`}
      >
        <span
          className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${
            checked ? 'translate-x-5' : ''
          }`}
          aria-hidden="true"
        />
      </button>
    </div>
  );
}

/** Botones de reordenar (arriba/abajo) accesibles. */
export function OrderButtons({
  onUp,
  onDown,
  disabledUp,
  disabledDown,
  label,
}: {
  onUp: () => void;
  onDown: () => void;
  disabledUp?: boolean;
  disabledDown?: boolean;
  label: string;
}) {
  return (
    <span className="flex items-center gap-1">
      <button
        type="button"
        onClick={onUp}
        disabled={disabledUp}
        aria-label={`Subir ${label}`}
        title="Subir"
        className="w-8 h-8 rounded-md border border-slate-200 text-slate-500 hover:text-blue-600 hover:border-blue-300 hover:bg-blue-50 flex items-center justify-center transition-colors disabled:opacity-35 disabled:cursor-not-allowed disabled:hover:text-slate-500 disabled:hover:border-slate-200 disabled:hover:bg-transparent"
      >
        <span className="material-symbols-outlined text-[18px]">arrow_upward</span>
      </button>
      <button
        type="button"
        onClick={onDown}
        disabled={disabledDown}
        aria-label={`Bajar ${label}`}
        title="Bajar"
        className="w-8 h-8 rounded-md border border-slate-200 text-slate-500 hover:text-blue-600 hover:border-blue-300 hover:bg-blue-50 flex items-center justify-center transition-colors disabled:opacity-35 disabled:cursor-not-allowed disabled:hover:text-slate-500 disabled:hover:border-slate-200 disabled:hover:bg-transparent"
      >
        <span className="material-symbols-outlined text-[18px]">arrow_downward</span>
      </button>
    </span>
  );
}

/** Mueve un elemento dentro de una copia del array. */
export function move<T>(list: T[], index: number, delta: number): T[] {
  const next = [...list];
  const target = index + delta;
  if (target < 0 || target >= next.length) return next;
  const [item] = next.splice(index, 1);
  next.splice(target, 0, item);
  return next;
}

export interface ComboboxOption {
  key: string;
  title: string;
  subtitle?: string;
  icon?: string;
}

/**
 * Selector con búsqueda: escribe para filtrar las opciones del catálogo y
 * pulsa una para añadirla. Se usa para componer Capacidades Técnicas,
 * Metodología y Tarifas desde opciones ya redactadas.
 */
export function Combobox({
  options,
  onSelect,
  placeholder = 'Buscar opciones…',
  emptyText = 'Sin resultados. Escribe el texto a mano si quieres algo propio.',
}: {
  options: ComboboxOption[];
  onSelect: (key: string) => void;
  placeholder?: string;
  emptyText?: string;
}) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);

  const q = query.trim().toLowerCase();
  const filtered = q
    ? options.filter((o) => `${o.title} ${o.subtitle ?? ''}`.toLowerCase().includes(q))
    : options;

  const pick = (key: string) => {
    onSelect(key);
    setQuery('');
    setOpen(false);
  };

  return (
    <div className="relative">
      <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-[18px] pointer-events-none">
        search
      </span>
      <input
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={(e) => {
          if (e.key === 'Escape') setOpen(false);
          if (e.key === 'Enter' && filtered.length > 0) {
            e.preventDefault();
            pick(filtered[0].key);
          }
        }}
        placeholder={placeholder}
        role="combobox"
        aria-expanded={open}
        aria-controls="combobox-list"
        className="w-full bg-white border border-slate-300 rounded-lg pl-9 pr-9 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
      />
      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[11px] font-mono text-slate-400 pointer-events-none">
        {filtered.length}
      </span>

      {open && (
        <>
          <button
            type="button"
            className="fixed inset-0 z-30 cursor-default"
            aria-label="Cerrar el buscador"
            onClick={() => setOpen(false)}
          />
          <ul
            id="combobox-list"
            role="listbox"
            className="absolute z-40 left-0 right-0 mt-2 max-h-60 overflow-y-auto bg-white border border-slate-200 rounded-xl shadow-xl py-1.5"
          >
            {filtered.length === 0 ? (
              <li className="px-3.5 py-3 text-xs text-slate-500">{emptyText}</li>
            ) : (
              filtered.map((option) => (
                <li key={option.key}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={false}
                    onClick={() => pick(option.key)}
                    className="w-full text-left px-3.5 py-2.5 hover:bg-blue-50 focus:bg-blue-50 focus:outline-none transition-colors"
                  >
                    <span className="flex items-start gap-2.5">
                      {option.icon && (
                        <span className="material-symbols-outlined text-[17px] text-blue-600 mt-0.5">{option.icon}</span>
                      )}
                      <span className="min-w-0">
                        <span className="block text-sm font-semibold text-slate-800">{option.title}</span>
                        {option.subtitle && (
                          <span className="block text-xs text-slate-500 leading-snug mt-0.5 line-clamp-2">
                            {option.subtitle}
                          </span>
                        )}
                      </span>
                    </span>
                  </button>
                </li>
              ))
            )}
          </ul>
        </>
      )}
    </div>
  );
}
