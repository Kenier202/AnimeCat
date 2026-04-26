// Genre entity used for filter options in the catalog panel.
// The Anime model stores genres as string[] for simplicity,
// but this interface is needed when fetching the full list of available genres
// to populate the filter UI.
export interface Genre {
  id: number;
  name: string;
}
