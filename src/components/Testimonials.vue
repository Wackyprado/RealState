<template>
  <section class="py-20 bg-gray-50">
    <div class="container mx-auto px-6">
      <div class="text-center mb-16">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-800 mb-4">What Our Clients Say</h2>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <TestimonialCard v-for="(t, i) in testimonials" :key="i" :testimonial="t" />
      </div>
    </div>
  </section>
</template>

<script setup>
import TestimonialCard from './TestimonialCard.vue'

defineProps({
  testimonials: Array,
})
</script>
