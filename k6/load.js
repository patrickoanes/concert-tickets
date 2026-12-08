import http from 'k6/http'
import { check, sleep } from 'k6'

// Usage: k6 run -e PATH_UNDER_TEST=/tickets/1 k6/load.js
const BASE = __ENV.BASE || 'http://localhost:3100'
const PATH = __ENV.PATH_UNDER_TEST || '/tickets/1'

export const options = { vus: 20, duration: '15s' }

export default function () {
  const res = http.get(BASE + PATH)
  check(res, { 'status is 200': (r) => r.status === 200 })
  sleep(0.2)
}
