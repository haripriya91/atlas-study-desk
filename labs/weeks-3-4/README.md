# Atlas local lab — Weeks 3 and 4

This is a separate, disposable teaching application, **not** the Atlas production backend. It uses synthetic data and demo credentials only. No API key, account or paid cloud infrastructure is required. Install Docker with Compose; Minikube and kubectl are optional for Week 3 Days 3–5. Use commands in the corresponding Atlas lessons from this directory. The image is intentionally simple, does not provide production API security, and uses base tags rather than immutable digests; a real release would pin/test exact artifacts, manage secrets and scan dependencies.

- Docker builds a small Python API with a stateless health endpoint and a DB-aware readiness endpoint.
- Compose runs it with PostgreSQL 16, an isolated project network, and a named volume. PostgreSQL is not published to the host. API port 18080 is bound to loopback only. First initialization inserts 100,000 synthetic orders; wait for initialization/health before studying. If another application uses port 18080, stop the demo only or change the demo port consistently.
- The Kubernetes exercise uses a dedicated Minikube profile atlas-study and namespace atlas-lab. It demonstrates Deployment reconciliation, health checks and rollout of the **stateless** API (no PostgreSQL pod). Local single-node Minikube is not proof of multi-node or multi-AZ availability.
- For SQL labs run `docker compose -p atlas-weeks34 up -d --wait db`, then `docker compose -p atlas-weeks34 exec db psql -U atlas -d atlas`. Wait until initialization is complete.
- On Kubernetes, optionally forward `kubectl --context atlas-study -n atlas-lab port-forward svc/atlas-api 18081:80` in one terminal and open `http://127.0.0.1:18081/healthz` in another. Cancel the forward using Ctrl+C.
- `docker compose -p atlas-weeks34 down` stops/removes demo containers and network but preserves its named volume. `minikube stop -p atlas-study` stops only its dedicated cluster. Do not use global pruning or volume deletion commands against other projects.
- `atlas-lab.dump` is excluded from Git. The backup exercise restores to a separate database. Use a new target name if it exists.

Lab outputs are expected behaviors, not benchmark guarantees. Commands were written for a dedicated local lab and inspected; running the full real Docker/Kubernetes/PG lab requires a machine with these tools installed.
