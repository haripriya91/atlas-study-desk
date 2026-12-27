# Atlas local lab — Weeks 7–13

Run from the Atlas repository root:
```bash
python3 labs/weeks-7-13/lab.py all
```

Or choose a single exercise: `queue`, `stream`, `quorum`, `saga`, `network`, `gate`, `auth`, `trace`, `slo`, `cost`, `extraction`, `retrieval`, `eval`, `agent`, `modelcost`, `estimate`.

All 16 are deterministic synthetic educational models with assertions. They use only Python's standard library and create no persistent DB or cloud resource. They demonstrate delivery redelivery, offset replay, quorum overlap, guarded compensation, CIDR/routing, CI gate, tenant/role fixture, trace, SLO and cost arithmetic, mocked extraction, access/version-filtered toy lexical retrieval, retrieval metrics, mock agent policy and estimates. They do **not** implement a real message broker, consensus, CI/CD/cloud deployment, authentication system, production authorization, vector DB, LLM or distributed execution. The tests show modeled behavior, not proof of real-world guarantees. Do not copy illustrative policy or credentials into production; the lessons explain missing controls and reference official implementations.
