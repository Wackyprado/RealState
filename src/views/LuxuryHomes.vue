<template>
  <Navbar :mobileOpen="menuOpen" @toggle="menuOpen = !menuOpen" />
  <Hero />
  <SearchBox>
    <div>
      <label class="block text-gray-700 mb-2">Location</label>
      <select
        class="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
      >
        <option>Any Location</option>
        <option>New York</option>
        <option>Los Angeles</option>
        <option>Miami</option>
        <option>Chicago</option>
      </select>
    </div>
    <div>
      <label class="block text-gray-700 mb-2">Property Type</label>
      <select
        class="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
      >
        <option>Any Type</option>
        <option>Apartment</option>
        <option>Villa</option>
        <option>Townhouse</option>
        <option>Penthouse</option>
      </select>
    </div>
    <div>
      <label class="block text-gray-700 mb-2">Price Range</label>
      <select
        class="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
      >
        <option>Any Price</option>
        <option>$100,000 - $300,000</option>
        <option>$300,000 - $500,000</option>
        <option>$500,000 - $1,000,000</option>
        <option>$1,000,000+</option>
      </select>
    </div>
    <div class="flex items-end">
      <button type="submit" class="btn-primary text-white w-full p-3 rounded-lg font-medium">
        Search Now
      </button>
    </div>
  </SearchBox>
  <FeaturedProperties :properties="properties" />
  <WhyChooseUs :features="features" />
  <Testimonials :testimonials="testimonials" />
  <CallToAction />
  <Footer />
</template>

<script setup>
import { ref } from 'vue'
import Navbar from '@/components/Navbar.vue'
import Hero from '@/components/Hero.vue'
import SearchBox from '@/components/SearchBox.vue'
import FeaturedProperties from '@/components/FeaturedProperties.vue'
import WhyChooseUs from '@/components/WhyChooseUs.vue'
import Testimonials from '@/components/Testimonials.vue'
import CallToAction from '@/components/CallToAction.vue'
import Footer from '@/components/Footer.vue'

const menuOpen = ref(false)

const properties = [
  {
    price: '$1,250,000',
    title: 'Modern Luxury Villa',
    status: 'For Sale',
    location: ' Beverly Hills, Los Angeles',
    beds: '5',
    baths: '4',
    size: '3,200',
    img: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
  },
  {
    price: '$850,000',
    title: 'Contemporary Apartment',
    status: 'For Rent',
    location: 'Manhattan, New York',
    beds: '3',
    baths: '2',
    size: '1,800',
    img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80" alt="Contemporary Apartment" class="w-full h-64 object-cover',
  },
  {
    price: '$2,300,000',
    title: 'Waterfront Mansion',
    status: 'For Sale',
    location: 'Miami Beach, Florida',
    beds: '6',
    baths: '5',
    size: '5,400',
    img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
  },
  /* same array as before */
]

const features = [
  {
    icon: 'fas fa-home text-white text-2xl',
    title: 'Extensive Property Portfolio',
    text: 'Access to thousands of premium properties worldwide, carefully selected to meet diverse needs and preferences.',
  },
  {
    icon: 'fas fa-user-tie text-white text-2xl',
    title: 'Expert Agents',
    text: 'Our experienced agents provide personalized service, market insights, and negotiation expertise to get you the best deal.',
  },
  {
    icon: 'fas fa-shield-alt text-white text-2xl',
    title: 'Trusted Service',
    text: "With over 15 years in the industry, we've built a reputation for integrity, transparency, and client satisfaction.",
  },
]

// <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
//     <div class="testimonial-card p-8">
//         <div class="flex items-center mb-4">
//             <img src="https://randomuser.me/api/portraits/women/32.jpg" alt="Sarah Johnson" class="w-12 h-12 rounded-full mr-4">
//             <div>
//                 <h4 class="font-bold text-gray-800">Sarah Johnson</h4>
//                 <p class="text-gray-600 text-sm">Home Buyer</p>
//             </div>
//         </div>
//         <p class="text-gray-700 mb-4">"The team at LuxuryHomes made the entire home buying process seamless. They understood exactly what I was looking for and found me the perfect property within my budget."</p>
//         <div class="flex text-yellow-400">
//             <i class="fas fa-star"></i>
//             <i class="fas fa-star"></i>
//             <i class="fas fa-star"></i>
//             <i class="fas fa-star"></i>
//             <i class="fas fa-star"></i>
//         </div>
//     </div>

//     <div class="testimonial-card p-8">
//         <div class="flex items-center mb-4">
//             <img src="https://randomuser.me/api/portraits/men/75.jpg" alt="Michael Chen" class="w-12 h-12 rounded-full mr-4">
//             <div>
//                 <h4 class="font-bold text-gray-800">Michael Chen</h4>
//                 <p class="text-gray-600 text-sm">Investor</p>
//             </div>
//         </div>
//         <p class="text-gray-700 mb-4">"As an international investor, I needed reliable partners. LuxuryHomes provided exceptional market knowledge and helped me build a profitable property portfolio."</p>
//         <div class="flex text-yellow-400">
//             <i class="fas fa-star"></i>
//             <i class="fas fa-star"></i>
//             <i class="fas fa-star"></i>
//             <i class="fas fa-star"></i>
//             <i class="fas fa-star"></i>
//         </div>
//     </div>

//     <div class="testimonial-card p-8">
//         <div class="flex items-center mb-4">
//             <img src="https://randomuser.me/api/portraits/women/68.jpg" alt="Emily Rodriguez" class="w-12 h-12 rounded-full mr-4">
//             <div>
//                 <h4 class="font-bold text-gray-800">Emily Rodriguez</h4>
//                 <p class="text-gray-600 text-sm">Home Seller</p>
//             </div>
//         </div>
//         <p class="text-gray-700 mb-4">"I sold my property for 15% above market value thanks to LuxuryHomes' marketing strategy and negotiation skills. Highly recommend their professional services."</p>
//         <div class="flex text-yellow-400">
//             <i class="fas fa-star"></i>
//             <i class="fas fa-star"></i>
//             <i class="fas fa-star"></i>
//             <i class="fas fa-star"></i>
//             <i class="fas fa-star-half-alt"></i>
//         </div>
//     </div>
// </div>

const testimonials = [
  {
    img: 'https://randomuser.me/api/portraits/women/32.jpg',
    name: 'Sarah Johnson',
    role: 'Home Buyer',
    text: 'The team at LuxuryHomes made the entire home buying process seamless. They understood exactly what I was looking for and found me the perfect property within my budget.',
    stars: [1, 2, 3, 4, 5],
    half: '',
  },
  {
    img: 'https://randomuser.me/api/portraits/men/75.jpg',
    name: 'Michael Chen',
    role: 'Investor',
    text: 'As an international investor, I needed reliable partners. LuxuryHomes provided exceptional market knowledge and helped me build a profitable property portfolio.',
    stars: [1, 2, 3, 4, 5],
    half: '',
  },
  {
    img: 'https://randomuser.me/api/portraits/women/68.jpg',
    name: 'Emily Rodriguez',
    role: 'Home Seller',
    text: "I sold my property for 15% above market value thanks to LuxuryHomes' marketing strategy and negotiation skills. Highly recommend their professional services.",
    stars: [1, 2, 3, 4],
    half: true,
  },
  /* same array as before */
]
</script>
