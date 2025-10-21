<template>
  <Navbar :mobileOpen="menuOpen" @toggle="menuOpen = !menuOpen" />
  <Hero />
  <div class="mb-[150px]">
    <SearchBox @search="handleSearch">
      <div>
        <label for="location-select" class="block text-gray-700 mb-2">Location</label>
        <select
          id="location-select"
          v-model="searchFilters.location"
          class="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
          aria-label="Select location"
        >
          <option v-for="loc in LOCATIONS" :key="loc.value" :value="loc.value">
            {{ loc.label }}
          </option>
        </select>
      </div>
      <div>
        <label for="type-select" class="block text-gray-700 mb-2">Property Type</label>
        <select
          id="type-select"
          v-model="searchFilters.type"
          class="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
          aria-label="Select property type"
        >
          <option v-for="type in PROPERTY_TYPES" :key="type.value" :value="type.value">
            {{ type.label }}
          </option>
        </select>
      </div>
      <div>
        <label for="price-select" class="block text-gray-700 mb-2">Price Range</label>
        <select
          id="price-select"
          v-model="searchFilters.priceRange"
          class="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
          aria-label="Select price range"
        >
          <option v-for="price in PRICE_RANGES" :key="price.value" :value="price.value">
            {{ price.label }}
          </option>
        </select>
      </div>
      <div class="flex items-end">
        <button
          type="submit"
          class="btn-primary text-white w-full p-3 rounded-lg font-medium"
          :disabled="isLoading"
          :aria-busy="isLoading"
        >
          {{ isLoading ? 'Searching...' : 'Search Now' }}
        </button>
      </div>
    </SearchBox>
  </div>

  <FeaturedProperties
    :properties="displayedProperties"
    @view-details="handleViewDetails"
    @view-all="handleViewAll"
  />
  <WhyChooseUs :features="features" />
  <Testimonials :testimonials="testimonials" />
  <CallToAction />
  <Footer />
</template>

<script setup>
/**
 * LuxuryHomes View
 * Main landing page for the luxury real estate application
 */

import { ref, computed } from 'vue'
import { usePropertiesStore } from '@/stores/properties'
import { useFeatures } from '@/composables/useFeatures'
import { useTestimonials } from '@/composables/useTestimonials'
import { LOCATIONS, PROPERTY_TYPES, PRICE_RANGES } from '@/constants'

import Navbar from '@/components/Navbar.vue'
import Hero from '@/components/Hero.vue'
import SearchBox from '@/components/SearchBox.vue'
import FeaturedProperties from '@/components/FeaturedProperties.vue'
import WhyChooseUs from '@/components/WhyChooseUs.vue'
import Testimonials from '@/components/Testimonials.vue'
import CallToAction from '@/components/CallToAction.vue'
import Footer from '@/components/Footer.vue'

// State
const menuOpen = ref(false)
const showFilteredResults = ref(false)

// Store
const propertiesStore = usePropertiesStore()
const { searchFilters, isLoading, filteredProperties, featuredProperties } = propertiesStore

// Composables
const { features } = useFeatures()
const { testimonials } = useTestimonials()

// Computed
const displayedProperties = computed(() => {
  return showFilteredResults.value ? filteredProperties : featuredProperties
})

// Methods
const handleSearch = async () => {
  propertiesStore.updateFilters(searchFilters.value)
  await propertiesStore.search()
  showFilteredResults.value = true

  // Scroll to results
  const propertiesSection = document.querySelector('[aria-labelledby="featured-properties-heading"]')
  if (propertiesSection) {
    propertiesSection.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

const handleViewDetails = (property) => {
  console.log('View property details:', property)
  // TODO: Navigate to property detail page
  // router.push(`/property/${property.id}`)
}

const handleViewAll = () => {
  propertiesStore.resetFilters()
  showFilteredResults.value = false
  console.log('View all properties')
  // TODO: Navigate to properties listing page
  // router.push('/properties')
}
</script>
