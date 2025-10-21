/**
 * Performance Utilities
 * Helper functions for performance optimization
 */

/**
 * Debounce function to limit function execution rate
 * @param {Function} fn - Function to debounce
 * @param {number} delay - Delay in milliseconds
 * @returns {Function} Debounced function
 */
export function debounce(fn, delay = 300) {
  let timeoutId
  return function (...args) {
    clearTimeout(timeoutId)
    timeoutId = setTimeout(() => fn.apply(this, args), delay)
  }
}

/**
 * Throttle function to limit function execution frequency
 * @param {Function} fn - Function to throttle
 * @param {number} limit - Minimum time between executions in ms
 * @returns {Function} Throttled function
 */
export function throttle(fn, limit = 300) {
  let inThrottle
  return function (...args) {
    if (!inThrottle) {
      fn.apply(this, args)
      inThrottle = true
      setTimeout(() => (inThrottle = false), limit)
    }
  }
}

/**
 * Lazy load image with IntersectionObserver
 * @param {HTMLImageElement} img - Image element
 * @param {string} src - Image source URL
 */
export function lazyLoadImage(img, src) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          img.src = src
          observer.unobserve(img)
        }
      })
    },
    {
      rootMargin: '50px',
    },
  )

  observer.observe(img)
}

/**
 * Measure and log performance metrics
 * @param {string} metricName - Name of the metric
 * @param {Function} fn - Function to measure
 */
export async function measurePerformance(metricName, fn) {
  const start = performance.now()
  const result = await fn()
  const end = performance.now()

  if (import.meta.env.DEV) {
    console.log(`⚡ ${metricName}: ${(end - start).toFixed(2)}ms`)
  }

  return result
}
