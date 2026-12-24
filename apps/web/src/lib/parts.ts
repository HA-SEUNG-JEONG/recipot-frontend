/** 재료 글을 줄바꿈과 괄호 밖 쉼표에서 나눠 항목 목록으로 만든다. */
export function splitParts(partsText: string): string[] {
  return partsText
    .split(/\n|,(?![^()]*\))/)
    .map((part) => part.trim())
    .filter(Boolean);
}
