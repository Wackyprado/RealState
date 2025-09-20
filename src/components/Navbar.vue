<template>
  <nav class="bg-white shadow-md fixed w-full z-50">
    <div class="container mx-auto px-6 py-3">
      <div class="flex justify-between items-center">
        <div class="flex items-center">
          <a href="#" class="text-2xl font-bold text-gray-800">
            <span class="text-red-600">Luxury</span>Homes
          </a>
        </div>

        <div class="md:hidden">
          <button @click="$emit('toggle')" class="text-gray-800 focus:outline-none">
            <i class="fas fa-bars text-2xl"></i>
          </button>
        </div>

        <div class="hidden md:flex space-x-8">
          <a href="#" class="nav-link text-gray-800 hover:text-red-600">Home</a>
          <a href="#" class="nav-link text-gray-800 hover:text-red-600">Properties</a>
          <a href="#" class="nav-link text-gray-800 hover:text-red-600">Agents</a>
          <a href="#" class="nav-link text-gray-800 hover:text-red-600">About</a>
          <a href="#" class="nav-link text-gray-800 hover:text-red-600">Contact</a>
        </div>

        <div class="hidden md:block">
          <a href="#" class="btn-primary text-white px-6 py-2 rounded-full font-medium">Sign In</a>
        </div>
      </div>

      <div v-if="mobileOpen" class="md:hidden mt-4 pb-4">
        <a href="#" class="block py-2 text-gray-800 hover:text-red-600">Home</a>
        <a href="#" class="block py-2 text-gray-800 hover:text-red-600">Properties</a>
        <a href="#" class="block py-2 text-gray-800 hover:text-red-600">Agents</a>
        <a href="#" class="block py-2 text-gray-800 hover:text-red-600">About</a>
        <a href="#" class="block py-2 text-gray-800 hover:text-red-600">Contact</a>
        <a href="#" class="block py-2 text-red-600 font-medium">Sign In</a>
      </div>
    </div>
  </nav>
</template>

<script setup>
defineProps({
  mobileOpen: Boolean,
})
defineEmits(['toggle'])
</script>
