<template>
  <section class="py-20 bg-gray-50" aria-labelledby="testimonials-heading">
    <div class="container mx-auto px-6">
      <header class="text-center mb-16">
        <h2 id="testimonials-heading" class="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          What Our Clients Say
        </h2>
      </header>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <TestimonialCard
          v-for="t in testimonials"
          :key="t.id || t.name"
          :testimonial="t"
        />
      </div>
    </div>
  </section>
</template>

<script setup>
/**
 * Testimonials Component
 * Displays customer testimonials grid
 */

import TestimonialCard from './TestimonialCard.vue'

defineProps({
  testimonials: {
    type: Array,
    default: () => [],
    validator: (value) => Array.isArray(value),
  },
})
</script>
