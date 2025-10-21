<script setup>
/**
 * App Component
 * Root application component with global styles and routing
 */
import { onMounted } from 'vue'

// Set up global error handling
onMounted(() => {
  // Add any global initialization here
  console.info('LuxuryHomes application initialized')
})
</script>

<template>
  <div id="app-root" class="min-h-screen">
    <RouterView />
  </div>
</template>

<style>
:root {
  --primary: #2c3e50;
  --secondary: #e74c3c;
  --accent: #3498db;
  --light: #ecf0f1;
  --dark: #2c3e50;
}

body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  overflow-x: hidden;
}

.hero {
  background:
    linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)),
    url('https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80');
  background-size: cover;
  background-position: center;
  min-height: 90vh;
}

.property-card {
  transition: all 0.3s ease;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

.property-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.2);
}

.feature-icon {
  width: 60px;
  height: 60px;
  background-color: var(--accent);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto;
}

.testimonial-card {
  background-color: white;
  border-radius: 10px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
  position: relative;
}

.testimonial-card::before {
  content: '"';
  font-size: 80px;
  color: var(--accent);
  opacity: 0.2;
  position: absolute;
  top: 10px;
  left: 20px;
}

.nav-link {
  position: relative;
}

.nav-link::after {
  content: '';
  position: absolute;
  width: 0;
  height: 2px;
  bottom: -5px;
  left: 0;
  background-color: var(--secondary);
  transition: width 0.3s ease;
}

.nav-link:hover::after {
  width: 100%;
}

.btn-primary {
  background-color: var(--secondary);
  transition: all 0.3s ease;
}

.btn-primary:hover {
  background-color: #c0392b;
  transform: translateY(-3px);
}

.btn-secondary {
  border: 2px solid white;
  transition: all 0.3s ease;
}

.btn-secondary:hover {
  background-color: white;
  color: var(--dark);
  transform: translateY(-3px);
}

.price-tag {
  position: absolute;
  top: 20px;
  right: 20px;
  background-color: var(--secondary);
  color: white;
  padding: 5px 15px;
  border-radius: 20px;
  font-weight: bold;
}

.search-box {
  background-color: rgba(255, 255, 255, 0.9);
  border-radius: 10px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  transform: translateY(50%);
}

@media (max-width: 768px) {
  .search-box {
    transform: translateY(20%);
  }

  .hero {
    min-height: 70vh;
  }
}
</style>
