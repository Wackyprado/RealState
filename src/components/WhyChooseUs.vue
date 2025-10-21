<template>
  <section class="py-20 bg-white" aria-labelledby="why-choose-us-heading">
    <div class="container mx-auto px-6">
      <header class="text-center mb-16">
        <h2 id="why-choose-us-heading" class="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          Why Choose LuxuryHomes
        </h2>
        <p class="text-gray-600 max-w-2xl mx-auto">
          We're committed to providing exceptional service and finding the perfect property for your
          needs.
        </p>
      </header>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8" role="list">
        <article
          v-for="f in features"
          :key="f.id || f.title"
          class="text-center p-6"
          role="listitem"
        >
          <div class="feature-icon mb-4" :aria-label="f.title">
            <i :class="f.icon" aria-hidden="true"></i>
          </div>
          <h3 class="text-xl font-bold text-gray-800 mb-3">{{ f.title }}</h3>
          <p class="text-gray-600">{{ f.text }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
/**
 * WhyChooseUs Component
 * Displays company features and benefits
 */

defineProps({
  features: {
    type: Array,
    default: () => [],
    validator: (value) => {
      return Array.isArray(value) && value.every((f) => f.title && f.text && f.icon)
    },
  },
})
</script>

<style scoped>
.feature-icon {
  width: 60px;
  height: 60px;
  background-color: #3498db;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto;
}
</style>
