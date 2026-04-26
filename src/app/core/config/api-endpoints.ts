// Single source of truth for all BFF route paths.
// `as const` lets TypeScript infer exact literal types and prevents
// accidental mutation of route strings at runtime.
export const API_ENDPOINTS = {
  anime: {
    trending: '/anime/trending',
    popular: '/anime/popular',
    topRated: '/anime/top-rated',
    seasonal: '/anime/seasonal',
    detail: (id: number) => `/anime/${id}`,
    search: '/anime/search',
  },
} as const;
