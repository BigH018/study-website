// Forgiving cloze matching (CLAUDE.md §6.7). Pure — Node-safe.

export function normalize(s: string): string {
  return s
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '') // accents
    .toLowerCase()
    .replace(/[‘’`´]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[‐-―−]/g, '-')
    .replace(/°/g, '')
    .replace(/(\d),(?=\d{3})/g, '$1') // thousands separators: 1,000 → 1000
    .replace(/[^a-z0-9\s.]/g, ' ') // strip punctuation incl. - ' "
    .replace(/\.(?!\d)/g, ' ') // keep decimal points (4.5, .5) so 45 never matches 4.5
    .replace(/\b(a|an|the)\b/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  const prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let diag = prev[0];
    prev[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const tmp = prev[j];
      prev[j] = Math.min(prev[j] + 1, prev[j - 1] + 1, diag + (a[i - 1] === b[j - 1] ? 0 : 1));
      diag = tmp;
    }
  }
  return prev[b.length];
}

/** True if `input` matches any accepted answer: exact after normalising, or a small typo for longer words. */
export function isClozeMatch(input: string, answers: string[]): boolean {
  const got = normalize(input);
  if (!got) return false;
  const gotCompact = got.replace(/\s/g, '');
  return answers.some((ans) => {
    const want = normalize(ans);
    const wantCompact = want.replace(/\s/g, '');
    if (got === want || gotCompact === wantCompact) return true;
    if (/\d/.test(wantCompact)) return false; // numbers must match exactly (250 ≠ 270)
    const tol = wantCompact.length >= 10 ? 2 : wantCompact.length >= 5 ? 1 : 0;
    return tol > 0 && levenshtein(gotCompact, wantCompact) <= tol;
  });
}
