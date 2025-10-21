<template>
  <div class="container mx-auto px-6 -mb-16">
    <div class="search-box p-6 md:p-8">
      <h3 class="text-xl font-bold mb-6 text-gray-800" id="search-form-title">Search Properties</h3>
      <form
        class="grid grid-cols-1 md:grid-cols-4 gap-4"
        @submit.prevent="handleSubmit"
        aria-labelledby="search-form-title"
      >
        <slot />
      </form>
    </div>
  </div>
</template>

<script setup>
/**
 * SearchBox Component
 * Container for property search form
 */

const emit = defineEmits(['search'])

const handleSubmit = () => {
  emit('search')
}
</script>
