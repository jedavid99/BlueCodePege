import { LegalShell } from './legal/LegalShell';
import { TERMS } from '../i18n/legal';
import { useLang } from '../i18n';

/** Términos de servicio en ES / EN / PT (contenido en i18n/legal). */
export function Terminos() {
  const lang = useLang();
  return <LegalShell path="/terminos" {...TERMS[lang]} />;
}
