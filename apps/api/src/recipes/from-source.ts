import { countParts } from './count-parts.js';

/** 식약처 COOKRCP01 한 건(row)을 저장 형태로 바꾼다. */
export type SourceRow = Record<string, string | undefined>;

const toHttps = (url: string | undefined) =>
  url?.trim().replace(/^http:\/\//, 'https://') || null;

const toNumber = (value: string | undefined) => {
  const n = Number(value?.trim() || NaN);
  return Number.isFinite(n) ? n : null;
};

export function fromSource(row: SourceRow) {
  const steps = Array.from({ length: 20 }, (_, i) => {
    const key = String(i + 1).padStart(2, '0');
    const text = (row[`MANUAL${key}`] ?? '')
      .replace(/\s+/g, ' ')
      .trim()
      .replace(/^\d+\.\s*/, '')
      // 원본은 문장 끝에 사진 표시용 a, b, c 가 붙어 있다
      .replace(/(?<=[.!?)])\s*[a-z]$/, '');
    return { text, imageUrl: toHttps(row[`MANUAL_IMG${key}`]) };
  })
    .filter((step) => step.text)
    .map((step, i) => ({ order: i + 1, ...step }));

  return {
    sourceSeq: row.RCP_SEQ!.trim(),
    name: row.RCP_NM!.trim(),
    category: row.RCP_PAT2?.trim() ?? '',
    partsText: row.RCP_PARTS_DTLS?.trim() ?? '',
    partCount: countParts(row.RCP_PARTS_DTLS ?? ''),
    imageUrl: toHttps(row.ATT_FILE_NO_MAIN),
    stepCount: steps.length,
    tip: row.RCP_NA_TIP?.trim() || null,
    kcal: toNumber(row.INFO_ENG),
    carbs: toNumber(row.INFO_CAR),
    protein: toNumber(row.INFO_PRO),
    fat: toNumber(row.INFO_FAT),
    sodium: toNumber(row.INFO_NA),
    steps,
  };
}
