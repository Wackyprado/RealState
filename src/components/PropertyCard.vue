<template>
  <article
    class="property-card bg-white rounded-lg overflow-hidden relative"
    role="article"
    :aria-label="`Property: ${property.title}`"
  >
    <div class="price-tag" aria-label="Price">
      {{ property.priceFormatted || property.price }}
    </div>
    <img
      :src="property.img"
      :alt="`${property.title} - ${property.location}`"
      class="w-full h-64 object-cover"
      loading="lazy"
      @error="handleImageError"
    />
    <div class="p-6">
      <div class="flex justify-between items-start mb-2">
        <h3 class="text-xl font-bold text-gray-800">{{ property.title }}</h3>
        <span
          class="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded"
          :aria-label="`Status: ${property.status}`"
        >
          {{ property.status }}
        </span>
      </div>
      <p class="text-gray-600 mb-4">
        <i class="fas fa-map-marker-alt text-red-600 mr-2" aria-hidden="true"></i>
        <span class="sr-only">Location:</span>
        {{ property.location }}
      </p>
      <div class="flex justify-between text-gray-600 mb-4" role="list" aria-label="Property details">
        <span role="listitem">
          <i class="fas fa-bed text-red-600 mr-1" aria-hidden="true"></i>
          <span class="sr-only">Bedrooms:</span>
          {{ property.beds }} Beds
        </span>
        <span role="listitem">
          <i class="fas fa-bath text-red-600 mr-1" aria-hidden="true"></i>
          <span class="sr-only">Bathrooms:</span>
          {{ property.baths }} Baths
        </span>
        <span role="listitem">
          <i class="fas fa-ruler-combined text-red-600 mr-1" aria-hidden="true"></i>
          <span class="sr-only">Size:</span>
          {{ property.size }} sqft
        </span>
      </div>
      <a
        href="#"
        class="btn-primary text-white px-6 py-2 rounded-full font-medium block text-center"
        :aria-label="`View details for ${property.title}`"
        @click.prevent="$emit('view-details', property)"
      >
        View Details
      </a>
    </div>
  </article>
</template>

<script setup>
/**
 * PropertyCard Component
 * Displays a single property with image, details, and CTA
 */

import { ref } from 'vue'

const props = defineProps({
  property: {
    type: Object,
    required: true,
    validator: (value) => {
      const requiredFields = ['title', 'price', 'location', 'beds', 'baths', 'size', 'status']
      return requiredFields.every((field) => field in value)
    },
  },
})

defineEmits(['view-details'])

// Fallback image for error handling
const handleImageError = (event) => {
  event.target.src = 'https://via.placeholder.com/400x300?text=Property+Image'
}
</script>
