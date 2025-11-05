import { SelectQueryBuilder } from 'typeorm';

export const applyFiltersHelper = <T extends Record<string, any>>(
  query: SelectQueryBuilder<T>,
  filters: Record<string, any>,
) => {
  Object.entries(filters).forEach(([key, value], index) => {
    if (value === undefined || value === null) return;
    const paramName = key.replace('.', '_');

    const method = index === 0 ? 'where' : 'andWhere';
    query[method](`${key} = :${paramName}`, { [paramName]: value as string });
  });
};
