const analytics = (window.dataLayer = window.dataLayer || [])

export function trackEvent(name, parameters = {}) {
  analytics.push({ event: name, ...parameters })
  if (typeof window.gtag === 'function') window.gtag('event', name, parameters)
  if (typeof window.fbq === 'function') window.fbq('trackCustom', name, parameters)
}

export function trackConversion(name, parameters = {}) {
  trackEvent(name, { ...parameters, conversion: true })
}
