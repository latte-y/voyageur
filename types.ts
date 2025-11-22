export interface Destination {
  id: string;
  name: string;
  location: string;
  description: string;
  tags: string[];
  imageUrl: string;
  priceLevel: 'Budget' | 'Standard' | 'Luxury';
  highlights: string[]; // 旅のハイライト（箇条書き）
  localFood: string;    // おすすめの食事
}

export interface SearchState {
  query: string;
  isLoading: boolean;
  results: Destination[];
  error: string | null;
}

export enum ViewMode {
  HOME = 'HOME',
  DETAILS = 'DETAILS'
}