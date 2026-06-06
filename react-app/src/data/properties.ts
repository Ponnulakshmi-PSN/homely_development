export type ListingType = 'sale' | 'rent';
export type PropertyType = 'house' | 'apartment' | 'condo' | 'villa' | 'penthouse';

export interface Property {
  id: string;
  name: string;
  location: string;
  price: number;
  listingType: ListingType;
  propertyType: PropertyType;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  imageGradient: string;   // CSS gradient string (placeholder until real images)
  featured: boolean;
}

export const PROPERTIES: Property[] = [
  {
    id: '1',
    name: 'Modern Family Villa',
    location: 'Beverly Hills, CA',
    price: 485000,
    listingType: 'sale',
    propertyType: 'villa',
    bedrooms: 4,
    bathrooms: 3,
    sqft: 2400,
    imageGradient: 'linear-gradient(135deg,#b8cce0,#8fafc8)',
    featured: true,
  },
  {
    id: '2',
    name: 'Downtown Apartment',
    location: 'Manhattan, NY',
    price: 3200,
    listingType: 'rent',
    propertyType: 'apartment',
    bedrooms: 2,
    bathrooms: 2,
    sqft: 1100,
    imageGradient: 'linear-gradient(135deg,#b8d4c0,#8ab89a)',
    featured: true,
  },
  {
    id: '3',
    name: 'Luxury Penthouse',
    location: 'Miami Beach, FL',
    price: 720000,
    listingType: 'sale',
    propertyType: 'penthouse',
    bedrooms: 3,
    bathrooms: 2,
    sqft: 1850,
    imageGradient: 'linear-gradient(135deg,#c5bde0,#a097c8)',
    featured: true,
  },
  {
    id: '4',
    name: 'Lakefront Cottage',
    location: 'Lake Tahoe, NV',
    price: 610000,
    listingType: 'sale',
    propertyType: 'house',
    bedrooms: 3,
    bathrooms: 2,
    sqft: 1650,
    imageGradient: 'linear-gradient(135deg,#c8dfc8,#9aba9a)',
    featured: false,
  },
  {
    id: '5',
    name: 'Urban Studio Loft',
    location: 'Brooklyn, NY',
    price: 2100,
    listingType: 'rent',
    propertyType: 'apartment',
    bedrooms: 1,
    bathrooms: 1,
    sqft: 680,
    imageGradient: 'linear-gradient(135deg,#dfd8c8,#bab09a)',
    featured: false,
  },
  {
    id: '6',
    name: 'Spanish Hacienda',
    location: 'Scottsdale, AZ',
    price: 895000,
    listingType: 'sale',
    propertyType: 'house',
    bedrooms: 5,
    bathrooms: 4,
    sqft: 3800,
    imageGradient: 'linear-gradient(135deg,#e0d0b8,#c8b090)',
    featured: false,
  },
];

export function formatPrice(price: number, listingType: ListingType): string {
  const formatted = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(price);
  return listingType === 'rent' ? `${formatted}/mo` : formatted;
}
