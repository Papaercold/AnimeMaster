
// --- Types ---
export type MediaType = 'anime' | 'manga';

export interface ApiImage {
  jpg: { image_url: string; large_image_url: string };
}

export interface BaseItem {
  mal_id: number;
  title: string;
  images: ApiImage;
  score: number;
  scored_by: number;
  rank: number;
  popularity: number;
  synopsis: string;
  year: number;
  status: string;
  genres: { name: string }[];
  type: string;
  aired?: { from: string };
  published?: { from: string };
}

export interface CharacterItem {
  character: {
    mal_id: number;
    name: string;
    images: ApiImage;
  };
  role: string;
  favorites: number;
}

export interface RecommendationItem {
  entry: {
    mal_id: number;
    title: string;
    images: ApiImage;
  };
}

export interface LibraryItem extends BaseItem {
  notes: string;
  addedAt: number;
  userStatus: 'planning' | 'completed' | 'dropped' | 'active';
}
