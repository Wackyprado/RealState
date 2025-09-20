<template>
  <section class="py-20 bg-gray-50">
    <div class="container mx-auto px-6">
      <div class="text-center mb-16">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Featured Properties</h2>
        <p class="text-gray-600 max-w-2xl mx-auto">
          Explore our handpicked selection of premium properties.
        </p>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <PropertyCard v-for="(p, i) in properties" :key="i" :property="p" />
      </div>
      <div class="text-center mt-12">
        <a
          href="#"
          class="inline-block border-2 border-red-600 text-red-600 px-8 py-3 rounded-full font-medium hover:bg-red-600 hover:text-white transition-all"
          >View All Properties</a
        >
      </div>
    </div>
  </section>
</template>

<script setup>
import PropertyCard from './PropertyCard.vue'

defineProps({
  properties: Array,
})
</script>
