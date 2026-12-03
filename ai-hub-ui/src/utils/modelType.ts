const splitTypeEntry = (typeEntry: string): string[] => {
  return typeEntry
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
};

export const parseModelTypes = (typeField: string | string[] | undefined | null): string[] => {
  if (!typeField) return [];

  const source = Array.isArray(typeField) ? typeField : [typeField];

  return Array.from(new Set(source.flatMap(splitTypeEntry)));
};

export const formatModelType = (
  typeField: string | string[] | undefined | null,
  fallback = 'Concept'
): string => {
  const normalizedTypes = parseModelTypes(typeField);
  return normalizedTypes.length > 0 ? normalizedTypes.join(', ') : fallback;
};
