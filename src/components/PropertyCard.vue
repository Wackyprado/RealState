<template>
  <div class="property-card bg-white rounded-lg overflow-hidden relative">
    <div class="price-tag">{{ property.price }}</div>
    <img :src="property.img" :alt="property.title" class="w-full h-64 object-cover" />
    <div class="p-6">
      <div class="flex justify-between items-start mb-2">
        <h3 class="text-xl font-bold text-gray-800">{{ property.title }}</h3>
        <span class="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">{{
          property.status
        }}</span>
      </div>
      <p class="text-gray-600 mb-4">
        <i class="fas fa-map-marker-alt text-red-600 mr-2"></i>{{ property.location }}
      </p>
      <div class="flex justify-between text-gray-600 mb-4">
        <span><i class="fas fa-bed text-red-600 mr-1"></i>{{ property.beds }} Beds</span>
        <span><i class="fas fa-bath text-red-600 mr-1"></i>{{ property.baths }} Baths</span>
        <span><i class="fas fa-ruler-combined text-red-600 mr-1"></i>{{ property.size }} sqft</span>
      </div>
      <a
        href="#"
        class="btn-primary text-white px-6 py-2 rounded-full font-medium block text-center"
        >View Details</a
      >
    </div>
  </div>
</template>

<script setup>
defineProps({
  property: Object,
})
</script>
