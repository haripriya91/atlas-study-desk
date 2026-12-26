# Atlas local lab — Weeks 5 and 6

From the repository root run:

```bash
python3 labs/weeks-5-6/lab.py all
```

Or replace `all` with `storage`, `analytics`, `cache`, `checkout`, `rate`, `performance`, `retries` or `sync` as indicated in each lesson.

These are isolated **teaching models**, using Python 3 and the standard library only. They create synthetic values, use memory-only SQLite databases for a sequential demonstration of operation deduplication and conditional writes, and make no network calls. They do not execute distributed concurrent workloads, deploy Redis/S3, charge payments, or implement production authorization, cloud services or real browser offline sync. Extend and test them only in a dedicated local environment.

- Storage: content digest changes with bytes.
- Analytics: duplicate event delivery and refund; a malformed row is rejected; output is recomputed.
- Cache: stale read, expiry and explicit invalidation.
- Checkout: one reservation, matching retry returns one order, mismatched key payload rejected.
- Rate: fixed-window boundary burst vs token bucket.
- Performance: nearest-rank percentiles and a synthetic sequential trace.
- Retries: multiplicative worst-case attempt count.
- Sync: lost acknowledgement, duplicate operation, stale version and mismatched payload.

Every model includes assertions for expected results. The lessons cover the authorization, durability, distributed atomicity, measurement and recovery considerations that these small examples intentionally omit.
