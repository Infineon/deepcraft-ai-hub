import { Models } from './interface';
import { bmhSearch } from './bhmSearch';
import { parseModelTypes } from './modelType';

export const searchModels = (models: Models[], query: string): Models[] => {
  const trimed_query = normalize(query);
  if (!trimed_query) return models;

  return models.filter((model) => {
    const searchFields = [
      model.title,
      ...parseModelTypes(model.Type),
      ...(model.domain ?? []),
      model?.description ?? '',
      ...(model.application ?? []),
      ...(model.kit ?? []),
      ...(model.device ?? []),
    ];

    const combined_text = normalize(searchFields.join(' '));
    return bmhSearch(combined_text, trimed_query);
  });
};

const normalize = (text: string): string =>
  text
    .toLowerCase()
    .replace(/[\u2122\u00AE™®]/g, '')
    .trim();
