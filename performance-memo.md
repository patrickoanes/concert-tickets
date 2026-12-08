**Memo: SSR vs ISR in a Concert Ticket App (Next.js + MySQL)**

**Setup.** I built a concert ticketing app with Next.js (Pages Router) and MySQL. Concert listings and details use ISR, regenerating at most every 60 seconds, because they rarely change. The ticket page uses SSR, because remaining-ticket counts must be exact on every request. A purchase endpoint decrements inventory in one transaction, so tickets cannot be oversold. A shared connection pool replaces per-request connections, avoiding the "too many connections" errors I hit in an earlier project.
**Load test.** Using k6, I ran 20 virtual users for 15 seconds against each page, with no failed requests:

- ISR details page: 1,500 requests, average 1.12 ms, p(95) 2.06 ms.
- SSR ticket page: 1,480 requests, average 2.49 ms, p(95) 4.43 ms.

**Differences.** ISR was about 2.2 times faster on average and more consistent, since it serves prebuilt HTML without touching the database. SSR queries MySQL and renders on every request, so it costs more per hit and scales with database load. The gap is modest because a pooled single-row lookup is cheap.

**Conclusion.** Use ISR for read-heavy content and SSR only where freshness matters, such as inventory.
