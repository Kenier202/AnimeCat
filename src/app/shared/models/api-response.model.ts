// Pagination metadata returned by the BFF for list endpoints (search, catalog).
// Mirrors AniList's pagination shape so the C# BFF can forward it with minimal mapping.
export interface PageInfo {
  total: number;
  perPage: number;
  currentPage: number;
  lastPage: number;
  hasNextPage: boolean;
}

// Generic paginated wrapper. T will be Anime in most cases.
export interface PaginatedResponse<T> {
  data: T[];
  pageInfo: PageInfo;
}

// Standard error shape returned by the BFF.
export interface ApiError {
  message: string;
  statusCode: number;
}
