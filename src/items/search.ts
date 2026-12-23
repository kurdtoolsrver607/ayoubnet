import type { CompanyLocation, ItemRecord, LocationType } from './types';
import { normalizeDigits } from './feedback';

/**
 * Normalizes Kurdish, Arabic, and English text for fast typo-tolerant matching.
 */
export function normalizeText(input: string): string {
  return normalizeDigits(input)
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '') // diacritics & tatweel
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/[ىيئ]/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/[ةۀه]/g, 'ە')
    .replace(/[ۆؤ]/g, 'و')
    .replace(/ڕ/g, 'ر')
    .replace(/ڵ/g, 'ل')
    .replace(/[\-_\/\\.,;:()\[\]{}"']+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  if (Math.abs(m - n) > 3) return 99;

  const prev = new Array<number>(n + 1);
  const curr = new Array<number>(n + 1);
  for (let j = 0; j <= n; j++) prev[j] = j;

  for (let i = 1; i <= m; i++) {
    curr[0] = i;
    const ca = a.charCodeAt(i - 1);
    for (let j = 1; j <= n; j++) {
      const cost = ca === b.charCodeAt(j - 1) ? 0 : 1;
      curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
    }
    for (let j = 0; j <= n; j++) prev[j] = curr[j];
  }
  return prev[n];
}

function tokenMatchScore(queryToken: string, target: string, targetTokens: string[]): number {
  if (!queryToken) return 0;
  if (target === queryToken) return 100;
  if (target.startsWith(queryToken)) return 85;
  if (target.includes(queryToken)) return 65;

  let best = 0;
  const maxDist = queryToken.length <= 3 ? 1 : queryToken.length <= 6 ? 2 : 3;

  for (const tok of targetTokens) {
    if (tok === queryToken) return 95;
    if (tok.startsWith(queryToken)) {
      best = Math.max(best, 80);
      continue;
    }
    if (tok.includes(queryToken)) {
      best = Math.max(best, 60);
      continue;
    }
    // Check fuzzy prefix & full token edit distance
    if (queryToken.length >= 3) {
      const dist = levenshtein(queryToken, tok);
      if (dist <= maxDist) {
        best = Math.max(best, 52 - dist * 12);
      } else if (tok.length > queryToken.length) {
        const prefixDist = levenshtein(queryToken, tok.slice(0, queryToken.length));
        if (prefixDist <= 1) {
          best = Math.max(best, 44);
        }
      }
    }
  }
  return best;
}

export type SearchScope = 'all' | 'items' | 'skips' | 'shelves' | 'companies';

export interface SearchFilterOptions {
  warehouseId?: string;
  locationType?: 'all' | LocationType;
  company?: string;
  scope?: SearchScope;
}

export interface ItemSearchResult {
  item: ItemRecord;
  score: number;
  matchedFields: string[];
}

export function searchItems(
  items: ItemRecord[],
  rawQuery: string,
  filters: SearchFilterOptions = {}
): ItemSearchResult[] {
  const qNorm = normalizeText(rawQuery);
  const qTokens = qNorm ? qNorm.split(' ').filter(Boolean) : [];
  const qBarcodeNorm = normalizeDigits(rawQuery).toLowerCase().replace(/[^a-z0-9]/g, '');
  const scope = filters.scope || 'all';

  const results: ItemSearchResult[] = [];

  if (scope === 'companies') {
    return results;
  }

  for (const item of items) {
    if (filters.warehouseId && filters.warehouseId !== 'all') {
      const hasWh = item.locations?.some((l) => l.warehouseId === filters.warehouseId);
      if (!hasWh) continue;
    }
    const effectiveLocType =
      scope === 'skips' ? 'skip' : scope === 'shelves' ? 'shelf' : filters.locationType;
    if (effectiveLocType && effectiveLocType !== 'all') {
      const hasType = item.locations?.some((l) => l.type === effectiveLocType);
      if (!hasType) continue;
    }
    if (filters.company && filters.company !== 'all') {
      if (normalizeText(item.company || '') !== normalizeText(filters.company)) continue;
    }

    if (!qNorm) {
      results.push({ item, score: 1, matchedFields: [] });
      continue;
    }

    const nameN = normalizeText(item.name);
    const sciN = normalizeText(item.scientificName || '');
    const compN = normalizeText(item.company || '');
    const bcAll = [item.barcode || '', ...(item.extraBarcodes || [])]
      .map((b) => normalizeDigits(b).toLowerCase().replace(/[^a-z0-9]/g, ''))
      .filter(Boolean);
    const locNumbers = (item.locations || []).map((l) => normalizeText(l.number));
    const locNumStripped = locNumbers.map((n) => n.replace(/^0+/, '') || '0');
    const locWhNames = (item.locations || []).map((l) => normalizeText(l.warehouseName));
    const noteN = normalizeText(item.note || '');

    // Direct barcode match (ignores dashes, spaces, casing, Arabic/Kurdish digits)
    if (
      qBarcodeNorm.length >= 3 &&
      bcAll.some((bc) => bc === qBarcodeNorm || bc.includes(qBarcodeNorm))
    ) {
      results.push({
        item,
        score: bcAll.includes(qBarcodeNorm) ? 600 : 360,
        matchedFields: ['barcode'],
      });
      continue;
    }

    const nameTokens = nameN.split(' ').filter(Boolean);
    const sciTokens = sciN.split(' ').filter(Boolean);
    const compTokens = compN.split(' ').filter(Boolean);
    const noteTokens = noteN.split(' ').filter(Boolean);

    let totalScore = 0;
    let allTokensMatched = true;
    const matchedFields = new Set<string>();

    for (const qt of qTokens) {
      // Skip filler words like "سکێپ" / "سکێپی" / "ڕف" / "ڕفی" / "skip" / "shelf" when extracting number
      const isSkipWord = /^(سکێپ|سکێپی|سكيب|سکیپ|skip|sk)$/.test(qt);
      const isShelfWord = /^(ڕف|ڕفی|رف|رفی|shelf|sh|rack)$/.test(qt);
      if (isSkipWord) {
        if (item.locations?.some((l) => l.type === 'skip')) {
          totalScore += 30;
          matchedFields.add('location');
          continue;
        }
      }
      if (isShelfWord) {
        if (item.locations?.some((l) => l.type === 'shelf')) {
          totalScore += 30;
          matchedFields.add('location');
          continue;
        }
      }

      const qtStripped = /^\d+$/.test(qt) ? qt.replace(/^0+/, '') || '0' : qt;
      const sName = scope === 'skips' || scope === 'shelves' ? 0 : tokenMatchScore(qt, nameN, nameTokens) * 1.4;
      const sSci = scope === 'skips' || scope === 'shelves' ? 0 : sciN ? tokenMatchScore(qt, sciN, sciTokens) * 1.15 : 0;
      const sComp = scope === 'skips' || scope === 'shelves' ? 0 : compN ? tokenMatchScore(qt, compN, compTokens) * 1.25 : 0;
      const sLocExact = locNumbers.some((n, idx) => n === qt || locNumStripped[idx] === qtStripped) ? 180 : 0;
      const sLocPartial = !sLocExact && locNumbers.some((n) => n.includes(qt)) ? 75 : 0;
      const sWh = locWhNames.some((w) => w.includes(qt)) ? 40 : 0;
      const sNote = scope === 'skips' || scope === 'shelves' ? 0 : noteN ? tokenMatchScore(qt, noteN, noteTokens) * 0.55 : 0;

      const best = Math.max(sName, sSci, sComp, sLocExact, sLocPartial, sWh, sNote);
      if (best <= 0) {
        allTokensMatched = false;
        break;
      }

      if (best === sName) matchedFields.add('name');
      else if (best === sSci) matchedFields.add('scientificName');
      else if (best === sComp) matchedFields.add('company');
      else if (best === sLocExact || best === sLocPartial || best === sWh) matchedFields.add('location');
      else if (best === sNote) matchedFields.add('note');

      totalScore += best;
    }

    if (allTokensMatched && totalScore > 0) {
      if (nameN === qNorm) totalScore += 180;
      else if (compN === qNorm) totalScore += 160;
      else if (nameN.startsWith(qNorm)) totalScore += 80;
      else if (compN.startsWith(qNorm)) totalScore += 75;
      results.push({ item, score: totalScore, matchedFields: Array.from(matchedFields) });
    }
  }

  results.sort((a, b) => b.score - a.score || b.item.updatedAt - a.item.updatedAt);
  return results;
}

export function searchCompanyLocations(
  companyLocs: CompanyLocation[],
  rawQuery: string,
  filters: SearchFilterOptions = {}
): CompanyLocation[] {
  const scope = filters.scope || 'all';
  if (scope === 'items') return [];

  const qNorm = normalizeText(rawQuery);
  const qTokens = qNorm ? qNorm.split(' ').filter(Boolean) : [];
  const effectiveLocType =
    scope === 'skips' ? 'skip' : scope === 'shelves' ? 'shelf' : filters.locationType;

  return companyLocs.filter((cl) => {
    if (filters.warehouseId && filters.warehouseId !== 'all' && cl.warehouseId !== filters.warehouseId) {
      return false;
    }
    if (effectiveLocType && effectiveLocType !== 'all' && cl.locationType !== effectiveLocType) {
      return false;
    }
    if (filters.company && filters.company !== 'all') {
      if (normalizeText(cl.company) !== normalizeText(filters.company)) return false;
    }
    if (!qNorm) return true;

    const compN = normalizeText(cl.company);
    const numN = normalizeText(cl.number);
    const numStripped = numN.replace(/^0+/, '') || '0';
    const whN = normalizeText(cl.warehouseName);
    const compTokens = compN.split(' ').filter(Boolean);

    return qTokens.every((qt) => {
      if (/^(سکێپ|سکێپی|سكيب|سکیپ|skip|sk)$/.test(qt)) return cl.locationType === 'skip';
      if (/^(ڕف|ڕفی|رف|رفی|shelf|sh|rack)$/.test(qt)) return cl.locationType === 'shelf';
      const qtStripped = /^\d+$/.test(qt) ? qt.replace(/^0+/, '') || '0' : qt;
      return (
        tokenMatchScore(qt, compN, compTokens) > 0 ||
        numN === qt ||
        numStripped === qtStripped ||
        numN.includes(qt) ||
        whN.includes(qt)
      );
    });
  });
}

export function findItemByBarcode(items: ItemRecord[], barcode: string): ItemRecord | null {
  const clean = normalizeDigits(barcode).toLowerCase().replace(/[^a-z0-9]/g, '');
  if (!clean) return null;
  for (const item of items) {
    if (item.barcode && normalizeDigits(item.barcode).toLowerCase().replace(/[^a-z0-9]/g, '') === clean) return item;
    if (item.extraBarcodes?.some((b) => normalizeDigits(b).toLowerCase().replace(/[^a-z0-9]/g, '') === clean)) return item;
  }
  return null;
}

export function getAutocompleteSuggestions(
  values: string[],
  query: string,
  limit = 6
): string[] {
  const uniqueMap = new Map<string, string>();
  for (const raw of values) {
    const trimmed = (raw || '').trim();
    if (!trimmed) continue;
    const key = normalizeText(trimmed);
    if (!uniqueMap.has(key)) uniqueMap.set(key, trimmed);
  }

  const all = Array.from(uniqueMap.entries());
  const qNorm = normalizeText(query);
  if (!qNorm) {
    return all.slice(0, limit).map(([, v]) => v);
  }

  const scored: Array<{ val: string; score: number }> = [];
  for (const [norm, val] of all) {
    if (norm === qNorm) continue; // already exact match
    if (norm.startsWith(qNorm)) {
      scored.push({ val, score: 100 - norm.length * 0.01 });
    } else if (norm.includes(qNorm)) {
      scored.push({ val, score: 70 - norm.length * 0.01 });
    } else if (qNorm.length >= 2) {
      const tokens = norm.split(' ');
      const best = Math.max(...tokens.map((t) => tokenMatchScore(qNorm, t, [t])));
      if (best > 30) scored.push({ val, score: best });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((s) => s.val);
}

export function formatLocationLabel(
  type: LocationType,
  number: string,
  lang: 'ku' | 'ar' | 'en'
): string {
  const num = normalizeDigits(number).trim();
  if (lang === 'en') {
    return `${type === 'skip' ? 'Skip' : 'Shelf'} ${num}`;
  }
  if (lang === 'ar') {
    return `${type === 'skip' ? 'سكيب' : 'رف'} ${num}`;
  }
  return `${type === 'skip' ? 'سکێپی' : 'ڕفی'} ${num}`;
}

export function formatLocationTypeShort(type: LocationType, lang: 'ku' | 'ar' | 'en'): string {
  if (lang === 'en') return type === 'skip' ? 'Skip' : 'Shelf';
  if (lang === 'ar') return type === 'skip' ? 'سكيب' : 'رف';
  return type === 'skip' ? 'سکێپ' : 'ڕف';
}
