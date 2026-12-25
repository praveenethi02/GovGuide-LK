import type { ServiceCategory } from "./service-categories";

export function filterServiceCategories(
  categories: ServiceCategory[],
  query: string,
): ServiceCategory[] {
  const normalizedQuery = query.trim().toLocaleLowerCase();

  if (!normalizedQuery) return categories;

  return categories.filter((category) => {
    const searchableText = [
      category.title,
      category.description,
      ...category.resources.map((resource) => resource.label),
    ].join(" ").toLocaleLowerCase();

    return searchableText.includes(normalizedQuery);
  });
}
