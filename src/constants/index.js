/**
 * Application Constants
 * Centralized configuration for magic strings and values
 */

export const LOCATIONS = [
  { value: '', label: 'Any Location' },
  { value: 'new-york', label: 'New York' },
  { value: 'los-angeles', label: 'Los Angeles' },
  { value: 'miami', label: 'Miami' },
  { value: 'chicago', label: 'Chicago' },
]

export const PROPERTY_TYPES = [
  { value: '', label: 'Any Type' },
  { value: 'apartment', label: 'Apartment' },
  { value: 'villa', label: 'Villa' },
  { value: 'townhouse', label: 'Townhouse' },
  { value: 'penthouse', label: 'Penthouse' },
]

export const PRICE_RANGES = [
  { value: '', label: 'Any Price', min: 0, max: Infinity },
  { value: '100k-300k', label: '$100,000 - $300,000', min: 100000, max: 300000 },
  { value: '300k-500k', label: '$300,000 - $500,000', min: 300000, max: 500000 },
  { value: '500k-1m', label: '$500,000 - $1,000,000', min: 500000, max: 1000000 },
  { value: '1m+', label: '$1,000,000+', min: 1000000, max: Infinity },
]

export const PROPERTY_STATUS = {
  FOR_SALE: 'For Sale',
  FOR_RENT: 'For Rent',
  SOLD: 'Sold',
  PENDING: 'Pending',
}

export const APP_CONFIG = {
  name: 'LuxuryHomes',
  description: 'Your trusted partner in finding the perfect luxury property',
  yearsInBusiness: 15,
}
