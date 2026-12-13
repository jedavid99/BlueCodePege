import { LegalShell } from './legal/LegalShell';
import { PRIVACY } from '../i18n/legal';
import { useLang } from '../i18n';

/** Política de privacidad en ES / EN / PT (contenido en i18n/legal). */
export function Privacidad() {
  const lang = useLang();
  return <LegalShell path="/privacidad" {...PRIVACY[lang]} />;
}
