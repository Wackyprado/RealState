/**
 * Testimonials Composable
 * Manages testimonial data
 */

import { ref } from 'vue'

export function useTestimonials() {
  const testimonials = ref([
    {
      id: 1,
      img: 'https://randomuser.me/api/portraits/women/32.jpg',
      name: 'Sarah Johnson',
      role: 'Home Buyer',
      text: 'The team at LuxuryHomes made the entire home buying process seamless. They understood exactly what I was looking for and found me the perfect property within my budget.',
      rating: 5,
    },
    {
      id: 2,
      img: 'https://randomuser.me/api/portraits/men/75.jpg',
      name: 'Michael Chen',
      role: 'Investor',
      text: 'As an international investor, I needed reliable partners. LuxuryHomes provided exceptional market knowledge and helped me build a profitable property portfolio.',
      rating: 5,
    },
    {
      id: 3,
      img: 'https://randomuser.me/api/portraits/women/68.jpg',
      name: 'Emily Rodriguez',
      role: 'Home Seller',
      text: "I sold my property for 15% above market value thanks to LuxuryHomes' marketing strategy and negotiation skills. Highly recommend their professional services.",
      rating: 4.5,
    },
  ])

  return {
    testimonials,
  }
}
