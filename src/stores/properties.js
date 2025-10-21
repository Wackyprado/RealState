/**
 * Properties Store
 * Manages property search state and filtering
 */

import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { useProperties } from '@/composables/useProperties'
import { PRICE_RANGES } from '@/constants'

export const usePropertiesStore = defineStore('properties', () => {
  const { properties, filterProperties } = useProperties()

  // Search filters state
  const searchFilters = ref({
    location: '',
    type: '',
    priceRange: '',
  })

  // Loading and error states
  const isLoading = ref(false)
  const error = ref(null)

  /**
   * Filtered properties based on current search criteria
   */
  const filteredProperties = computed(() => {
    const priceRangeConfig = PRICE_RANGES.find((pr) => pr.value === searchFilters.value.priceRange)

    const filters = {
      location: searchFilters.value.location,
      type: searchFilters.value.type,
      priceMin: priceRangeConfig?.min,
      priceMax: priceRangeConfig?.max,
    }

    return filterProperties(filters)
  })

  /**
   * Get featured properties
   */
  const featuredProperties = computed(() => {
    return properties.value.filter((p) => p.featured)
  })

  /**
   * Update search filters
   */
  function updateFilters(filters) {
    searchFilters.value = { ...searchFilters.value, ...filters }
  }

  /**
   * Reset all filters
   */
  function resetFilters() {
    searchFilters.value = {
      location: '',
      type: '',
      priceRange: '',
    }
  }

  /**
   * Perform search (currently synchronous, ready for async API calls)
   */
  async function search() {
    isLoading.value = true
    error.value = null

    try {
      // Simulate API call delay (remove in production)
      await new Promise((resolve) => setTimeout(resolve, 300))

      // In a real app, this would fetch from an API
      // const response = await fetch('/api/properties', { ... })
      // properties.value = await response.json()

      return filteredProperties.value
    } catch (err) {
      error.value = err.message || 'Failed to search properties'
      return []
    } finally {
      isLoading.value = false
    }
  }

  return {
    // State
    properties,
    searchFilters,
    isLoading,
    error,

    // Getters
    filteredProperties,
    featuredProperties,

    // Actions
    updateFilters,
    resetFilters,
    search,
  }
})
