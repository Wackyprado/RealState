/**
 * Features Composable
 * Manages feature/benefits data
 */

import { ref } from 'vue'

export function useFeatures() {
  const features = ref([
    {
      id: 1,
      icon: 'fas fa-home text-white text-2xl',
      title: 'Extensive Property Portfolio',
      text: 'Access to thousands of premium properties worldwide, carefully selected to meet diverse needs and preferences.',
    },
    {
      id: 2,
      icon: 'fas fa-user-tie text-white text-2xl',
      title: 'Expert Agents',
      text: 'Our experienced agents provide personalized service, market insights, and negotiation expertise to get you the best deal.',
    },
    {
      id: 3,
      icon: 'fas fa-shield-alt text-white text-2xl',
      title: 'Trusted Service',
      text: "With over 15 years in the industry, we've built a reputation for integrity, transparency, and client satisfaction.",
    },
  ])

  return {
    features,
  }
}
