"""Atlas Weeks 5–6: deterministic synthetic examples, Python 3 standard library.
No network, cloud credentials, real payments, customer data or persistent database.
These are teaching models, not production components or performance measurements.
"""
import argparse
import hashlib
import math
import sqlite3


def storage():
    data = b"synthetic receipt: 25 EUR"
    print("Original SHA-256:", hashlib.sha256(data).hexdigest())
    print("Changed SHA-256: ", hashlib.sha256(data + b"!").hexdigest())
    assert hashlib.sha256(data).digest() != hashlib.sha256(data + b"!").digest()


def analytics():
    # Amounts are integer cents, with explicit event IDs and event date.
    rows = [
        ("event-1", "2026-01-02", "sale", 2500),
        ("event-2", "2026-01-02", "sale", 1500),
        ("event-2", "2026-01-02", "sale", 1500),
        ("event-3", "2026-01-02", "refund", 500),
        ("event-4", "2026-01-02", "sale", -40),
    ]
    seen = {}
    rejected, duplicates = 0, 0
    totals = {}
    for event_id, date, kind, cents in rows:
        if not event_id or kind not in ("sale", "refund") or cents <= 0:
            rejected += 1
            continue
        payload = (date, kind, cents)
        if event_id in seen:
            if seen[event_id] != payload:
                raise ValueError(f"Conflicting duplicate {event_id}")
            duplicates += 1
            continue
        seen[event_id] = payload
        totals[date] = totals.get(date, 0) + (cents if kind == "sale" else -cents)
    print("Curated partition:", totals, "(net cents)")
    print("Duplicates ignored:", duplicates, "Rejected:", rejected)
    assert totals == {"2026-01-02": 3500} and duplicates == 1 and rejected == 1
    # Result is recomputed rather than appended; production sink must atomically
    # replace the partition or upsert by a stable key.


class Cache:
    def __init__(self):
        self.source = "Version 1"
        self.entry = None
        self.reads = 0

    def get(self, now):
        if self.entry is not None:
            value, expiry = self.entry
            if now < expiry:
                return "HIT", value
        self.reads += 1
        self.entry = (self.source, now + 5)
        return "MISS", self.source

    def invalidate(self):
        self.entry = None


def cache():
    store = Cache()
    for t in (0, 1):
        print(f"t={t}:", store.get(t))
    store.source = "Version 2"
    assert store.get(2) == ("HIT", "Version 1")
    print("t=2 after source update:", store.get(2))
    print("t=5 after expiry:", store.get(5))
    store.source = "Version 3"
    store.invalidate()
    result = store.get(6)
    print("t=6 after invalidation:", result, "Source reads:", store.reads)
    assert result == ("MISS", "Version 3") and store.reads == 3


def checkout():
    # Sequential SQLite teaching model. One transaction performs dedup and stock
    # reservation; actual concurrent DB behavior depends on database/locking.
    conn = sqlite3.connect(":memory:")
    conn.executescript("""
        CREATE TABLE inventory(id INTEGER PRIMARY KEY, stock INTEGER CHECK(stock >= 0));
        INSERT INTO inventory VALUES (1,1);
        CREATE TABLE orders(id INTEGER PRIMARY KEY, operation TEXT UNIQUE, item INTEGER);
        CREATE TABLE checkout_results(operation TEXT PRIMARY KEY, item INTEGER, result TEXT);
    """)

    def reserve(operation, item=1):
        with conn:
            prior = conn.execute(
                "SELECT item,result FROM checkout_results WHERE operation=?", (operation,)
            ).fetchone()
            if prior:
                if prior[0] != item:
                    return "operation ID conflict"
                return prior[1]
            updated = conn.execute(
                "UPDATE inventory SET stock=stock-1 WHERE id=? AND stock>0", (item,)
            )
            if updated.rowcount:
                order = conn.execute(
                    "INSERT INTO orders(operation,item) VALUES (?,?)", (operation, item)
                ).lastrowid
                result = f"order-{order}"
            else:
                result = "sold out"
            conn.execute("INSERT INTO checkout_results VALUES (?,?,?)", (operation, item, result))
            return result
    first = reserve("checkout-1")
    repeat, other = reserve("checkout-1"), reserve("checkout-2")
    print("Original checkout:", first, "Same key retry:", repeat, "Other buyer:", other)
    print("Same ID different item:", reserve("checkout-1", 2))
    assert first == repeat == "order-1" and other == "sold out"
    assert reserve("checkout-1", 2) == "operation ID conflict"
    assert conn.execute("SELECT stock FROM inventory").fetchone()[0] == 0
    assert conn.execute("SELECT count(*) FROM orders").fetchone()[0] == 1
    conn.close()


