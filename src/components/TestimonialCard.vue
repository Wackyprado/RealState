<template>
  <div class="testimonial-card p-8">
    <div class="flex items-center mb-4">
      <img :src="testimonial.img" :alt="testimonial.name" class="w-12 h-12 rounded-full mr-4" />
      <div>
        <h4 class="font-bold text-gray-800">{{ testimonial.name }}</h4>
        <p class="text-gray-600 text-sm">{{ testimonial.role }}</p>
      </div>
    </div>
    <p class="text-gray-700 mb-4">"{{ testimonial.text }}"</p>
    <div class="flex text-yellow-400">
      <i v-for="n in testimonial.stars" :key="n" class="fas fa-star"></i>
      <i v-if="testimonial.half" class="fas fa-star-half-alt"></i>
    </div>
  </div>
</template>

<script setup>
defineProps({
  testimonial: Object,
})
</script>
