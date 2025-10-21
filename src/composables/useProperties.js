/**
 * Properties Composable
 * Handles property data and business logic
 */

import { ref, computed } from 'vue'

export function useProperties() {
  const properties = ref([
    {
      id: 1,
      price: 1250000,
      priceFormatted: '$1,250,000',
      title: 'Modern Luxury Villa',
      status: 'For Sale',
      location: 'Beverly Hills, Los Angeles',
      city: 'los-angeles',
      type: 'villa',
      beds: 5,
      baths: 4,
      size: 3200,
      img: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
      featured: true,
    },
    {
      id: 2,
      price: 850000,
      priceFormatted: '$850,000',
      title: 'Contemporary Apartment',
      status: 'For Rent',
      location: 'Manhattan, New York',
      city: 'new-york',
      type: 'apartment',
      beds: 3,
      baths: 2,
      size: 1800,
      img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
      featured: true,
    },
    {
      id: 3,
      price: 2300000,
      priceFormatted: '$2,300,000',
      title: 'Waterfront Mansion',
      status: 'For Sale',
      location: 'Miami Beach, Florida',
      city: 'miami',
      type: 'villa',
      beds: 6,
      baths: 5,
      size: 5400,
      img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
      featured: true,
    },
  ])

  const featuredProperties = computed(() => {
    return properties.value.filter((p) => p.featured)
  })

  /**
   * Filter properties based on search criteria
   */
  const filterProperties = (filters) => {
    return properties.value.filter((property) => {
      // Filter by location
      if (filters.location && property.city !== filters.location) {
        return false
      }

      // Filter by type
      if (filters.type && property.type !== filters.type) {
        return false
      }

      // Filter by price range
      if (filters.priceMin !== undefined && property.price < filters.priceMin) {
        return false
      }
      if (filters.priceMax !== undefined && property.price > filters.priceMax) {
        return false
      }

      return true
    })
  }

  /**
   * Format price to currency string
   */
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price)
  }

  return {
    properties,
    featuredProperties,
    filterProperties,
    formatPrice,
  }
}
