// Types for ABS News App
export interface NewsItem {
  id: string;
  title: string;
  description: string;
  date: string;
  url: string;
  category: string;
}

export interface ABSNewsState {
  news: NewsItem[];
  loading: boolean;
  error: string | null;
  searchTerm: string;
  selectedCategory: string;
  favorites: string[];
}
