<template>
  <div class="container mx-auto px-6 -mb-16">
    <div class="search-box p-6 md:p-8">
      <h3 class="text-xl font-bold mb-6 text-gray-800">Search Properties</h3>
      <form class="grid grid-cols-1 md:grid-cols-4 gap-4">
        <slot />
      </form>
    </div>
  </div>
</template>
