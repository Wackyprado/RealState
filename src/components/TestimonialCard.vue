<template>
  <article class="testimonial-card p-8" role="article" :aria-label="`Testimonial from ${testimonial.name}`">
    <div class="flex items-center mb-4">
      <img
        :src="testimonial.img"
        :alt="`${testimonial.name}, ${testimonial.role}`"
        class="w-12 h-12 rounded-full mr-4"
        loading="lazy"
      />
      <div>
        <h4 class="font-bold text-gray-800">{{ testimonial.name }}</h4>
        <p class="text-gray-600 text-sm">{{ testimonial.role }}</p>
      </div>
    </div>
    <blockquote class="text-gray-700 mb-4">
      <p>"{{ testimonial.text }}"</p>
    </blockquote>
    <div class="flex text-yellow-400" :aria-label="`Rating: ${ratingText}`" role="img">
      <i v-for="n in fullStars" :key="`star-${n}`" class="fas fa-star" aria-hidden="true"></i>
      <i v-if="hasHalfStar" class="fas fa-star-half-alt" aria-hidden="true"></i>
      <i
        v-for="n in emptyStars"
        :key="`empty-star-${n}`"
        class="far fa-star"
        aria-hidden="true"
      ></i>
    </div>
  </article>
</template>

<script setup>
/**
 * TestimonialCard Component
 * Displays customer testimonial with rating
 */

import { computed } from 'vue'

const props = defineProps({
  testimonial: {
    type: Object,
    required: true,
    validator: (value) => {
      return value.name && value.role && value.text && typeof value.rating === 'number'
    },
  },
})

// Compute star ratings from rating number
const fullStars = computed(() => Math.floor(props.testimonial.rating))
const hasHalfStar = computed(() => props.testimonial.rating % 1 !== 0)
const emptyStars = computed(() => 5 - Math.ceil(props.testimonial.rating))

const ratingText = computed(() => `${props.testimonial.rating} out of 5 stars`)
</script>
