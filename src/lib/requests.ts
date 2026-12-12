export type RequestLog = {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE'
  path: string
  status: number
  detail: string
}

// Sample traffic for the ticker. Plain data, so adding a row is one line.
export const requests: RequestLog[] = [
  { method: 'GET', path: '/api/products', status: 200, detail: '18ms' },
  { method: 'POST', path: '/api/auth/login', status: 401, detail: '42ms' },
  { method: 'POST', path: '/api/orders', status: 429, detail: 'slow down, champ' },
  { method: 'GET', path: '/api/products/:id', status: 304, detail: '4ms' },
  { method: 'POST', path: '/api/auth/refresh', status: 200, detail: '31ms' },
  { method: 'GET', path: '/api/users/42', status: 200, detail: '12ms' },
  { method: 'DELETE', path: '/api/orders/7', status: 204, detail: '21ms' },
  { method: 'PUT', path: '/api/cart', status: 500, detail: 'upstream timeout' },
]

// Colour by meaning: success is teal, a refused request is amber, throttled or broken is coral.
export function statusClass(status: number) {
  if (status === 429 || status >= 500) return 'text-coral'
  if (status >= 400) return 'text-amber'
  return 'text-teal'
}
