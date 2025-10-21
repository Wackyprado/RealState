<template>
  <section class="py-20 bg-gray-50" aria-labelledby="featured-properties-heading">
    <div class="container mx-auto px-6">
      <header class="text-center mb-16">
        <h2 id="featured-properties-heading" class="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          Featured Properties
        </h2>
        <p class="text-gray-600 max-w-2xl mx-auto">
          Explore our handpicked selection of premium properties.
        </p>
      </header>

      <div v-if="properties && properties.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <PropertyCard
          v-for="p in properties"
          :key="p.id || p.title"
          :property="p"
          @view-details="handleViewDetails"
        />
      </div>

      <div v-else class="text-center py-12">
        <p class="text-gray-600 text-lg">No properties available at the moment.</p>
      </div>

      <div v-if="properties && properties.length > 0" class="text-center mt-12">
        <a
          href="#"
          class="inline-block border-2 border-red-600 text-red-600 px-8 py-3 rounded-full font-medium hover:bg-red-600 hover:text-white transition-all"
          aria-label="View all available properties"
          @click.prevent="handleViewAll"
        >
          View All Properties
        </a>
      </div>
    </div>
  </section>
</template>

<script setup>
/**
 * FeaturedProperties Component
 * Displays a grid of featured property listings
 */

import PropertyCard from './PropertyCard.vue'

const props = defineProps({
  properties: {
    type: Array,
    default: () => [],
    validator: (value) => {
      return Array.isArray(value)
    },
  },
})

const emit = defineEmits(['view-all', 'view-details'])

const handleViewAll = () => {
  emit('view-all')
}

const handleViewDetails = (property) => {
  emit('view-details', property)
}
</script>
