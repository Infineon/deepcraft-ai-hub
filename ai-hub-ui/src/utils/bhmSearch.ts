export const bmhSearch = (text: string, pattern: string): boolean => {
  const text_len = text.length;
  const pattern_len = pattern.length;

  if (pattern_len === 0) return true;
  if (pattern_len > text_len) return false;

  const skipTable: Record<string, number> = {};

  for (let i = 0; i < pattern_len - 1; i++) {
    skipTable[pattern[i]] = pattern_len - i - 1;
  }

  let main_index = 0;

  while (main_index <= text_len - pattern_len) {
    let pattern_index = pattern_len - 1;

    while (pattern_index >= 0 && pattern[pattern_index] === text[main_index + pattern_index]) {
      pattern_index--;
    }

    if (pattern_index < 0) {
      return true;
    }

    const skipChar = text[main_index + pattern_len - 1];
    main_index += skipTable[skipChar] || pattern_len;
  }

  return false;
};
