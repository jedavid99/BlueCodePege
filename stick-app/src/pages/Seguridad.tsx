import { LegalShell } from './legal/LegalShell';
import { SECURITY } from '../i18n/legal';
import { useLang } from '../i18n';

/** Seguridad & Compliance en ES / EN / PT (contenido en i18n/legal). */
export function Seguridad() {
  const lang = useLang();
  return <LegalShell path="/seguridad" {...SECURITY[lang]} />;
}