class FixedWindow:
    def __init__(self, limit, seconds):
        self.limit, self.seconds = limit, seconds
        self.window, self.count = None, 0

    def allow(self, t):
        window = t // self.seconds
        if window != self.window:
            self.window, self.count = window, 0
        if self.count >= self.limit:
            return False
        self.count += 1
        return True


class TokenBucket:
    def __init__(self, capacity, rate):
        self.capacity, self.rate = capacity, rate
        self.tokens, self.last = capacity, 0

    def allow(self, t):
        if t < self.last:
            raise ValueError("time must be nondecreasing")
        self.tokens = min(self.capacity, self.tokens + (t - self.last) * self.rate)
        self.last = t
        if self.tokens < 1:
            return False
        self.tokens -= 1
        return True


def rate():
    fixed = FixedWindow(5, 10)
    passes = sum(fixed.allow(t) for t in [9] * 5 + [10] * 5)
    print("Fixed window, 5 at t=9 + 5 at t=10: accepted", passes, "of 10")
    bucket = TokenBucket(5, 1)
    first = sum(bucket.allow(0) for _ in range(10))
    second = sum(bucket.allow(3) for _ in range(5))
    print("Token bucket t=0:", first, "/10 accepted; t=3:", second, "/5 accepted")
    assert (passes, first, second) == (10, 5, 3)


def performance():
    values = sorted([100] * 94 + [500] * 5 + [2000])
    def nearest_rank(p):
        return values[math.ceil(p * len(values)) - 1]
    result = [nearest_rank(p) for p in (0.50, 0.95, 0.99)]
    print("Nearest rank p50/p95/p99 (ms):", result, "Max:", max(values))
    stages = {"network": 80, "API": 20, "DB wait": 700, "serialize": 20, "render": 180}
    print("Sequential total:", sum(stages.values()), "ms; dominant:", max(stages, key=stages.get))
    assert result == [100, 500, 500] and sum(stages.values()) == 1000


def retries():
    attempts = 3 ** 3
    print("Worst-case leaf attempts for 3 attempts at each of 3 layers:", attempts)
    assert attempts == 27


def sync():
    # Server-only deterministic model. In production, operation identity must be
    # scoped to authenticated caller/tenant, and permission checked on replay.
    db = sqlite3.connect(":memory:")
    db.executescript("""
        CREATE TABLE jobs(id INTEGER PRIMARY KEY, status TEXT, version INTEGER);
        INSERT INTO jobs VALUES (1,'open',7);
        CREATE TABLE operations(op TEXT PRIMARY KEY, job INTEGER, base INTEGER,
            intended TEXT, result TEXT);
    """)

    def apply(op, job, base, intended):
        with db:
            prior = db.execute(
                "SELECT job,base,intended,result FROM operations WHERE op=?", (op,)
            ).fetchone()
            if prior:
                return prior[3] if prior[:3] == (job, base, intended) else "operation ID conflict"
            changed = db.execute(
                "UPDATE jobs SET status=?, version=version+1 WHERE id=? AND version=?",
                (intended, job, base),
            )
            result = f"applied v{base + 1}" if changed.rowcount else "version conflict"
            db.execute("INSERT INTO operations VALUES (?,?,?,?,?)", (op, job, base, intended, result))
            return result

    first = apply("edit-1", 1, 7, "closed")
    print("Server committed; pretend the reply was lost:", first)
    retry = apply("edit-1", 1, 7, "closed")
    print("Retry same operation:", retry)
    conflict = apply("edit-2", 1, 7, "reassigned")
    print("Different operation with stale base:", conflict)
    mismatch = apply("edit-1", 1, 7, "open")
    print("Same ID different payload:", mismatch)
    assert first == retry == "applied v8"
    assert conflict == "version conflict" and mismatch == "operation ID conflict"
    assert db.execute("SELECT status,version FROM jobs").fetchone() == ("closed", 8)
    db.close()


LABS = {f.__name__: f for f in (storage, analytics, cache, checkout, rate, performance, retries, sync)}
if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("lab", choices=[*LABS, "all"])
    args = parser.parse_args()
    for name in LABS if args.lab == "all" else [args.lab]:
        print(f"\n--- {name} ---")
        LABS[name]()
