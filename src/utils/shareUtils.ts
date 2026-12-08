import { DiscLetter, DiscPercentages } from '../types/disc';
import { PROFILES, DUAL_PROFILES } from '../data/discData';

export interface SharedProfileData {
  name: string;
  dominant: DiscLetter;
  secondary: DiscLetter;
  dualCode?: string;
  pct: DiscPercentages;
  createdAt?: string;
}

interface CompactPayload {
  n: string; // name
  d: DiscLetter; // dominant
  s: DiscLetter; // secondary
  p: [number, number, number, number]; // [D, I, S, C]
  t?: number; // timestamp
}

/**
 * Encodes a profile into a URL-safe Base64 string
 */
export function encodeSharedProfile(data: SharedProfileData): string {
  try {
    const compact: CompactPayload = {
      n: data.name?.trim() || 'Profissional Tech',
      d: data.dominant,
      s: data.secondary,
      p: [data.pct.D, data.pct.I, data.pct.S, data.pct.C],
      t: Date.now(),
    };
    const json = JSON.stringify(compact);
    // Base64 encode handling unicode characters safely
    const encoded = btoa(encodeURIComponent(json));
    return encoded;
  } catch (err) {
    console.error('Failed to encode shared profile:', err);
    return '';
  }
}

/**
 * Decodes a URL-safe Base64 string into profile data
 */
export function decodeSharedProfile(encodedString: string): SharedProfileData | null {
  try {
    if (!encodedString) return null;
    const json = decodeURIComponent(atob(encodedString));
    const compact: CompactPayload = JSON.parse(json);

    if (
      !compact ||
      !compact.d ||
      !compact.s ||
      !Array.isArray(compact.p) ||
      compact.p.length !== 4
    ) {
      return null;
    }

    const pct: DiscPercentages = {
      D: Number(compact.p[0]) || 0,
      I: Number(compact.p[1]) || 0,
      S: Number(compact.p[2]) || 0,
      C: Number(compact.p[3]) || 0,
    };

    return {
      name: compact.n || 'Profissional Tech',
      dominant: compact.d,
      secondary: compact.s,
      dualCode: `${compact.d}${compact.s}`,
      pct,
      createdAt: compact.t ? new Date(compact.t).toISOString() : undefined,
    };
  } catch (err) {
    console.error('Failed to decode shared profile string:', err);
    return null;
  }
}

/**
 * Builds the full shareable URL
 */
export function buildShareUrl(data: SharedProfileData): string {
  const code = encodeSharedProfile(data);
  if (typeof window === 'undefined') {
    return `/?share=${code}`;
  }
  const baseUrl = `${window.location.origin}${window.location.pathname}`;
  return `${baseUrl}?share=${code}`;
}

/**
 * Formats social media sharing text
 */
export function generateSocialPostText(
  platform: 'linkedin' | 'twitter' | 'whatsapp',
  data: SharedProfileData,
  url: string
): string {
  const profile = PROFILES[data.dominant];
  const dual = DUAL_PROFILES[data.dualCode || `${data.dominant}${data.secondary}`];
  const title = profile?.title || `Perfil ${data.dominant}`;
  const userName = data.name || 'Profissional Tech';

  if (platform === 'twitter') {
    return `Meu perfil comportamental no Mapa Tech: ${title}\n` +
      `Distribuição: Executor: ${data.pct.D}% | Conector: ${data.pct.I}% | Consistente: ${data.pct.S}% | Analítico: ${data.pct.C}%\n` +
      `Veja minha análise completa e trilhas recomendadas:\n${url}\n\n#MapaTech #CarreiraTech`;
  }

  if (platform === 'whatsapp') {
    return `*Mapa Tech — Análise de Perfil Comportamental para TI*\n` +
      `Confira o perfil mapeado de ${userName}:\n` +
      `*Perfil Dominante:* ${title}\n` +
      `*Distribuição:* Executor:${data.pct.D}% | Conector:${data.pct.I}% | Consistente:${data.pct.S}% | Analítico:${data.pct.C}%\n` +
      (dual ? `*Diferencial:* ${dual.naturalStrength}\n` : '') +
      `\nVeja o relatório interativo completo aqui:\n${url}`;
  }

  // LinkedIn format
  return `Acabei de mapear meu perfil comportamental no Mapa Tech.\n\n` +
    `Resultado dominante: ${title}\n` +
    `Distribuição Comportamental:\n` +
    `- Executor: ${data.pct.D}% (Iniciativa, ação e foco em resultado)\n` +
    `- Conector: ${data.pct.I}% (Comunicação, empatia e articulação)\n` +
    `- Consistente: ${data.pct.S}% (Ritmo, organização e estabilidade)\n` +
    `- Analítico: ${data.pct.C}% (Lógica, precisão e qualidade)\n\n` +
    (dual ? `Diferencial no trabalho em equipe: "${dual.naturalStrength}"\n\n` : '') +
    `Confira meu relatório interativo com áreas recomendadas e trilha de estudos:\n${url}\n\n` +
    `#MapaTech #TransicaoDeCarreira #TechCareer #DesenvolvimentoProfissional`;
}

/**
 * Reconstructs a 20-answer array matching specific percentages
 */
export function buildAnswersFromPercentages(pct: DiscPercentages): DiscLetter[] {
  const letters: DiscLetter[] = [];
  const countD = Math.max(0, Math.round((pct.D / 100) * 20));
  const countI = Math.max(0, Math.round((pct.I / 100) * 20));
  const countS = Math.max(0, Math.round((pct.S / 100) * 20));
  const countC = Math.max(0, 20 - (countD + countI + countS));

  for (let i = 0; i < countD; i++) letters.push('D');
  for (let i = 0; i < countI; i++) letters.push('I');
  for (let i = 0; i < countS; i++) letters.push('S');
  for (let i = 0; i < countC; i++) letters.push('C');

  while (letters.length < 20) letters.push('C');
  return letters.slice(0, 20);
}

