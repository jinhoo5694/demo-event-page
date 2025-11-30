export interface TravelPackage {
  id: string;
  destination: string;
  region: 'southeast-asia' | 'europe' | 'domestic' | 'americas' | 'oceania' | 'japan';
  description: string;
  image: string;
  price: number;
  discountPrice: number;
  duration: string;
  includes: string[];
  type: 'resort' | 'activity' | 'culture' | 'city' | 'nature';
  rating: number;
  reviews: number;
  isPopular?: boolean;
  isNew?: boolean;
  departureDate?: string;
}

export type RegionFilter = TravelPackage['region'] | 'all';
export type TypeFilter = TravelPackage['type'] | 'all';
export type SortOption = 'popular' | 'price-low' | 'price-high' | 'latest';

export interface FilterState {
  region: RegionFilter;
  type: TypeFilter;
  priceRange: [number, number];
}
