<template>
  <section class="py-20 bg-white">
    <div class="container mx-auto px-6">
      <div class="text-center mb-16">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Why Choose LuxuryHomes</h2>
        <p class="text-gray-600 max-w-2xl mx-auto">
          We're committed to providing exceptional service and finding the perfect property for your
          needs.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div v-for="(f, i) in features" :key="i" class="text-center p-6">
          <div class="feature-icon mb-4">
            <i :class="f.icon"></i>
          </div>
          <h3 class="text-xl font-bold text-gray-800 mb-3">{{ f.title }}</h3>
          <p class="text-gray-600">{{ f.text }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps({
  features: Array,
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
