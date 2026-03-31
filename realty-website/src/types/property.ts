export interface Property {
  id: number;
  title: string;
  address: string;
  price: string;
  beds: number;
  baths: number;
  sqft: number;
  image: string;
  badge?: string;
  type: 'house' | 'apartment' | 'villa' | 'condo';
}
