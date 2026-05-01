export interface Movie {
  id: number;
  backdropUrl: string;
  posterUrl: string;
  title: string;
  plot: string;
  releaseYear: number;
  language: string;
  tmdbRating: number;
  runtime: number;
  trailerUrl: string;
  trailerYoutubeId: string;
  genres: string[];
  director: string;
  production: string;
  budget: string;
  revenue: string;
  awardsSummary: string;
}
