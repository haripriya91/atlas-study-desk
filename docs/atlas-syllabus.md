# Atlas Study Desk: source-mapped system design syllabus

**Release 2.12 | 13 weeks, 21 modules, 65 study days, 130 planned hours | 27 December 2026**

## How to study

Follow the 5 sessions per week at 120 minutes each: approximately 45 minutes for explanations and diagrams, 25 for selected reading/video, 40 for practice and 10 for recall. The time estimates are per lesson, not per term. Longer videos and advanced reading are optional; do not try to finish every resource in the two-hour window.

**Core/Easy** = understand and explain; **Core/Hard** = apply or debug with evidence; **Advanced/Hard** = recognize purpose, limits and when to use; deeper mastery is optional. Advanced topics are separate from the core time commitment. Some concepts intentionally recur at greater depth.

**Status:** All 13 weeks have teaching material, resources, practice and quiz content (65 of 65 lessons). Course material is available for study and review; not independently expert-reviewed. Core topics are the learning target; Advanced topics are optional. No prerequisites are enforced.

## Reference strategy

The three supplied PDFs were inspected for edition and chapter scope. Book locators below point to those editions; the lesson text, diagrams, examples and exercises are written independently. The books are copyrighted; a public repository does not establish a license. Do not bundle the PDF files or book illustrations in the public application. Use lawful copies for personal reading.

- **Xu:** Alex Xu, *System Design Interview – An Insider’s Guide*, supplied Volume 1 PDF (metadata says Second Edition; 16 chapters; 269 PDF pages). Architecture method and interview examples.

- **DDIA:** Martin Kleppmann, *Designing Data-Intensive Applications*, first edition (March 2017; 613 PDF pages). Storage, data models, replication, partitioning, transactions, consistency and data processing. Chapter numbers in this document refer to this edition, NOT the newer second edition by Martin Kleppmann and Chris Riccomini. See the [second edition publisher page](https://www.oreilly.com/library/view/designing-data-intensive-applications/9781098119058/).

- **AIE:** Chip Huyen, *AI Engineering: Building Applications with Foundation Models*, first edition, December 2024 release / 2025 copyright; 991 PDF pages. Foundation models, evaluation, prompting, retrieval, agents, fine-tuning, datasets, inference and architecture.

- **Google SRE:** use the free first-edition online book and the separate practical workbook (SRE and SREW in the resource catalog). Roberto Vitillo’s *Understanding Distributed Systems* is an optional additional book (not in the uploaded ZIP); no exact chapter number is asserted.

Chapter references are recommended sections to consult, not a claim that each chapter contains every concept listed. Official documentation supports modern networking, cloud, container, API, security and vendor-specific details. The linked course pages, docs and video listings were located through web research on 24–27 December 2026; videos were not watched in full and not every practice step has been executed. Use current docs for commands; provider pricing and product names change. Free readings/courses may have optional paid exams, accounts, API or cloud charges.

## Curriculum at a glance

| Week | Modules | 5 lessons |
|---|---|---|
| 1 | Design foundations; Internet & networking | Explore complete software systems; Design a URL shortener; Find a server: IP, ports and DNS; Communicate: HTTP, TCP and TLS; Trace production traffic and real-time updates |
| 2 | Frontend, backend & API design; Cloud computing & hosting | Frontend and backend architecture; API design and communication; API authentication and reliability; Servers and cloud computing; Hosting and deployment models |
| 3 | Docker & Kubernetes | Images, containers and volumes; Compose, networks and registries; Kubernetes, regions and availability zones; Deploy and observe a containerized service; Container troubleshooting and platform selection |
| 4 | Databases | SQL, NoSQL and schemas; Indexes and query plans; Transactions, ACID and isolation; Replication, sharding and connection pools; Database operations and data access review |
| 5 | Storage & data engineering; Scaling & caching; integrated case study | Object, block and file storage; Analytics and data pipelines; Scaling and load balancing; Caching and freshness; Case study: e-commerce inventory and checkout |
| 6 | Rate limiting & performance; Application architecture; integrated case study | Rate limiting and traffic protection; Performance diagnosis; Application architecture and service boundaries; How services communicate; Case study: offline field-service application |
| 7 | Messaging & workers; Distributed systems; integrated case study | Queues, workers and background jobs; Events, pub/sub and streams; Distributed consistency and replication; Consensus, transactions and failure recovery; Case study: ITSM and ERP integration |
| 8 | Cloud networking; DevOps; integrated case study | Virtual networks, subnets and routing; Connecting and isolating networks; DevOps, testing and CI/CD; Infrastructure and release strategies; Case study: deploy a small full-stack app |
| 9 | Security; integrated case study | Identity, authentication and authorization; Protect network traffic, secrets and data; Common web and API vulnerabilities; Enterprise security, privacy and governance; Case study: secure multi-tenant ITSM/ERP portal |
| 10 | Reliability & costs; LLM fundamentals; integrated case study | Observability and incident diagnosis; Reliability, availability and recovery; Case study: reliability and cloud cost review; LLM fundamentals: model, tokens and inference; Build a simple AI API |
| 11 | RAG & retrieval; integrated case study | RAG: ingestion and document lifecycle; Retrieval, indexes and context; RAG quality, evaluation and debugging; RAG architecture, security and operations; Case study: enterprise knowledge assistant |
| 12 | Agents & production AI | Workflows, agents and tools; Model gateway and inference performance; AI security and guardrails; AI evaluation and LLMOps; Production AI architecture and release readiness |
| 13 | System design interviews | Interview method and compact designs; Full-stack design interview scenarios; Enterprise and cloud interview scenarios; AI system design interviews; Final assessment and next learning plan |



## Full weekly plan

### Week 1 — Design foundations + Internet & networking

10 hours total. All 5 lessons are visible.

#### Day 1. Explore complete software systems — 120 min

Module: M01 Design foundations. Status: updated lesson.

- **Core / Easy:** Client; frontend; backend; API; endpoint; request; response; server; web server; application server; database; persistent storage; process; development/staging/production.

- **Core / Hard:** Functional requirements; non-functional requirements; business vs technical requirements; system boundary; data flow vs control flow; logical vs deployment architecture; integration.

- **Advanced / Hard:** HLD vs LLD; failure domains preview.

- **Practice / evidence of learning:** Trace a field-service job assignment, an e-commerce order, ITSM support ticket, ERP stock transaction and an AI document question. Draw one small system with API and storage; explain which components are optional.

- **Book reading:** Xu 1, 3; DDIA 1.

- **Resources:** [MDN — How the web works](https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works); [ByteByteGo — Step-by-step system design interview guide](https://blog.bytebytego.com/p/ep46-step-by-step-guide-on-system); [Azure Architecture Center — Application architecture fundamentals](https://learn.microsoft.com/en-us/azure/architecture/guide/); [What happens when you type a URL into your browser? (ByteByteGo)](https://www.youtube.com/watch?v=AlkDbnbv7dk).

#### Day 2. Design a URL shortener — 120 min

Module: M01 Design foundations. Status: updated lesson.

- **Core / Easy:** Scope; assumptions; read/write workload; latency; throughput; availability; API contract; data model; unique ID.

- **Core / Hard:** Capacity estimation (average/peak requests and storage); URL redirect; unique constraint; collision handling; trade-offs.

- **Advanced / Hard:** Base62; distributed ID generation; collision probability.

- **Practice / evidence of learning:** Design a short-link service from requirements, with a stated traffic estimate and failure scenario. Start with one service and database; justify the first scaling change.

- **Book reading:** Xu 2, 3, 7, 8; DDIA 1.

- **Resources:** [ByteByteGo — Step-by-step system design interview guide](https://blog.bytebytego.com/p/ep46-step-by-step-guide-on-system); [Microsoft Learn — Web API design best practices](https://learn.microsoft.com/en-sg/azure/architecture/best-practices/api-design); [ByteByteGo video channel (select the current design topic)](https://www.youtube.com/channel/UCZgt6AzoyjslHTC9dz0UoTw).

#### Day 3. Find a server: IP, ports and DNS — 120 min

Module: M02 Internet & networking. Status: updated lesson.

- **Core / Easy:** Internet vs web; ISP; IPv4; IPv6; public/private IP; static/dynamic IP; localhost; domain; subdomain; URL; ports; sockets; DHCP.

- **Core / Hard:** Packets and packet switching; DNS resolver; root/TLD/authoritative nameserver; A/AAAA/CNAME/MX/TXT records; DNS caching and TTL; connection refusal.

- **Advanced / Hard:** MAC address; ARP; DNSSEC; encrypted DNS.

- **Practice / evidence of learning:** Use dig/nslookup, ss -ltn and curl on a local API; distinguish DNS failure from wrong port. No external infrastructure required.

- **Book reading:** Xu 1; DDIA 8 (network failures).

- **Resources:** [MDN — How the web works](https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works); [Cloudflare Learning Center — DNS](https://www.cloudflare.com/learning/dns/what-is-dns/); [Ilya Grigorik — High Performance Browser Networking (free online)](https://hpbn.co/); [Hussein Nasser video channel (supplemental backend engineering)](https://www.youtube.com/channel/UC_ML5xP23TOWKUcc-oAE_Eg).

#### Day 4. Communicate: HTTP, TCP and TLS — 120 min

Module: M02 Internet & networking. Status: updated lesson.

- **Core / Easy:** HTTP/HTTPS; methodology of HTTP request/response; methods; status codes; headers; body/payload; cookies; TLS certificate.

- **Core / Hard:** TCP/IP model; TCP; UDP; TCP handshake; connection establishment/termination; keep-alive; TLS validation; diagnose protocol failures.

- **Advanced / Hard:** OSI model; HTTP/2 multiplexing; HTTP/3 and QUIC; TLS handshake internals; SSL history.

- **Practice / evidence of learning:** Read browser Network and curl -v output; classify 401/403/404/500, certificate errors and transport refusal. Compare TCP and QUIC paths at a conceptual level.

- **Book reading:** Xu 1; DDIA 8.

- **Resources:** [MDN — Overview of HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview); [Ilya Grigorik — High Performance Browser Networking (free online)](https://hpbn.co/); [MDN — Cross-Origin Resource Sharing](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS); [What happens when you type a URL into your browser? (ByteByteGo)](https://www.youtube.com/watch?v=AlkDbnbv7dk).

#### Day 5. Trace production traffic and real-time updates — 120 min

Module: M02 Internet & networking. Status: updated lesson.

- **Core / Easy:** Router; switch; gateway; proxy; CDN; edge; origin; ingress/egress; NAT; network hop; WAF preview.

- **Core / Hard:** Forward/reverse proxy; API gateway; load balancer; DNS routing; polling; long polling; SSE; WebSocket; webhook; streaming; latency; bandwidth; throughput; RTT; connection/request timeout.

- **Advanced / Hard:** Packet loss; jitter; proxy buffering.

- **Practice / evidence of learning:** Use request simulator; diagnose 502 and buffered streaming; choose SSE vs WebSocket vs webhooks for three realistic applications.

- **Book reading:** Xu 1, 10, 12; DDIA 8.

- **Resources:** [Cloudflare Learning Center — CDN](https://www.cloudflare.com/learning/cdn/what-is-a-cdn/); [Cloudflare Learning Center — Load balancing](https://www.cloudflare.com/learning/performance/what-is-load-balancing/); [MDN — Using server-sent events](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events); [MDN — WebSocket API](https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API); [Ilya Grigorik — High Performance Browser Networking (free online)](https://hpbn.co/).



### Week 2 — Frontend, backend & API design + Cloud computing & hosting

10 hours total. All 5 lessons are visible.

#### Day 1. Frontend and backend architecture — 120 min

Module: M03 Frontend, backend & API design. Status: updated lesson.

- **Core / Easy:** CSR; SSR; SSG; hydration; component state; shared client state; server state.

- **Core / Hard:** Client-side caching; Cache-Control; ETag; conditional GET; Core Web Vitals (LCP/INP/CLS); lazy loading; code splitting.

- **Advanced / Hard:** Micro-frontends; prefetching; service worker strategy.

- **Practice / evidence of learning:** Compare public catalogue page and private field-service dashboard; measure one slow UI with DevTools and explain what changes server load.

- **Book reading:** Xu 1; DDIA 1.

- **Resources:** [React — Managing state](https://react.dev/learn/managing-state); [MDN — HTTP caching](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching); [web.dev — Web Vitals](https://web.dev/articles/vitals); [MDN — Service workers](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API).

#### Day 2. API design and communication — 120 min

Module: M03 Frontend, backend & API design. Status: updated lesson.

- **Core / Easy:** Resource; URI; REST; JSON; endpoint; request schema; response schema; status code; CRUD; middleware.

- **Core / Hard:** REST resource modelling; validation; error formats; pagination (offset/cursor); filtering; sorting; OpenAPI; versioning; backwards compatibility; sync vs async.

- **Advanced / Hard:** GraphQL; RPC/gRPC; Protocol Buffers; content negotiation.

- **Practice / evidence of learning:** Write a work-order API contract with validation, response codes and pagination. Decide when a long task returns 202 and a job status URL.

- **Book reading:** Xu 3, 8; DDIA 4.

- **Resources:** [Microsoft Learn — Web API design best practices](https://learn.microsoft.com/en-sg/azure/architecture/best-practices/api-design); [Microsoft Learn — Web API implementation best practices](https://learn.microsoft.com/azure/architecture/best-practices/api-implementation); [MDN — Overview of HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview); [REST API pros and cons (Hussein Nasser)](https://www.youtube.com/watch?v=M3XQ6yEC51Q).

#### Day 3. API authentication and reliability — 120 min

Module: M03 Frontend, backend & API design. Status: updated lesson.

- **Core / Easy:** Authentication vs authorization; sessions; access token; refresh token; JWT; API key; TLS; secure cookie.

- **Core / Hard:** Per-object authorization; OAuth 2.0 vs OIDC; idempotency key; webhook signature verification and replay check; CORS; CSRF; retries/timeouts.

- **Advanced / Hard:** OAuth flows and PKCE internals; token revocation strategies.

- **Practice / evidence of learning:** Secure a job endpoint and design safe duplicate payment/webhook handling. Identify why two authenticated users may have different permissions.

- **Book reading:** DDIA 8 (failure); Xu 3.

- **Resources:** [OWASP — Authorization cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html); [OWASP API Security Top 10](https://api-security.owasp.org/); [Stripe — Idempotent requests (provider-specific example)](https://docs.stripe.com/api/idempotent_requests); [Stripe — Webhook endpoints and signature verification](https://docs.stripe.com/webhooks/signature); [MDN — Cross-Origin Resource Sharing](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS); [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/).

#### Day 4. Servers and cloud computing — 120 min

Module: M04 Cloud computing & hosting. Status: updated lesson.

- **Core / Easy:** Bare metal; data centre; CPU; vCPU; GPU; RAM; disk; OS; process; thread; on-premises; public/private/hybrid/multi-cloud; VM; region; availability zone.

- **Core / Hard:** Virtualization; hypervisor; VM image; instance; resource isolation; concurrency vs parallelism; event loop; fault domains; shared responsibility.

- **Advanced / Hard:** CPU-bound vs I/O-bound scheduling; NUMA awareness.

- **Practice / evidence of learning:** Inspect Linux ports, processes, CPU, and memory; compare running API locally, on a VM and on managed hosting.

- **Book reading:** DDIA 1; Xu 1.

- **Resources:** [Microsoft Learn — Describe cloud concepts (free reading)](https://learn.microsoft.com/en-us/training/paths/microsoft-azure-fundamentals-describe-cloud-concepts/); [AWS — Cloud Practitioner training catalog (free digital and paid options)](https://aws.amazon.com/training/course-descriptions/cloud-practitioner-essentials/); [Google Cloud — Get started](https://docs.cloud.google.com/docs/get-started); [Google Cloud — Compare AWS, Azure and Google Cloud services](https://docs.cloud.google.com/docs/get-started/aws-azure-gcp-service-comparison).

#### Day 5. Hosting and deployment models — 120 min

Module: M04 Cloud computing & hosting. Status: updated lesson.

- **Core / Easy:** IaaS; PaaS; SaaS; FaaS; CaaS; managed vs self-hosted; serverless; cloud/edge functions; worker; event trigger.

- **Core / Hard:** Cold start; execution limit; pay-per-use; scale-to-zero vs always-running; managed database; resource lifecycles; region/AZ selection; shared responsibility.

- **Advanced / Hard:** Multi-cloud portability; infrastructure-as-code preview.

- **Practice / evidence of learning:** Choose hosting for Atlas or AI Knowledge Workspace: static UI, API, database and long-running ingestion jobs. Compare free local study vs paid deployment.

- **Book reading:** Xu 1; DDIA 1.

- **Resources:** [Microsoft Learn — Describe cloud concepts (free reading)](https://learn.microsoft.com/en-us/training/paths/microsoft-azure-fundamentals-describe-cloud-concepts/); [Google Cloud — Get started](https://docs.cloud.google.com/docs/get-started); [Google Cloud — Compare AWS, Azure and Google Cloud services](https://docs.cloud.google.com/docs/get-started/aws-azure-gcp-service-comparison); [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html).



### Week 3 — Docker & Kubernetes

10 hours total. All 5 lessons are visible.

#### Day 1. Images, containers and volumes — 120 min

Module: M05 Docker & Kubernetes. Status: teaching material available.

- **Core / Easy:** Container; image; Docker Engine; runtime; Dockerfile; base image; layer; build context; lifecycle; environment variable; port mapping.

- **Core / Hard:** Containers vs VMs; bind mount; named volume; ephemeral writable layer; resource limit; build reproducibility; multi-stage build.

- **Advanced / Hard:** Namespaces and cgroups; image digest and signing.

- **Practice / evidence of learning:** Build and run an API container; observe that deleting a container does not delete a separately mounted volume. Use non-secret configuration.

- **Book reading:** DDIA 1 (operability).

- **Resources:** [Docker Learn — Get started with Docker containers](https://docs.docker.com/learn/paths/get-started-with-docker-containers/); [Docker tutorial for beginners (TechWorld with Nana; use selected sections)](https://www.youtube.com/watch?v=3c-iBn73dDE); [Docker — Volumes](https://docs.docker.com/engine/storage/volumes/); [Docker — Multi-stage builds](https://docs.docker.com/build/building/multi-stage/); [Docker — Resource constraints](https://docs.docker.com/engine/containers/resource_constraints/).

#### Day 2. Compose, networks and registries — 120 min

Module: M05 Docker & Kubernetes. Status: teaching material available.

- **Core / Easy:** Compose file; service; registry; repository; tag; Docker Hub; container log; default bridge network.

- **Core / Hard:** Service discovery; container DNS; host vs bridge networking; health check; startup dependency vs readiness; restart policy; network isolation.

- **Advanced / Hard:** Rootless containers; image scanning.

- **Practice / evidence of learning:** Run API plus Postgres locally; fix DB_HOST=localhost by using service DNS. Check network and persistence before changing configuration.

- **Book reading:** DDIA 1 (operability).

- **Resources:** [Docker — Compose documentation](https://docs.docker.com/compose/); [Docker Learn — Get started with Docker containers](https://docs.docker.com/learn/paths/get-started-with-docker-containers/); [Docker tutorial for beginners (TechWorld with Nana; use selected sections)](https://www.youtube.com/watch?v=3c-iBn73dDE); [Docker Compose — Networking](https://docs.docker.com/compose/how-tos/networking/); [Docker Compose — Control startup order](https://docs.docker.com/compose/how-tos/startup-order/).

#### Day 3. Kubernetes, regions and availability zones — 120 min

Module: M05 Docker & Kubernetes. Status: teaching material available.

- **Core / Easy:** Orchestration; cluster; control plane; node; pod; Deployment; ReplicaSet; Service; namespace.

- **Core / Hard:** Desired state; scheduling; scaling replicas; ConfigMap; Secret; Ingress; health/readiness/liveness; region and AZ failure domains.

- **Advanced / Hard:** Gateway API; StatefulSet; persistent volume claim; cluster autoscaler.

- **Practice / evidence of learning:** Use local Minikube or a conceptual manifest; delete a pod and describe why it is replaced. Distinguish Kubernetes Service from application business service.

- **Book reading:** DDIA 1; Xu 1.

- **Resources:** [Kubernetes — Learn Kubernetes Basics](https://kubernetes.io/docs/tutorials/kubernetes-basics/); [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html); [Kubernetes tutorial for beginners (TechWorld with Nana; use selected sections)](https://www.youtube.com/watch?v=X48VuDVv0do); [Kubernetes — Cluster components](https://kubernetes.io/docs/concepts/overview/components/); [Kubernetes — Deployments](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/); [Kubernetes — Services](https://kubernetes.io/docs/concepts/services-networking/service/); [Kubernetes — Startup, readiness and liveness probes](https://kubernetes.io/docs/concepts/workloads/pods/probes/); [Minikube — Load local images](https://minikube.sigs.k8s.io/docs/handbook/pushing/).

#### Day 4. Deploy and observe a containerized service — 120 min

Module: M05 Docker & Kubernetes. Status: teaching material available.

- **Core / Easy:** Resource requests and limits; rolling update; image version; kubectl; logs; events.

- **Core / Hard:** Service routing; rollout status; probe diagnosis; secret injection; CI image build.

- **Advanced / Hard:** Horizontal Pod Autoscaler; service mesh preview; policy enforcement.

- **Practice / evidence of learning:** Deploy two replicas in a local cluster and update the image; diagnose a bad image tag or misconfigured readiness probe.

- **Book reading:** DDIA 1.

- **Resources:** [Kubernetes — Learn Kubernetes Basics](https://kubernetes.io/docs/tutorials/kubernetes-basics/); [Docker Learn — Get started with Docker containers](https://docs.docker.com/learn/paths/get-started-with-docker-containers/); [GitHub Actions — Core concepts](https://docs.github.com/en/actions/get-started/understand-github-actions); [Kubernetes — Deployments](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/); [Kubernetes — Startup, readiness and liveness probes](https://kubernetes.io/docs/concepts/workloads/pods/probes/); [Kubernetes — Resource management](https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/); [Kubernetes — Debug Pods](https://kubernetes.io/docs/tasks/debug/debug-application/debug-pods/).

#### Day 5. Container troubleshooting and platform selection — 120 min

Module: M05 Docker & Kubernetes. Status: teaching material available.

- **Core / Easy:** Docker Compose vs Kubernetes; dev/staging/prod; VM vs managed containers; failure boundaries.

- **Core / Hard:** CrashLoopBackOff; OOM; data persistence; horizontal replicas; rollback; cost/operational trade-off.

- **Advanced / Hard:** Multi-AZ scheduling and disruption budgets; container supply chain.

- **Practice / evidence of learning:** Review incident logs and choose the smallest viable hosting platform for a small API. Explain when Kubernetes adds unnecessary complexity.

- **Book reading:** Xu 1; DDIA 1.

- **Resources:** [Kubernetes — Learn Kubernetes Basics](https://kubernetes.io/docs/tutorials/kubernetes-basics/); [Docker — Compose documentation](https://docs.docker.com/compose/); [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html); [Google Cloud — Compare AWS, Azure and Google Cloud services](https://docs.cloud.google.com/docs/get-started/aws-azure-gcp-service-comparison); [Kubernetes — Debug Pods](https://kubernetes.io/docs/tasks/debug/debug-application/debug-pods/); [Kubernetes — Resource management](https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/); [Docker — Resource constraints](https://docs.docker.com/engine/containers/resource_constraints/).



### Week 4 — Databases

10 hours total. All 5 lessons are visible.

#### Day 1. SQL, NoSQL and schemas — 120 min

Module: M06 Databases. Status: teaching material available.

- **Core / Easy:** DBMS; relational; SQL; NoSQL; document; key-value; wide-column; graph; time-series; vector database; table; row; column; schema; PK/FK.

- **Core / Hard:** Relationships; constraints; normalization/denormalization; ORM/ODM; migrations; access-pattern design; unique IDs.

- **Advanced / Hard:** Polyglot persistence; schema evolution across services.

- **Practice / evidence of learning:** Model customers, work orders and technicians; compare relational and document data for different queries. Explain why a vector store is not a general transaction database.

- **Book reading:** DDIA 2, 4; Xu 6 (key-value comparison).

- **Resources:** [PostgreSQL — Official tutorial (select your installed version)](https://www.postgresql.org/docs/current/tutorial.html); [Azure Architecture Center — Application architecture fundamentals](https://learn.microsoft.com/en-us/azure/architecture/guide/); [Designing Data-Intensive Applications, second edition (publisher; separate from supplied edition)](https://www.oreilly.com/library/view/designing-data-intensive-applications/9781098119058/); [PostgreSQL 16 — Constraints](https://www.postgresql.org/docs/16/ddl-constraints.html).

#### Day 2. Indexes and query plans — 120 min

Module: M06 Databases. Status: teaching material available.

- **Core / Easy:** Full table scan; index; query optimizer; selectivity; execution plan; index overhead.

- **Core / Hard:** B-tree/B+ tree; hash/composite/unique/covering/partial indexes; full-text/inverted index; query plan with EXPLAIN; N+1; offset/cursor pagination.

- **Advanced / Hard:** LSM-tree; Bloom filter; geohash/quadtree; spatial indexes.

- **Practice / evidence of learning:** Run an EXPLAIN comparison on an orders query; choose a composite index and explain write/storage costs. Discuss a geo-query separately.

- **Book reading:** DDIA 3 (storage and retrieval); Xu 1 (scaling context).

- **Resources:** [PostgreSQL — Index types](https://www.postgresql.org/docs/current/indexes-types.html); [PostgreSQL — Using EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html); [Database indexing (Hussein Nasser)](https://www.youtube.com/watch?v=YirvKh1jP9k); [B-tree versus B+ tree (Hussein Nasser, advanced)](https://www.youtube.com/watch?v=a1Z40OC553Y); [PostgreSQL 16 — Indexes](https://www.postgresql.org/docs/16/indexes.html); [PostgreSQL 16 — Using EXPLAIN](https://www.postgresql.org/docs/16/using-explain.html).

#### Day 3. Transactions, ACID and isolation — 120 min

Module: M06 Databases. Status: teaching material available.

- **Core / Easy:** Transaction; atomicity; consistency; isolation; durability; commit; rollback.

- **Core / Hard:** Race condition; lost update; dirty/nonrepeatable/phantom reads; isolation levels; optimistic/pessimistic locking; concurrent stock purchase; deadlock; MVCC.

- **Advanced / Hard:** Write-ahead log; serializability and write skew.

- **Practice / evidence of learning:** Simulate two buyers attempting to reserve the last item; protect the invariant with atomic update or transaction and constraint.

- **Book reading:** DDIA 7; Xu 6.

- **Resources:** [PostgreSQL — Transactions tutorial](https://www.postgresql.org/docs/current/tutorial-transactions.html); [PostgreSQL — Official tutorial (select your installed version)](https://www.postgresql.org/docs/current/tutorial.html); [MIT 6.5840 — Distributed Systems (open course material, advanced)](https://pdos.csail.mit.edu/6.5840/); [PostgreSQL 16 — Transaction isolation](https://www.postgresql.org/docs/16/transaction-iso.html).

#### Day 4. Replication, sharding and connection pools — 120 min

Module: M06 Databases. Status: teaching material available.

- **Core / Easy:** Primary; replica; connection pool; failover; partition; shard.

- **Core / Hard:** Read replicas; synchronous/asynchronous replication; replication lag; horizontal/vertical partitioning; shard key; hot partition; strong vs eventual consistency; pool limits; managed DB.

- **Advanced / Hard:** Consistent hashing; replication conflict resolution; quorum preview.

- **Practice / evidence of learning:** Explain stale read after write and exhausted connection pool; choose a key for evenly distributed orders without promising global consistency.

- **Book reading:** DDIA 5, 6, 9; Xu 5, 6.

- **Resources:** [PostgreSQL — Official tutorial (select your installed version)](https://www.postgresql.org/docs/current/tutorial.html); [Azure Architecture Center — Cloud design patterns](https://learn.microsoft.com/en-us/azure/architecture/patterns); [Roberto Vitillo — Understanding Distributed Systems (author site; book purchase may be needed)](https://understandingdistributed.systems/); [PostgreSQL 16 — Standby servers and replication](https://www.postgresql.org/docs/16/warm-standby.html); [PostgreSQL 16 — Table partitioning](https://www.postgresql.org/docs/16/ddl-partitioning.html); [PostgreSQL 16 — Monitoring statistics](https://www.postgresql.org/docs/16/monitoring-stats.html).

#### Day 5. Database operations and data access review — 120 min

Module: M06 Databases. Status: teaching material available.

- **Core / Easy:** Durability; backup; snapshot; restore; retention; migrations.

- **Core / Hard:** Point-in-time recovery; schema changes; connection saturation; read/write load; query tuning; rollback.

- **Advanced / Hard:** Zero-downtime migration; change data capture preview.

- **Practice / evidence of learning:** Review a database incident (slow reads and a failed migration). Explain evidence, fix, rollback and restore verification.

- **Book reading:** DDIA 3, 4, 5, 7; Xu 6.

- **Resources:** [PostgreSQL — Official tutorial (select your installed version)](https://www.postgresql.org/docs/current/tutorial.html); [PostgreSQL — Using EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html); [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html); [Google — The Site Reliability Workbook (free online)](https://sre.google/workbook/table-of-contents/); [PostgreSQL 16 — SQL dump and restore](https://www.postgresql.org/docs/16/backup-dump.html); [PostgreSQL 16 — Point-in-time recovery](https://www.postgresql.org/docs/16/continuous-archiving.html); [PostgreSQL 16 — Monitoring statistics](https://www.postgresql.org/docs/16/monitoring-stats.html); [PostgreSQL 16 — Logical replication](https://www.postgresql.org/docs/16/logical-replication.html).



### Week 5 — Storage & data engineering + Scaling & caching

10 hours total. All 5 lessons are visible.

#### Day 1. Object, block and file storage — 120 min

Module: M07 Storage & data engineering. Status: teaching material available.

- **Core / Easy:** Object storage; bucket; key; metadata; block storage; file storage; storage classes; lifecycle policy; archive.

- **Core / Hard:** Presigned URL; multipart upload; versioning; durability vs availability; access permissions; backup vs replica; snapshot; PITR.

- **Advanced / Hard:** Cross-region replication; storage throughput; content-addressed storage.

- **Practice / evidence of learning:** Design receipt/PDF and image storage with short-lived upload URLs, authorization, metadata and lifecycle. Draw storage and database roles.

- **Book reading:** Xu 15 (file synchronization); DDIA 3 (storage fundamentals).

- **Resources:** [AWS — Amazon S3 overview](https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html); [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html); [Google Cloud — Compare AWS, Azure and Google Cloud services](https://docs.cloud.google.com/docs/get-started/aws-azure-gcp-service-comparison); [AWS — Storage service interfaces](https://docs.aws.amazon.com/whitepapers/latest/aws-storage-services-overview/welcome.html); [AWS S3 — Presigned URLs](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html); [AWS S3 — Multipart upload](https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html); [AWS S3 — Lifecycle rules](https://docs.aws.amazon.com/AmazonS3/latest/userguide/intro-lifecycle-rules.html); [IBM Technology — Block vs. File Storage](https://www.youtube.com/watch?v=PmxWTTpXNLI).

#### Day 2. Analytics and data pipelines — 120 min

Module: M07 Storage & data engineering. Status: teaching material available.

- **Core / Easy:** OLTP; OLAP; warehouse; data lake; lakehouse; batch; ETL; ELT; dataset.

- **Core / Hard:** Batch pipeline; extraction/transformation/load; schema evolution; partitioned datasets; BI reporting; data quality.

- **Advanced / Hard:** Columnar formats; materialized views; data lineage; CDC and stream windows preview.

- **Practice / evidence of learning:** Design nightly inventory reporting from order events; separate transaction database from analytical workloads.

- **Book reading:** DDIA 3, 4, 10, 11 (analytical storage, encoding, batch and stream).

- **Resources:** [Azure Architecture Center — Application architecture fundamentals](https://learn.microsoft.com/en-us/azure/architecture/guide/); [MIT 6.5840 — Distributed Systems (open course material, advanced)](https://pdos.csail.mit.edu/6.5840/); [Designing Data-Intensive Applications, second edition (publisher; separate from supplied edition)](https://www.oreilly.com/library/view/designing-data-intensive-applications/9781098119058/); [Microsoft Learn — OLAP workloads](https://learn.microsoft.com/en-us/azure/architecture/data-guide/relational-data/online-analytical-processing); [Microsoft Learn — Big data architectures](https://learn.microsoft.com/en-us/azure/architecture/databases/guide/big-data-architectures); [Apache Parquet — Overview](https://parquet.apache.org/docs/overview/); [IBM Technology — Data Lakehouses Explained](https://www.youtube.com/watch?v=Enu-EH7RHHM).

#### Day 3. Scaling and load balancing — 120 min

Module: M08 Scaling & caching. Status: teaching material available.

- **Core / Easy:** Scale up/down/out/in; elasticity; autoscaling; stateful/stateless; bottleneck; utilization; RPS vs QPS; concurrent users; target group.

- **Core / Hard:** Capacity planning; L4 vs L7 load balancing; round robin/weighted/least connections/IP hash; sticky sessions; health checks; connection draining; TLS termination; service discovery; global load balancing.

- **Advanced / Hard:** Consistent hashing; load shedding preview; multi-region complexity.

- **Practice / evidence of learning:** Estimate peak traffic and compare single instance vs multiple stateless instances behind a load balancer; simulate unavailable backends.

- **Book reading:** Xu 1, 2, 5; DDIA 1 (scale, estimation, hashing and performance).

- **Resources:** [Cloudflare Learning Center — Load balancing](https://www.cloudflare.com/learning/performance/what-is-load-balancing/); [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html); [Azure Architecture Center — Cloud design patterns](https://learn.microsoft.com/en-us/azure/architecture/patterns); [AWS — Application Load Balancer](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/introduction.html); [AWS — Network Load Balancer](https://docs.aws.amazon.com/elasticloadbalancing/latest/network/introduction.html); [AWS — EC2 Auto Scaling](https://docs.aws.amazon.com/autoscaling/ec2/userguide/what-is-amazon-ec2-auto-scaling.html); [IBM Technology — What is a Load Balancer?](https://www.youtube.com/watch?v=sCR3SAVdyCc).

#### Day 4. Caching and freshness — 120 min

Module: M08 Scaling & caching. Status: teaching material available.

- **Core / Easy:** Cache hit/miss; hit ratio; TTL; browser/CDN/application/distributed cache; Redis/Memcached.

- **Core / Hard:** Cache-aside; read-through; write-through; write-back; LRU/LFU; invalidation; warming; stale data; stampede; penetration.

- **Advanced / Hard:** Hot keys; distributed cache sizing; cache coherence; Bloom filter use for misses.

- **Practice / evidence of learning:** Add cache-aside for product lookup; compare TTLs and simulate stock updates to avoid serving misleading availability.

- **Book reading:** Xu 1, 6 (cache and distributed key-value context); DDIA 3 (storage context).

- **Resources:** [MDN — HTTP caching](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching); [Redis — Key eviction](https://redis.io/docs/latest/develop/reference/eviction/); [Cloudflare Learning Center — CDN](https://www.cloudflare.com/learning/cdn/what-is-a-cdn/); [Azure Architecture Center — Cache-aside pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/cache-aside); [Redis — EXPIRE command and expiration](https://redis.io/docs/latest/commands/expire/); [Basic Caching Techniques Explained (Hussein Nasser)](https://www.youtube.com/watch?v=ccemOqDrc2I).

#### Day 5. Case study: e-commerce inventory and checkout — 120 min

Module: M08 Scaling & caching + M20 Architecture case studies. Status: teaching material available.

- **Core / Easy:** Catalogue; cart; inventory; payment; order; fulfillment; notification.

- **Core / Hard:** Identify traffic and read/write profile; design cache/index; inventory invariant; checkout idempotency; asynchronous notification; failure handling.

- **Advanced / Hard:** Payment reconciliation; multi-region inventory contention.

- **Practice / evidence of learning:** Produce a full architecture with request paths and two failure paths; explain which data must be strongly consistent and which may be cached.

- **Book reading:** Xu 1, 3, 10 (scaling, design method, notifications); DDIA 7 (transactions).

- **Resources:** [ByteByteGo — Step-by-step system design interview guide](https://blog.bytebytego.com/p/ep46-step-by-step-guide-on-system); [Stripe — Idempotent requests (provider-specific example)](https://docs.stripe.com/api/idempotent_requests); [Azure Architecture Center — Cloud design patterns](https://learn.microsoft.com/en-us/azure/architecture/patterns); [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html); [AWS Prescriptive Guidance — Transactional outbox pattern](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html); [Stripe — Webhooks (provider-specific example)](https://docs.stripe.com/webhooks).



### Week 6 — Rate limiting & performance + Application architecture

10 hours total. All 5 lessons are visible.

#### Day 1. Rate limiting and traffic protection — 120 min

Module: M09 Rate limiting & performance. Status: teaching material available.

- **Core / Easy:** Rate limiting; throttling; quota; burst; HTTP 429; Retry-After; per-user/per-IP limit.

- **Core / Hard:** Fixed/sliding window; token/leaky bucket; distributed counter; fairness; concurrency limit; backpressure; admission control; load shedding.

- **Advanced / Hard:** Approximate counters; distributed clock/skew challenges.

- **Practice / evidence of learning:** Simulate 10-request burst and compare token-bucket behavior with fixed window. Decide identity and retry guidance; separate limits from authentication.

- **Book reading:** Xu 4; DDIA 8 (limiter design and distributed timing/failure).

- **Resources:** [MDN — Overview of HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview); [Azure Architecture Center — Cloud design patterns](https://learn.microsoft.com/en-us/azure/architecture/patterns); [Rate limiter system design: token bucket, leaky bucket and scaling](https://www.youtube.com/watch?v=YXkOdWBwqaA); [OWASP API Security Top 10](https://api-security.owasp.org/); [Redis — Rate limiting tutorial](https://redis.io/tutorials/howtos/ratelimiting/); [RFC 6585 — Additional HTTP status codes (429)](https://www.rfc-editor.org/rfc/rfc6585#section-4); [MDN — Retry-After header](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Retry-After); [Google SRE — Handling overload](https://sre.google/sre-book/handling-overload/).

#### Day 2. Performance diagnosis — 120 min

Module: M09 Rate limiting & performance. Status: teaching material available.

- **Core / Easy:** Response time; latency; throughput; percentile (p50/p95/p99); tail latency; CPU-bound/I/O-bound.

- **Core / Hard:** Profiling; load/stress/spike/soak tests; batching; debouncing; compression; async processing; connection reuse; network and database bottlenecks.

- **Advanced / Hard:** Queueing and Little's Law intuition; coordinated omission; adaptive concurrency.

- **Practice / evidence of learning:** Read timing/percentile traces and identify whether frontend, DB, network or CPU dominates. Propose a measurement before changing architecture.

- **Book reading:** Xu 2; DDIA 1, 8 (estimation, latency, failures).

- **Resources:** [Ilya Grigorik — High Performance Browser Networking (free online)](https://hpbn.co/); [web.dev — Web Vitals](https://web.dev/articles/vitals); [PostgreSQL — Using EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html); [Google SRE — First edition, free online](https://sre.google/sre-book/table-of-contents/); [Google SRE — Monitoring distributed systems](https://sre.google/sre-book/monitoring-distributed-systems/); [Grafana k6 — Load testing types](https://grafana.com/docs/k6/latest/testing-guides/test-types/); [Google SRE — Addressing cascading failures](https://sre.google/sre-book/addressing-cascading-failures/).

#### Day 3. Application architecture and service boundaries — 120 min

Module: M10 Application architecture. Status: teaching material available.

- **Core / Easy:** Client-server; monolith; modular monolith; microservices; SOA; layered; MVC; coupling/cohesion; separation of concerns; dependency injection.

- **Core / Hard:** Clean/hexagonal architecture; DDD boundary; ownership; single/multi-tenancy; source of truth; team/operational trade-offs.

- **Advanced / Hard:** Bounded contexts and domain events; strangler migration.

- **Practice / evidence of learning:** Map an ERP or ITSM system into modules and choose monolith or services based on concrete change and scale requirements.

- **Book reading:** Xu 1, 3; DDIA 1, 12 (design and maintainability).

- **Resources:** [Azure Architecture Center — Application architecture fundamentals](https://learn.microsoft.com/en-us/azure/architecture/guide/); [Azure Architecture Center — Cloud design patterns](https://learn.microsoft.com/en-us/azure/architecture/patterns); [ByteByteGo — Step-by-step system design interview guide](https://blog.bytebytego.com/p/ep46-step-by-step-guide-on-system); [Azure Architecture Center — Architecture styles](https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/); [Azure Architecture Center — Strangler fig pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/strangler-fig); [IBM Technology — What are Microservices?](https://www.youtube.com/watch?v=CdBtNQZH8a4).

#### Day 4. How services communicate — 120 min

Module: M10 Application architecture. Status: teaching material available.

- **Core / Easy:** Synchronous/asynchronous; REST; events; JSON; API gateway; service discovery.

- **Core / Hard:** API versioning; RPC/gRPC; GraphQL; middleware; BFF; API composition; fan-out; retry/timeout; circuit breaker; bulkhead; graceful degradation.

- **Advanced / Hard:** Service mesh; timeout propagation; schema compatibility internals.

- **Practice / evidence of learning:** Compare a synchronous inventory query and async notification; draw a BFF and service boundaries. Diagnose cascading timeout.

- **Book reading:** DDIA 4, 8; Xu 3, 10 (communication, failure and notification).

- **Resources:** [Microsoft Learn — Web API design best practices](https://learn.microsoft.com/en-sg/azure/architecture/best-practices/api-design); [Microsoft Learn — Web API implementation best practices](https://learn.microsoft.com/azure/architecture/best-practices/api-implementation); [Azure Architecture Center — Cloud design patterns](https://learn.microsoft.com/en-us/azure/architecture/patterns); [Roberto Vitillo — Understanding Distributed Systems (author site; book purchase may be needed)](https://understandingdistributed.systems/); [gRPC — Core concepts](https://grpc.io/docs/what-is-grpc/core-concepts/); [GraphQL — Learn the basics](https://graphql.org/learn/); [Azure Architecture Center — Backends for Frontends](https://learn.microsoft.com/en-us/azure/architecture/patterns/backends-for-frontends); [Azure Architecture Center — Circuit breaker](https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker); [Azure Architecture Center — Bulkhead pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/bulkhead); [Google SRE — Addressing cascading failures](https://sre.google/sre-book/addressing-cascading-failures/); [AWS Prescriptive Guidance — Transactional outbox pattern](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html).

#### Day 5. Case study: offline field-service application — 120 min

Module: M10 Application architecture + M20 Architecture case studies. Status: teaching material available.

- **Core / Easy:** Job assignment; engineer/technician mobile app; GPS; offline data; synchronization; work orders.

- **Core / Hard:** IndexedDB; service workers; local outbox; deduplication; retries; conflict resolution; geospatial search; real-time update; uploads.

- **Advanced / Hard:** Multi-device conflict merge; spatial index selection.

- **Practice / evidence of learning:** Design field-service job updates with intermittent connectivity. Trace offline edit, sync, conflict and eventual confirmation.

- **Book reading:** Xu 10, 12, 15; DDIA 5, 7, 8 (sync, messaging, consistency and failures).

- **Resources:** [MDN — IndexedDB](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API); [MDN — Service workers](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API); [MDN — WebSocket API](https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API); [Azure Architecture Center — Cloud design patterns](https://learn.microsoft.com/en-us/azure/architecture/patterns); [MDN — Using IndexedDB](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API/Using_IndexedDB); [MDN — Background Synchronization API (check compatibility)](https://developer.mozilla.org/en-US/docs/Web/API/Background_Synchronization_API); [MDN — If-Match header](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/If-Match); [PostGIS — ST_DWithin](https://postgis.net/docs/ST_DWithin.html); [AWS S3 — Presigned URLs](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html); [AWS Prescriptive Guidance — Transactional outbox pattern](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html).



### Week 7 — Messaging & workers + Distributed systems

10 hours total. All 5 lessons are visible.

#### Day 1. Queues, workers and background jobs — 120 min

Module: M11 Messaging & workers. Status: teaching material available.

- **Core / Easy:** Producer; consumer; broker; queue; worker; background job; cron; FIFO; acknowledgement; dead-letter queue.

- **Core / Hard:** Visibility timeout; retries/backoff/jitter; idempotent consumer; duplicate delivery; at-most/at-least-once; poison message; backlog; job status.

- **Advanced / Hard:** Exactly-once effects vs delivery claims; transactional outbox.

- **Practice / evidence of learning:** Design receipt generation or PDF ingestion that returns job ID; stop worker, retry, observe duplicate effects avoided by idempotency.

- **Book reading:** Xu 10; DDIA 11.

- **Resources:** [Azure Architecture Center — Cloud design patterns](https://learn.microsoft.com/en-us/azure/architecture/patterns); [Apache Kafka — Introduction](https://kafka.apache.org/intro/); [Google SRE — First edition, free online](https://sre.google/sre-book/table-of-contents/); [AWS SQS — At-least-once delivery](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues-at-least-once-delivery.html); [AWS SQS — Visibility timeout](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html); [AWS SQS — Dead-letter queues](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html); [AWS Prescriptive Guidance — Transactional outbox pattern](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html); [IBM Technology — What is Kafka?](https://www.youtube.com/watch?v=aj9CDZm0Glc).

#### Day 2. Events, pub/sub and streams — 120 min

Module: M11 Messaging & workers. Status: teaching material available.

- **Core / Easy:** Topic; subscription; event bus; pub/sub; Kafka; RabbitMQ; producer; consumer group; partition; offset.

- **Core / Hard:** Ordering key; consumer lag; replay; retention; event-driven architecture; schema evolution; offset commit; windowed processing.

- **Advanced / Hard:** Event time vs processing time; watermarks; stream joins; exactly-once scope.

- **Practice / evidence of learning:** Trace one order event through multiple consumers, diagnose growing lag and compare message queue with replayable stream.

- **Book reading:** DDIA 4, 11; Xu 10, 11.

- **Resources:** [Apache Kafka — Introduction](https://kafka.apache.org/intro/); [MIT 6.5840 — Distributed Systems (open course material, advanced)](https://pdos.csail.mit.edu/6.5840/); [Azure Architecture Center — Cloud design patterns](https://learn.microsoft.com/en-us/azure/architecture/patterns); [IBM Technology — What is Kafka?](https://www.youtube.com/watch?v=aj9CDZm0Glc); [Confluent — Introduction to Event Terms and Roles](https://www.youtube.com/watch?v=pU9j-kqWpOo); [AWS Prescriptive Guidance — Transactional outbox pattern](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html); [Microsoft Learn — Big data architectures](https://learn.microsoft.com/en-us/azure/architecture/databases/guide/big-data-architectures).

#### Day 3. Distributed consistency and replication — 120 min

Module: M12 Distributed systems. Status: teaching material available.

- **Core / Easy:** Distributed system; network partition; replication; strong/eventual consistency; failure; leader/follower.

- **Core / Hard:** CAP during partition; quorums; multi-leader and leaderless replication; conflict; stale read; read-your-writes; causal consistency.

- **Advanced / Hard:** PACELC; logical clocks; vector clocks; linearizability; quorum caveats.

- **Practice / evidence of learning:** Model three replicas and unreachable node. Explain different choices under a partition without the misleading 'choose any two' rule.

- **Book reading:** DDIA 5, 8, 9; Xu 6.

- **Resources:** [Roberto Vitillo — Understanding Distributed Systems (author site; book purchase may be needed)](https://understandingdistributed.systems/); [MIT 6.5840 — Distributed Systems (open course material, advanced)](https://pdos.csail.mit.edu/6.5840/); [Raft — Consensus algorithm and paper](https://raft.github.io/); [PostgreSQL 16 — Standby servers and replication](https://www.postgresql.org/docs/16/warm-standby.html); [Google SRE — Addressing cascading failures](https://sre.google/sre-book/addressing-cascading-failures/).

#### Day 4. Consensus, transactions and failure recovery — 120 min

Module: M12 Distributed systems. Status: teaching material available.

- **Core / Easy:** Leader election; consensus; heartbeat; split brain; retry; timeout; idempotency.

- **Core / Hard:** Raft intuition; distributed locks; distributed transaction; saga; orchestration/choreography; compensation; outbox; CDC; circuit breaker; bulkhead.

- **Advanced / Hard:** Event sourcing; CQRS; Raft internals; fencing tokens; two-phase commit limitations.

- **Practice / evidence of learning:** Trace order creation across payment, inventory and shipping, including failed step, compensating action and outbox publication.

- **Book reading:** DDIA 7, 8, 9, 11; Xu 6.

- **Resources:** [Raft — Consensus algorithm and paper](https://raft.github.io/); [MIT 6.5840 — Distributed Systems (open course material, advanced)](https://pdos.csail.mit.edu/6.5840/); [Azure Architecture Center — Cloud design patterns](https://learn.microsoft.com/en-us/azure/architecture/patterns); [MIT distributed systems — Fault tolerance: Raft (1), advanced](https://www.youtube.com/watch?v=64Zp3tzNbpE); [AWS Prescriptive Guidance — Transactional outbox pattern](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html); [Azure Architecture Center — Circuit breaker](https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker); [Azure Architecture Center — Bulkhead pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/bulkhead); [Google SRE — Addressing cascading failures](https://sre.google/sre-book/addressing-cascading-failures/).

#### Day 5. Case study: ITSM and ERP integration — 120 min

Module: M12 Distributed systems + M20 Architecture case studies. Status: teaching material available.

- **Core / Easy:** Incident; ticket; SLA; procurement; approval; ledger; audit trail.

- **Core / Hard:** Reliable workflows; event ordering; transactional inventory and accounting; RBAC; service integration; deduplication; compensation.

- **Advanced / Hard:** CDC reporting pipeline; multi-tenant isolation.

- **Practice / evidence of learning:** Design ticket escalation and purchase-order approval. Distinguish a local atomic accounting transaction from asynchronous notifications and cross-service workflow.

- **Book reading:** DDIA 7, 9, 11; Xu 10.

- **Resources:** [Azure Architecture Center — Cloud design patterns](https://learn.microsoft.com/en-us/azure/architecture/patterns); [PostgreSQL — Transactions tutorial](https://www.postgresql.org/docs/current/tutorial-transactions.html); [OWASP — Authorization cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html); [Apache Kafka — Introduction](https://kafka.apache.org/intro/); [AWS Prescriptive Guidance — Transactional outbox pattern](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html); [PostgreSQL 16 — Transaction isolation](https://www.postgresql.org/docs/16/transaction-iso.html).



### Week 8 — Cloud networking + DevOps

10 hours total. All 5 lessons are visible.

#### Day 1. Virtual networks, subnets and routing — 120 min

Module: M13 Cloud networking. Status: teaching material available.

- **Core / Easy:** VPC; VNet; subnet; CIDR; IP range; route table; public/private subnet; network interface; internet gateway; NAT gateway.

- **Core / Hard:** Ingress/egress; route destination/next hop; DNS; private endpoint; stateful vs stateless filtering; basic CIDR calculation.

- **Advanced / Hard:** IPv6 routing; overlapping CIDRs; transit routing.

- **Practice / evidence of learning:** Draw an internet-facing reverse proxy with private API and DB subnets. Determine which routes are required for an outbound update.

- **Book reading:** DDIA 8 (network failures).

- **Resources:** [AWS — What is Amazon VPC?](https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html); [AWS — VPC basics](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html); [Azure — Virtual Network overview](https://learn.microsoft.com/en-gb/azure/virtual-network/virtual-networks-overview); [Google Cloud — VPC overview](https://docs.cloud.google.com/vpc/docs/overview); [Create a custom VPC on AWS (watch, no paid resources necessary)](https://www.youtube.com/watch?v=AKQ7FdEuWz4); [AWS VPC — Route tables](https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Route_Tables.html); [AWS VPC — NAT gateways](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html); [AWS VPC — Security groups](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-groups.html); [AWS VPC — Network ACLs](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html).

#### Day 2. Connecting and isolating networks — 120 min

Module: M13 Cloud networking. Status: teaching material available.

- **Core / Easy:** Firewall; security group; network ACL; segmentation; bastion; SSH; WAF; VPN; DDoS protection.

- **Core / Hard:** Site-to-site VPN; VPC peering; private service access; dedicated private connectivity; defense in depth; network reachability diagnosis.

- **Advanced / Hard:** mTLS; zero-trust network architecture; transit hubs; private DNS.

- **Practice / evidence of learning:** Diagnose why API cannot reach private DB; explain VPN vs private endpoint vs public exposure. Study from diagrams rather than provisioning paid cloud resources.

- **Book reading:** DDIA 8.

- **Resources:** [AWS — What is Amazon VPC?](https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html); [Azure — Virtual Network overview](https://learn.microsoft.com/en-gb/azure/virtual-network/virtual-networks-overview); [Google Cloud — VPC overview](https://docs.cloud.google.com/vpc/docs/overview); [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html); [AWS VPC — Security groups](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-groups.html); [AWS VPC — Network ACLs](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html); [AWS — Site-to-Site VPN](https://docs.aws.amazon.com/vpn/latest/s2svpn/VPC_VPN.html); [AWS PrivateLink — Concepts](https://docs.aws.amazon.com/vpc/latest/privatelink/concepts.html).

#### Day 3. DevOps, testing and CI/CD — 120 min

Module: M15 DevOps. Status: teaching material available.

- **Core / Easy:** DevOps; SDLC; CI; continuous delivery/deployment; pipeline; artifacts; repository; environment; unit/integration/E2E test; GitHub Actions; Jenkins.

- **Core / Hard:** Quality gate; lint/static analysis; automated build and test; secret injection; environment configuration; artifact promotion; deployment approval.

- **Advanced / Hard:** Supply-chain signing; SBOM; reproducible builds.

- **Practice / evidence of learning:** Create a local/GitHub CI workflow for build and unit test; verify failure stops deployment. No cloud credentials in repository.

- **Book reading:** DDIA 1 (operability).

- **Resources:** [GitHub Actions — Quickstart](https://docs.github.com/en/actions/get-started/quickstart); [GitHub Actions — Core concepts](https://docs.github.com/en/actions/get-started/understand-github-actions); [Docker Learn — Get started with Docker containers](https://docs.docker.com/learn/paths/get-started-with-docker-containers/); [GitHub Actions — Secure use reference](https://docs.github.com/en/actions/reference/security/secure-use); [Kubernetes — Deployments](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/).

#### Day 4. Infrastructure and release strategies — 120 min

Module: M15 DevOps. Status: teaching material available.

- **Core / Easy:** Infrastructure as code; Terraform; CloudFormation; declarative vs imperative; configuration management; immutable infrastructure; rollback.

- **Core / Hard:** Rolling/blue-green/canary/recreate; feature flags; database migration strategies; zero-downtime assumptions; GitOps; rollout verification.

- **Advanced / Hard:** Progressive delivery; policy-as-code; state management.

- **Practice / evidence of learning:** Compare two releases; plan expand/contract database migration, canary metric and rollback. Explain why application rollback may not undo database changes.

- **Book reading:** DDIA 4; Xu 1.

- **Resources:** [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html); [Azure Architecture Center — Cloud design patterns](https://learn.microsoft.com/en-us/azure/architecture/patterns); [Kubernetes — Learn Kubernetes Basics](https://kubernetes.io/docs/tutorials/kubernetes-basics/); [GitHub Actions — Core concepts](https://docs.github.com/en/actions/get-started/understand-github-actions); [HashiCorp Terraform — State](https://developer.hashicorp.com/terraform/language/state); [Kubernetes — Deployments](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/); [Kubernetes — Startup, readiness and liveness probes](https://kubernetes.io/docs/concepts/workloads/pods/probes/); [GitHub Actions — Secure use reference](https://docs.github.com/en/actions/reference/security/secure-use).

#### Day 5. Case study: deploy a small full-stack app — 120 min

Module: M15 DevOps + M20 Architecture case studies. Status: teaching material available.

- **Core / Easy:** Environment; frontend host; API runtime; DB; object store; worker; domain.

- **Core / Hard:** Private network decision; deployment pipeline; secrets; health checks; rollback; cloud service equivalents; cost guardrails.

- **Advanced / Hard:** Multi-region deployment; GitOps at team scale.

- **Practice / evidence of learning:** Design a production deployment for Atlas or your knowledge workspace. Include CI, static assets, API and persistent services without requiring paid cloud provisioning.

- **Book reading:** Xu 1; DDIA 1.

- **Resources:** [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html); [Google Cloud — Compare AWS, Azure and Google Cloud services](https://docs.cloud.google.com/docs/get-started/aws-azure-gcp-service-comparison); [GitHub Actions — Quickstart](https://docs.github.com/en/actions/get-started/quickstart); [Azure Architecture Center — Application architecture fundamentals](https://learn.microsoft.com/en-us/azure/architecture/guide/); [AWS PrivateLink — Concepts](https://docs.aws.amazon.com/vpc/latest/privatelink/concepts.html); [GitHub Actions — Secure use reference](https://docs.github.com/en/actions/reference/security/secure-use); [AWS Cost Management — Budgets](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html); [AWS Prescriptive Guidance — Transactional outbox pattern](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html).



### Week 9 — Security

10 hours total. All 5 lessons are visible.

#### Day 1. Identity, authentication and authorization — 120 min

Module: M14 Security. Status: teaching material available.

- **Core / Easy:** IAM; user; group; role; policy; RBAC; MFA; API key; session; token; access/refresh token; JWT; OAuth 2.0; OIDC; SSO.

- **Core / Hard:** Least privilege; object/tenant authorization; service account; workload identity; temporary credentials; secrets separate from source; access review.

- **Advanced / Hard:** ABAC; SAML; OIDC/OAuth flow internals; federation.

- **Practice / evidence of learning:** Design permissions for technicians, administrators and service accounts; test horizontal and vertical unauthorized access in local fixtures.

- **Book reading:** Xu 3 (design constraints); DDIA 12 (responsibility).

- **Resources:** [AWS — IAM overview](https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html); [OWASP — Authorization cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html); [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/); [OWASP API Security Top 10](https://api-security.owasp.org/); [OpenID Connect Core 1.0](https://openid.net/specs/openid-connect-core-1_0.html); [RFC 9700 — OAuth 2.0 security best current practice](https://www.rfc-editor.org/rfc/rfc9700.html); [PostgreSQL 16 — Row security policies](https://www.postgresql.org/docs/16/ddl-rowsecurity.html).

#### Day 2. Protect network traffic, secrets and data — 120 min

Module: M14 Security. Status: teaching material available.

- **Core / Easy:** Encryption at rest/in transit; symmetric/asymmetric encryption; hash; salt; password hashing; KMS; secret manager; secure cookies.

- **Core / Hard:** Certificate trust; secret rotation; key/access separation; private communication; defense in depth; WAF; DDoS; network rules.

- **Advanced / Hard:** mTLS; envelope encryption; certificate rotation; zero trust.

- **Practice / evidence of learning:** Trace TLS and encrypted storage; find a leaked secret in a hypothetical configuration and plan rotation without using real credentials.

- **Book reading:** DDIA 8, 12.

- **Resources:** [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/); [AWS — IAM overview](https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html); [AWS — What is Amazon VPC?](https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html); [MDN — Overview of HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview); [OWASP — Password storage cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html); [OWASP — Transport layer security cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/Transport_Layer_Security_Cheat_Sheet.html); [GitHub Actions — Secure use reference](https://docs.github.com/en/actions/reference/security/secure-use).

#### Day 3. Common web and API vulnerabilities — 120 min

Module: M14 Security. Status: teaching material available.

- **Core / Easy:** OWASP Top 10; broken access control; IDOR; XSS; SQL injection; CSRF; SSRF; CORS; CSP.

- **Core / Hard:** Input validation; parameterized query; output encoding; secure cookie flags; per-resource authorization; safe outbound URLs; dependency scanning.

- **Advanced / Hard:** CSP nonces and security headers; SSRF controls for cloud metadata.

- **Practice / evidence of learning:** Review a synthetic insecure API design; explain safe remediation for IDOR, SQL injection, CSRF and bad CORS. Test only your own local app.

- **Book reading:** DDIA 12 (responsibility).

- **Resources:** [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/); [OWASP API Security Top 10](https://api-security.owasp.org/); [MDN — Cross-Origin Resource Sharing](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS); [OWASP API Security Top 10 course (selected sections)](https://www.youtube.com/watch?v=YYe0FdfdgDU); [OWASP — SQL injection prevention](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html); [OWASP — SSRF prevention](https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html); [OWASP — CSRF prevention](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html); [OWASP — Authorization cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html).

#### Day 4. Enterprise security, privacy and governance — 120 min

Module: M14 Security. Status: teaching material available.

- **Core / Easy:** Threat modelling; attack surface; audit log; vulnerability scan; dependency and supply-chain security; data classification; PII; residency; retention/deletion; GDPR awareness.

- **Core / Hard:** Tenant isolation; row-level security; masking; data minimization; security monitoring; incident response; data deletion flow.

- **Advanced / Hard:** Privacy-by-design assessment; DLP; formal compliance review (not legal training).

- **Practice / evidence of learning:** Trace a tenant data request and design access audit, retention and deletion. Flag policy/legal requirements for professional validation.

- **Book reading:** DDIA 12.

- **Resources:** [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/); [OWASP — Authorization cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html); [AWS — IAM overview](https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html); [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html); [PostgreSQL 16 — Row security policies](https://www.postgresql.org/docs/16/ddl-rowsecurity.html); [OpenAI — Data controls (review actual contract and settings)](https://developers.openai.com/api/docs/guides/your-data).

#### Day 5. Case study: secure multi-tenant ITSM/ERP portal — 120 min

Module: M14 Security + M20 Architecture case studies. Status: teaching material available.

- **Core / Easy:** Tenant; identity; employee roles; permission; audit; sensitive attachments.

- **Core / Hard:** Threat model; tenant data boundary; secure upload; service identity; backup access; abuse protections; incident checklist.

- **Advanced / Hard:** Tenant-specific encryption keys; federated SSO; defense in depth.

- **Practice / evidence of learning:** Draw role boundaries and verify that one customer cannot retrieve another customer's tickets or documents. Explain security controls at browser, API, database and cloud layers.

- **Book reading:** DDIA 12; Xu 3.

- **Resources:** [OWASP — Authorization cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html); [OWASP API Security Top 10](https://api-security.owasp.org/); [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/); [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html); [PostgreSQL 16 — Row security policies](https://www.postgresql.org/docs/16/ddl-rowsecurity.html); [AWS S3 — Presigned URLs](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html); [OWASP — Transport layer security cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/Transport_Layer_Security_Cheat_Sheet.html).



### Week 10 — Reliability & costs + LLM fundamentals

10 hours total. All 5 lessons are visible.

#### Day 1. Observability and incident diagnosis — 120 min

Module: M16 Reliability & costs. Status: teaching material available.

- **Core / Easy:** Monitoring; observability; logs; metrics; traces; structured logs; aggregation; correlation ID; trace ID; span; APM; dashboard; alert; OpenTelemetry; Prometheus; Grafana; ELK.

- **Core / Hard:** RED/USE; golden signals; distributed trace; baseline; alert usefulness; latency/error/saturation evidence.

- **Advanced / Hard:** Sampling; high-cardinality cost; instrumentation strategy.

- **Practice / evidence of learning:** Use a synthetic slow request trace to identify slow DB and queue steps; distinguish cause from symptom. Draft alert with meaningful window.

- **Book reading:** DDIA 1, 8; Xu 1.

- **Resources:** [OpenTelemetry — Observability primer](https://opentelemetry.io/docs/concepts/observability-primer/); [Google SRE — First edition, free online](https://sre.google/sre-book/table-of-contents/); [Google — The Site Reliability Workbook (free online)](https://sre.google/workbook/table-of-contents/); [OpenTelemetry — Signals](https://opentelemetry.io/docs/concepts/signals/); [Google SRE — Monitoring distributed systems](https://sre.google/sre-book/monitoring-distributed-systems/); [Grafana k6 — Load testing types](https://grafana.com/docs/k6/latest/testing-guides/test-types/).

#### Day 2. Reliability, availability and recovery — 120 min

Module: M16 Reliability & costs. Status: teaching material available.

- **Core / Easy:** SRE; availability; redundancy; fault tolerance; SPOF; failover; active-active/passive; SLI/SLO/SLA; error budget; MTTR/MTBF; runbook; incident; postmortem.

- **Core / Hard:** Readiness/health check; RPO/RTO; disaster recovery; business continuity; multi-AZ vs multi-region; restore testing; graceful degradation.

- **Advanced / Hard:** Chaos engineering; error-budget policy; correlated failures.

- **Practice / evidence of learning:** Calculate 99.9% availability budget over 30 days; plan recovery of small API and DB; verify restore rather than assume backup is sufficient.

- **Book reading:** DDIA 1, 5, 8; Xu 1.

- **Resources:** [Google SRE — First edition, free online](https://sre.google/sre-book/table-of-contents/); [Google — The Site Reliability Workbook (free online)](https://sre.google/workbook/table-of-contents/); [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html); [SREcon — Service levels and error budgets](https://www.youtube.com/watch?v=iOoxtpVBQ4I); [Google SRE Workbook — Implementing SLOs](https://sre.google/workbook/implementing-slos/); [Google SRE — Postmortem culture](https://sre.google/sre-book/postmortem-culture/); [PostgreSQL 16 — Point-in-time recovery](https://www.postgresql.org/docs/16/continuous-archiving.html).

#### Day 3. Case study: reliability and cloud cost review — 120 min

Module: M16 Reliability & costs + M20 Architecture case studies. Status: teaching material available.

- **Core / Easy:** FinOps; billing; compute/storage/egress; on-demand; reserved capacity; spot; rightsizing; cost tags; budgets and alerts.

- **Core / Hard:** Cost per request; scaling trade-offs; capacity utilization; cache vs compute; availability objectives; cost anomaly.

- **Advanced / Hard:** Regional pricing differences; commitment trade-offs; workload placement.

- **Practice / evidence of learning:** Draft reliability/cost design for field-service traffic; compare low volume and peak load. Use hypothetical rates and verify real pricing before deployment.

- **Book reading:** Xu 2; DDIA 1.

- **Resources:** [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html); [Google — The Site Reliability Workbook (free online)](https://sre.google/workbook/table-of-contents/); [Google Cloud — Compare AWS, Azure and Google Cloud services](https://docs.cloud.google.com/docs/get-started/aws-azure-gcp-service-comparison); [FinOps Foundation — Framework](https://www.finops.org/framework/); [AWS Cost Management — Budgets](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html); [Google SRE Workbook — Implementing SLOs](https://sre.google/workbook/implementing-slos/).

#### Day 4. LLM fundamentals: model, tokens and inference — 120 min

Module: M17 LLM fundamentals. Status: teaching material available.

- **Core / Easy:** AI vs ML vs deep learning; generative AI; foundation model; LLM; multimodal model; training vs inference; token; tokenization; context window; model provider.

- **Core / Hard:** Transformer and attention intuition; hallucination; temperature/top-p; hosted vs self-hosted; context and output budgets.

- **Advanced / Hard:** Training objectives; transformer internals; sampling math.

- **Practice / evidence of learning:** Compare deterministic software vs model generation; estimate token budgets for a support assistant, inspect output variance and identify why long context can be costly.

- **Book reading:** AIE 1, 2.

- **Resources:** [Chip Huyen — Official AI Engineering companion and resource list](https://github.com/chiphuyen/aie-book/blob/main/resources.md); [Hugging Face — LLM course](https://huggingface.co/learn/llm-course/chapter1/1); [Andrej Karpathy — Intro to large language models](https://www.youtube.com/watch?v=zjkBMFhNj_g); [OpenAI — Latency optimization](https://developers.openai.com/api/docs/guides/latency-optimization); [OpenAI — Data controls (review actual contract and settings)](https://developers.openai.com/api/docs/guides/your-data).

#### Day 5. Build a simple AI API — 120 min

Module: M17 LLM fundamentals. Status: teaching material available.

- **Core / Easy:** System/user prompts; message roles; prompt engineering; structured output; model API; streaming; tool calling preview.

- **Core / Hard:** Schema validation; prompt/model version; context sizing; retries/timeouts; output validation; eval baseline.

- **Advanced / Hard:** Fine-tuning vs prompting; LoRA; quantization (overview); alignment.

- **Practice / evidence of learning:** Design a typed extraction endpoint using a mocked model; reject invalid output and show how to stream safely. Keep all API keys server-side.

- **Book reading:** AIE 2, 3, 5, 7, 9.

- **Resources:** [Chip Huyen — Official AI Engineering companion and resource list](https://github.com/chiphuyen/aie-book/blob/main/resources.md); [Hugging Face — LLM course](https://huggingface.co/learn/llm-course/chapter1/1); [OpenAI — Evaluation best practices](https://developers.openai.com/api/docs/guides/evaluation-best-practices); [OWASP — Top 10 for LLM applications](https://owasp.org/projects/top-10-for-large-language-model-applications); [OpenAI — Structured outputs](https://developers.openai.com/api/docs/guides/structured-outputs); [OpenAI — Function calling](https://developers.openai.com/api/docs/guides/function-calling); [Hugging Face — PEFT documentation](https://huggingface.co/docs/peft/index); [OpenAI — Rate limits](https://developers.openai.com/api/docs/guides/rate-limits).



### Week 11 — RAG & retrieval

10 hours total. All 5 lessons are visible.

#### Day 1. RAG: ingestion and document lifecycle — 120 min

Module: M18 RAG & retrieval. Status: teaching material available.

- **Core / Easy:** Retrieval-augmented generation; source; ingestion; parsing; OCR; chunk; chunk size/overlap; metadata; embedding; dimensions; vector store.

- **Core / Hard:** Document identifiers; incremental ingestion; versioning; deletion; data quality; permissions before retrieval; pipeline status.

- **Advanced / Hard:** Layout-aware parsing; multilingual retrieval; deduplication strategies.

- **Practice / evidence of learning:** Design ingestion from a sample policy document. Track source version and chunk metadata; decide how updates/deletes propagate.

- **Book reading:** AIE 6, 8; DDIA 11.

- **Resources:** [Chip Huyen — Official AI Engineering companion and resource list](https://github.com/chiphuyen/aie-book/blob/main/resources.md); [OpenAI — Retrieval guide](https://developers.openai.com/api/docs/guides/retrieval); [Hugging Face — LLM course](https://huggingface.co/learn/llm-course/chapter1/1); [IBM Technology — What is retrieval-augmented generation?](https://www.youtube.com/watch?v=T-D1OfcDW1M); [AWS S3 — Presigned URLs](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html); [OpenAI — Data controls (review actual contract and settings)](https://developers.openai.com/api/docs/guides/your-data); [Pinecone — Hybrid search](https://docs.pinecone.io/guides/search/hybrid-search).

#### Day 2. Retrieval, indexes and context — 120 min

Module: M18 RAG & retrieval. Status: teaching material available.

- **Core / Easy:** Semantic search; vector similarity; cosine similarity; keyword search; BM25; top-k; metadata filter; context construction.

- **Core / Hard:** Hybrid search; dense vs sparse retrieval; query rewriting; multi-query retrieval; reranking; chunk and context trade-offs; grounding; citations.

- **Advanced / Hard:** ANN; HNSW; retrieval index tuning; score normalization.

- **Practice / evidence of learning:** Compare lexical, dense and hybrid retrieval against the same sample queries. Explain why top-k and similarity score are not guarantees of correctness.

- **Book reading:** AIE 6; DDIA 3.

- **Resources:** [OpenAI — Retrieval guide](https://developers.openai.com/api/docs/guides/retrieval); [Pinecone — Hybrid search](https://docs.pinecone.io/guides/search/hybrid-search); [Chip Huyen — Official AI Engineering companion and resource list](https://github.com/chiphuyen/aie-book/blob/main/resources.md); [PostgreSQL 16 — Indexes](https://www.postgresql.org/docs/16/indexes.html).

#### Day 3. RAG quality, evaluation and debugging — 120 min

Module: M18 RAG & retrieval. Status: teaching material available.

- **Core / Easy:** Hallucination; faithfulness/groundedness; answer relevance; retrieval relevance; golden dataset; human review.

- **Core / Hard:** Retrieval precision/recall at k; labeled documents; offline evaluation; generation evaluation; no-answer behavior; trace injection/ACL failures; regression testing.

- **Advanced / Hard:** MRR; NDCG; LLM-as-judge calibration; online A/B test.

- **Practice / evidence of learning:** Create 10 labelled queries and separate retrieval miss from generation error. Compare configurations and explain limitations of a small test set.

- **Book reading:** AIE 3, 4, 6; DDIA 1.

- **Resources:** [OpenAI — Evaluation best practices](https://developers.openai.com/api/docs/guides/evaluation-best-practices); [Chip Huyen — Official AI Engineering companion and resource list](https://github.com/chiphuyen/aie-book/blob/main/resources.md); [Pinecone — Hybrid search](https://docs.pinecone.io/guides/search/hybrid-search); [LangSmith — Evaluation](https://docs.langchain.com/langsmith/evaluation); [Google SRE — Monitoring distributed systems](https://sre.google/sre-book/monitoring-distributed-systems/).

#### Day 4. RAG architecture, security and operations — 120 min

Module: M18 RAG & retrieval. Status: teaching material available.

- **Core / Easy:** Retrieval service; embeddings API; vector DB; metadata store; source links; refresh job; caching.

- **Core / Hard:** Permission filtering; tenant isolation; freshness; document deletion; PII handling; indirect prompt injection; token budget; timeouts; fallback/no-answer.

- **Advanced / Hard:** Re-index migration; embedding model version compatibility; reranker latency.

- **Practice / evidence of learning:** Trace a RAG failure: stale policy, missing permission filter and long context. Fix each at the correct stage; add a regression check.

- **Book reading:** AIE 5, 6, 9, 10.

- **Resources:** [OWASP — Top 10 for LLM applications](https://owasp.org/projects/top-10-for-large-language-model-applications); [OpenAI — Retrieval guide](https://developers.openai.com/api/docs/guides/retrieval); [Pinecone — Hybrid search](https://docs.pinecone.io/guides/search/hybrid-search); [OpenAI — Evaluation best practices](https://developers.openai.com/api/docs/guides/evaluation-best-practices); [OpenAI — Data controls (review actual contract and settings)](https://developers.openai.com/api/docs/guides/your-data); [OpenAI — Function calling](https://developers.openai.com/api/docs/guides/function-calling); [OpenAI — Rate limits](https://developers.openai.com/api/docs/guides/rate-limits).

#### Day 5. Case study: enterprise knowledge assistant — 120 min

Module: M18 RAG & retrieval + M20 Architecture case studies. Status: teaching material available.

- **Core / Easy:** Upload; indexing; retrieval; model gateway; generated answer; citation.

- **Core / Hard:** Design ingestion and query flows; source provenance; access boundary; retrieval/generation evaluation; cost; latency; injection resistance.

- **Advanced / Hard:** Large-scale indexing, multiple tenants and reranking cost.

- **Practice / evidence of learning:** Design an enterprise PDF Q&A assistant like your knowledge workspace; explain source authorization, update/delete, evidence and no-answer paths.

- **Book reading:** AIE 3, 4, 5, 6, 9, 10; DDIA 1.

- **Resources:** [Chip Huyen — Official AI Engineering companion and resource list](https://github.com/chiphuyen/aie-book/blob/main/resources.md); [OpenAI — Retrieval guide](https://developers.openai.com/api/docs/guides/retrieval); [OpenAI — Evaluation best practices](https://developers.openai.com/api/docs/guides/evaluation-best-practices); [OWASP — Top 10 for LLM applications](https://owasp.org/projects/top-10-for-large-language-model-applications); [AWS Prescriptive Guidance — Transactional outbox pattern](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html); [AWS S3 — Presigned URLs](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html); [OpenAI — Data controls (review actual contract and settings)](https://developers.openai.com/api/docs/guides/your-data); [LangSmith — Evaluation](https://docs.langchain.com/langsmith/evaluation).



### Week 12 — Agents & production AI

10 hours total. All 5 lessons are visible.

#### Day 1. Workflows, agents and tools — 120 min

Module: M19 Agents & production AI. Status: teaching material available.

- **Core / Easy:** Workflow vs agent; intent classifier; router; orchestrator; tool; tool calling; planning/execution; state; graph; state machine; short/long-term memory; conversation history.

- **Core / Hard:** Tool selection; tool schema; deterministic validation; checkpoint; human in the loop; approval; bounded steps; single-agent; LangChain/LangGraph as examples.

- **Advanced / Hard:** ReAct; multi-agent trade-offs; MCP; long-running durable workflow.

- **Practice / evidence of learning:** Design a bounded shopping-planner workflow with tool outputs and explicit review/approval; contrast deterministic steps with model-selected tools.

- **Book reading:** AIE 5, 6, 10.

- **Resources:** [Hugging Face — Agents course](https://huggingface.co/learn/agents-course/en/unit0/introduction); [OpenAI — Agents guide](https://developers.openai.com/api/docs/guides/agents); [Chip Huyen — Official AI Engineering companion and resource list](https://github.com/chiphuyen/aie-book/blob/main/resources.md); [Hugging Face — Welcome to the agents course](https://www.youtube.com/watch?v=iLVyYDbdSmM); [OpenAI — Function calling](https://developers.openai.com/api/docs/guides/function-calling); [LangGraph — Overview](https://docs.langchain.com/oss/python/langgraph/overview); [MCP specification (2025-11-25 edition)](https://modelcontextprotocol.io/specification/2025-11-25).

#### Day 2. Model gateway and inference performance — 120 min

Module: M19 Agents & production AI. Status: teaching material available.

- **Core / Easy:** Model gateway; routing; fallback; retry; timeout; model serving; GPU inference; streaming; TTFT; tokens/sec; RPM/TPM; token budget.

- **Core / Hard:** Prompt/semantic caching; request/batch sizing; dynamic batching; token and cost estimation; latency budget; circuit breaker; model selection.

- **Advanced / Hard:** KV cache; quantization; speculative decoding; self-hosting capacity.

- **Practice / evidence of learning:** Calculate hypothetical per-request cost, diagnose high TTFT vs low token throughput, plan fallback and budget cap.

- **Book reading:** AIE 2, 9, 10.

- **Resources:** [Chip Huyen — Official AI Engineering companion and resource list](https://github.com/chiphuyen/aie-book/blob/main/resources.md); [Hugging Face — LLM course](https://huggingface.co/learn/llm-course/chapter1/1); [OpenAI — Agents guide](https://developers.openai.com/api/docs/guides/agents); [OpenAI — Evaluation best practices](https://developers.openai.com/api/docs/guides/evaluation-best-practices); [OpenAI — Prompt caching](https://developers.openai.com/api/docs/guides/prompt-caching); [OpenAI — Latency optimization](https://developers.openai.com/api/docs/guides/latency-optimization); [OpenAI — Rate limits](https://developers.openai.com/api/docs/guides/rate-limits); [FinOps Foundation — Framework](https://www.finops.org/framework/).

#### Day 3. AI security and guardrails — 120 min

Module: M19 Agents & production AI. Status: teaching material available.

- **Core / Easy:** Guardrail; input/output validation; moderation; prompt injection; jailbreak; PII redaction; tool permission; sandbox; exfiltration risk.

- **Core / Hard:** Direct/indirect injection; untrusted tool and RAG content; least privilege; allowlist; safe error; approval for side effects; tenant isolation; deterministic policy.

- **Advanced / Hard:** Adversarial testing; model attack taxonomy; policy execution boundary.

- **Practice / evidence of learning:** Test synthetic malicious document text against tool-use policy. Prevent tool calls that expose private data or mutate state without approval.

- **Book reading:** AIE 5, 6, 10.

- **Resources:** [OWASP — Top 10 for LLM applications](https://owasp.org/projects/top-10-for-large-language-model-applications); [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/); [OWASP — Authorization cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html); [OpenAI — Agents guide](https://developers.openai.com/api/docs/guides/agents); [OpenAI — Function calling](https://developers.openai.com/api/docs/guides/function-calling); [OpenAI — Data controls (review actual contract and settings)](https://developers.openai.com/api/docs/guides/your-data).

#### Day 4. AI evaluation and LLMOps — 120 min

Module: M19 Agents & production AI. Status: teaching material available.

- **Core / Easy:** Golden dataset; hallucination; relevance; groundedness; model/prompt version; trace; latency; cost; drift; MLOps/LLMOps.

- **Core / Hard:** Offline/online eval; human review; LLM-as-judge; bias checks; regression; agent trajectory; tool-call accuracy; A/B rollout; trace-based diagnosis; LangSmith as example.

- **Advanced / Hard:** Judge agreement/calibration; adversarial eval; continuous eval; model/data drift analysis.

- **Practice / evidence of learning:** Create agent regression cases (correct tool, invalid input, no permission, timeouts). Evaluate model result and deterministic workflow behavior separately.

- **Book reading:** AIE 3, 4, 8, 10.

- **Resources:** [OpenAI — Evaluation best practices](https://developers.openai.com/api/docs/guides/evaluation-best-practices); [Chip Huyen — Official AI Engineering companion and resource list](https://github.com/chiphuyen/aie-book/blob/main/resources.md); [OpenTelemetry — Observability primer](https://opentelemetry.io/docs/concepts/observability-primer/); [OWASP — Top 10 for LLM applications](https://owasp.org/projects/top-10-for-large-language-model-applications); [LangSmith — Evaluation](https://docs.langchain.com/langsmith/evaluation); [OpenTelemetry — Signals](https://opentelemetry.io/docs/concepts/signals/); [OpenAI — Structured outputs](https://developers.openai.com/api/docs/guides/structured-outputs).

#### Day 5. Production AI architecture and release readiness — 120 min

Module: M19 Agents & production AI. Status: teaching material available.

- **Core / Easy:** Ingestion workers; prompt registry; evaluation pipeline; monitoring; fallback; provider quota; feedback loop.

- **Core / Hard:** Route models by task; human review; observability; cost controls; release gate; fine-tuning decision; incident response; data retention.

- **Advanced / Hard:** LoRA/PEFT overview; data annotation/synthesis; GPU capacity tuning; advanced multi-agent patterns.

- **Practice / evidence of learning:** Design production Bonwise extraction/agent pipeline. Show upload→extract→validate→review→commit; fail safely and compare RAG, prompt engineering and fine-tuning.

- **Book reading:** AIE 7, 8, 9, 10; DDIA 1.

- **Resources:** [Chip Huyen — Official AI Engineering companion and resource list](https://github.com/chiphuyen/aie-book/blob/main/resources.md); [OpenAI — Evaluation best practices](https://developers.openai.com/api/docs/guides/evaluation-best-practices); [OWASP — Top 10 for LLM applications](https://owasp.org/projects/top-10-for-large-language-model-applications); [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html); [OpenAI — Structured outputs](https://developers.openai.com/api/docs/guides/structured-outputs); [Hugging Face — PEFT documentation](https://huggingface.co/docs/peft/index); [LangGraph — Overview](https://docs.langchain.com/oss/python/langgraph/overview); [OpenAI — Data controls (review actual contract and settings)](https://developers.openai.com/api/docs/guides/your-data); [AWS Cost Management — Budgets](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html).



### Week 13 — System design interviews

10 hours total. All 5 lessons are visible.

#### Day 1. Interview method and compact designs — 120 min

Module: M21 System design interviews. Status: teaching material available.

- **Core / Easy:** Requirements clarification; assumptions; scope; constraints; estimates; HLD; API; data model; bottleneck; trade-off.

- **Core / Hard:** 45–60 minute structured design; read/write estimate; URL shortener; Pastebin; signed file upload; rate limiter.

- **Advanced / Hard:** Distributed IDs; hot links; object storage abuse controls.

- **Practice / evidence of learning:** Timed design one small system; explain decisions aloud. Score assumptions, API/data, flow, evidence of scaling/security and trade-offs.

- **Book reading:** Xu 2, 3, 4, 7, 8, 15.

- **Resources:** [ByteByteGo — Step-by-step system design interview guide](https://blog.bytebytego.com/p/ep46-step-by-step-guide-on-system); [Microsoft Learn — Web API design best practices](https://learn.microsoft.com/en-sg/azure/architecture/best-practices/api-design); [ByteByteGo video channel (select the current design topic)](https://www.youtube.com/channel/UCZgt6AzoyjslHTC9dz0UoTw); [AWS S3 — Presigned URLs](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html); [Redis — Rate limiting tutorial](https://redis.io/tutorials/howtos/ratelimiting/).

#### Day 2. Full-stack design interview scenarios — 120 min

Module: M21 System design interviews. Status: teaching material available.

- **Core / Easy:** Checkout; search autocomplete; ticket booking; news feed; chat; notifications; job scheduler.

- **Core / Hard:** Distributed cache; concurrency; fan-out; presence; ordering; peak capacity; queue retries; data consistency; search latency.

- **Advanced / Hard:** Crawler; video delivery and transcoding; large-scale file sync.

- **Practice / evidence of learning:** Choose two systems and explain how requirements change the architecture; compare a design with simpler alternative and discuss recovery.

- **Book reading:** Xu 5, 6, 9–15; DDIA 5–9, 11.

- **Resources:** [ByteByteGo — Step-by-step system design interview guide](https://blog.bytebytego.com/p/ep46-step-by-step-guide-on-system); [Azure Architecture Center — Cloud design patterns](https://learn.microsoft.com/en-us/azure/architecture/patterns); [MIT 6.5840 — Distributed Systems (open course material, advanced)](https://pdos.csail.mit.edu/6.5840/); [ByteByteGo video channel (select the current design topic)](https://www.youtube.com/channel/UCZgt6AzoyjslHTC9dz0UoTw); [AWS Prescriptive Guidance — Transactional outbox pattern](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html); [PostgreSQL 16 — Transaction isolation](https://www.postgresql.org/docs/16/transaction-iso.html); [Kubernetes — Services](https://kubernetes.io/docs/concepts/services-networking/service/).

#### Day 3. Enterprise and cloud interview scenarios — 120 min

Module: M21 System design interviews. Status: teaching material available.

- **Core / Easy:** Field service; offline sync; ITSM; ERP; deployment; cloud equivalents.

- **Core / Hard:** Multi-tenant access; routing; VPN vs endpoint; service boundaries; CI/CD; observability; recovery; cost; privacy constraints.

- **Advanced / Hard:** Multi-region architecture; complex integration patterns.

- **Practice / evidence of learning:** Timed design: offline technician or secure service portal. Include architecture and failure diagrams, then justify cloud choices independently of brand.

- **Book reading:** Xu 1, 3; DDIA 7–9; Google SRE.

- **Resources:** [Google Cloud — Compare AWS, Azure and Google Cloud services](https://docs.cloud.google.com/docs/get-started/aws-azure-gcp-service-comparison); [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html); [Google — The Site Reliability Workbook (free online)](https://sre.google/workbook/table-of-contents/); [Azure Architecture Center — Cloud design patterns](https://learn.microsoft.com/en-us/azure/architecture/patterns); [AWS PrivateLink — Concepts](https://docs.aws.amazon.com/vpc/latest/privatelink/concepts.html); [GitHub Actions — Secure use reference](https://docs.github.com/en/actions/reference/security/secure-use); [Google SRE Workbook — Implementing SLOs](https://sre.google/workbook/implementing-slos/).

#### Day 4. AI system design interviews — 120 min

Module: M21 System design interviews. Status: teaching material available.

- **Core / Easy:** Chatbot with history; PDF Q&A; RAG pipeline; extraction; agent; gateway; eval platform.

- **Core / Hard:** Design enterprise RAG; debug retrieval drop; token/latency/cost; chunking/search/rerank; hallucination; prompt injection; tool permissions; agent failure; regression.

- **Advanced / Hard:** Embedding migration; multi-tenant agent platform; model serving.

- **Practice / evidence of learning:** Design a secure grounded AI assistant and debug two failed runs; separate retrieval, generation and orchestration evidence.

- **Book reading:** AIE 3–6, 9–10.

- **Resources:** [Chip Huyen — Official AI Engineering companion and resource list](https://github.com/chiphuyen/aie-book/blob/main/resources.md); [OpenAI — Retrieval guide](https://developers.openai.com/api/docs/guides/retrieval); [OpenAI — Evaluation best practices](https://developers.openai.com/api/docs/guides/evaluation-best-practices); [OWASP — Top 10 for LLM applications](https://owasp.org/projects/top-10-for-large-language-model-applications); [Hugging Face — Agents course](https://huggingface.co/learn/agents-course/en/unit0/introduction); [OpenAI — Structured outputs](https://developers.openai.com/api/docs/guides/structured-outputs); [OpenAI — Function calling](https://developers.openai.com/api/docs/guides/function-calling); [OpenAI — Data controls (review actual contract and settings)](https://developers.openai.com/api/docs/guides/your-data); [LangSmith — Evaluation](https://docs.langchain.com/langsmith/evaluation).

#### Day 5. Final assessment and next learning plan — 120 min

Module: M21 System design interviews. Status: teaching material available.

- **Core / Easy:** Review requirements, APIs, data, network and infrastructure.

- **Core / Hard:** One complete timed mock interview; explain system architecture, capacity, scale, data consistency, failure modes, security, cost and testing; written/audio self-assessment.

- **Advanced / Hard:** Select two advanced weak areas for deeper study.

- **Practice / evidence of learning:** Record a 45–60 minute explanation of a chosen system, compare with rubric and identify next steps. Revisit weak lessons without locking access.

- **Book reading:** Xu 3, 16; DDIA 12; AIE 10.

- **Resources:** [ByteByteGo — Step-by-step system design interview guide](https://blog.bytebytego.com/p/ep46-step-by-step-guide-on-system); [Google — The Site Reliability Workbook (free online)](https://sre.google/workbook/table-of-contents/); [OpenAI — Evaluation best practices](https://developers.openai.com/api/docs/guides/evaluation-best-practices); [Azure Architecture Center — Cloud design patterns](https://learn.microsoft.com/en-us/azure/architecture/patterns); [Google SRE Workbook — Implementing SLOs](https://sre.google/workbook/implementing-slos/); [OWASP — Authorization cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html).



## Cloud-provider translation

Teach the concept first, then compare services. These are examples of analogous roles, not identical features or a substitute for provider docs. Use the [official Google Cloud service comparison](https://docs.cloud.google.com/docs/get-started/aws-azure-gcp-service-comparison) to check updated names and coverage.

| Concept | AWS | Azure | Google Cloud |
|---|---|---|---|
| Virtual machine | EC2 | Azure Virtual Machines | Compute Engine |
| Managed Kubernetes | EKS | AKS | GKE |
| Functions | Lambda | Azure Functions | Cloud Run functions |
| Managed container hosting | ECS/Fargate / App Runner where available | Container Apps | Cloud Run |
| Virtual network | VPC | Virtual Network | VPC |
| DNS | Route 53 | Azure DNS | Cloud DNS |
| Load balancer | Elastic Load Balancing | Azure Load Balancer / Application Gateway | Cloud Load Balancing |
| Object storage | S3 | Blob Storage | Cloud Storage |
| Managed PostgreSQL | RDS for PostgreSQL | Azure Database for PostgreSQL | Cloud SQL for PostgreSQL |
| Cache | ElastiCache | Azure Managed Redis | Memorystore |
| Messaging | SQS / SNS | Service Bus / Event Grid | Pub/Sub / Cloud Tasks |
| Identity and access | IAM | Microsoft Entra ID / Azure RBAC | Cloud IAM |
| Key and secret management | KMS / Secrets Manager | Key Vault | Cloud KMS / Secret Manager |
| Monitoring | CloudWatch | Azure Monitor | Cloud Monitoring / Cloud Logging |
| AI model platform | Amazon Bedrock | Microsoft Foundry | Google Cloud AI model/agent platform (check official comparison for current service names) |



## Completion and assessment method

Every delivered module should have an overview, daily lessons with topic diagrams, visual explorer, lab, short quiz, mock interview, in-lesson resources and a module notebook. For a first production-quality release, target one accurate simulation, two substantial labs, a short quiz and a weekly assessment before expanding quantities. Mark complete only after explaining the flow and completing the core practice. Suggested rubric: clear requirements (20%), coherent architecture/data flow (25%), correct concepts (25%), evidence and failure diagnosis (20%), trade-offs (10%). AI evaluation is formative and not a substitute for a human expert. Written and recorded answers should be supported when configured.

## Priority route for an interview before the course is finished

Use Week 1 for the design method, Week 2 for APIs/authentication, Week 4 for DB/index/transactions, Week 5 for scaling/cache, Week 7 for queues and consistency, Week 8 for cloud networking/DevOps, Week 9 for security, and Weeks 10–12 for SRE, LLM/RAG/agents. Every week is available; use the linked reference material and lesson views directly without a completion gate. Week 13 collects mock scenarios.

## Resource catalog (by reference ID)

The same catalog is attached to each relevant lesson in the application. Video links are supplemental; official documentation determines current behavior. No copies of books, videos or third-party diagrams are distributed.

- **WEB — Document:** [MDN — How the web works](https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works)

- **HTTP — Document:** [MDN — Overview of HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview)

- **DNS — Article:** [Cloudflare Learning Center — DNS](https://www.cloudflare.com/learning/dns/what-is-dns/)

- **NETBOOK — Book:** [Ilya Grigorik — High Performance Browser Networking (free online)](https://hpbn.co/)

- **CDN — Article:** [Cloudflare Learning Center — CDN](https://www.cloudflare.com/learning/cdn/what-is-a-cdn/)

- **LB — Article:** [Cloudflare Learning Center — Load balancing](https://www.cloudflare.com/learning/performance/what-is-load-balancing/)

- **SSE — Document:** [MDN — Using server-sent events](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events)

- **WS — Document:** [MDN — WebSocket API](https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API)

- **CACHE — Document:** [MDN — HTTP caching](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching)

- **DESIGN — Article:** [ByteByteGo — Step-by-step system design interview guide](https://blog.bytebytego.com/p/ep46-step-by-step-guide-on-system)

- **ARCH — Document:** [Azure Architecture Center — Cloud design patterns](https://learn.microsoft.com/en-us/azure/architecture/patterns)

- **ARCHGUIDE — Document:** [Azure Architecture Center — Application architecture fundamentals](https://learn.microsoft.com/en-us/azure/architecture/guide/)

- **REST — Document:** [Microsoft Learn — Web API design best practices](https://learn.microsoft.com/en-sg/azure/architecture/best-practices/api-design)

- **APISEC — Document:** [OWASP API Security Top 10](https://api-security.owasp.org/)

- **APIIMPL — Document:** [Microsoft Learn — Web API implementation best practices](https://learn.microsoft.com/azure/architecture/best-practices/api-implementation)

- **IDEM — Document:** [Stripe — Idempotent requests (provider-specific example)](https://docs.stripe.com/api/idempotent_requests)

- **WEBHOOK — Document:** [Stripe — Webhook endpoints and signature verification](https://docs.stripe.com/webhooks/signature)

- **CORS — Document:** [MDN — Cross-Origin Resource Sharing](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS)

- **AUTH — Document:** [OWASP — Authorization cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html)

- **STATE — Document:** [React — Managing state](https://react.dev/learn/managing-state)

- **VITALS — Article:** [web.dev — Web Vitals](https://web.dev/articles/vitals)

- **AZLEARN — Course:** [Microsoft Learn — Describe cloud concepts (free reading)](https://learn.microsoft.com/en-us/training/paths/microsoft-azure-fundamentals-describe-cloud-concepts/)

- **AWSLEARN — Course:** [AWS — Cloud Practitioner training catalog (free digital and paid options)](https://aws.amazon.com/training/course-descriptions/cloud-practitioner-essentials/)

- **GCLEARN — Document:** [Google Cloud — Get started](https://docs.cloud.google.com/docs/get-started)

- **CLOUDMAP — Document:** [Google Cloud — Compare AWS, Azure and Google Cloud services](https://docs.cloud.google.com/docs/get-started/aws-azure-gcp-service-comparison)

- **WA — Document:** [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html)

- **DOCKER — Course:** [Docker Learn — Get started with Docker containers](https://docs.docker.com/learn/paths/get-started-with-docker-containers/)

- **COMPOSE — Document:** [Docker — Compose documentation](https://docs.docker.com/compose/)

- **KUBE — Course:** [Kubernetes — Learn Kubernetes Basics](https://kubernetes.io/docs/tutorials/kubernetes-basics/)

- **PG — Course:** [PostgreSQL — Official tutorial (select your installed version)](https://www.postgresql.org/docs/current/tutorial.html)

- **INDEX — Document:** [PostgreSQL — Index types](https://www.postgresql.org/docs/current/indexes-types.html)

- **EXPLAIN — Document:** [PostgreSQL — Using EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html)

- **TX — Document:** [PostgreSQL — Transactions tutorial](https://www.postgresql.org/docs/current/tutorial-transactions.html)

- **S3 — Document:** [AWS — Amazon S3 overview](https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html)

- **REDIS — Document:** [Redis — Key eviction](https://redis.io/docs/latest/develop/reference/eviction/)

- **KAFKA — Document:** [Apache Kafka — Introduction](https://kafka.apache.org/intro/)

- **MIT — Course:** [MIT 6.5840 — Distributed Systems (open course material, advanced)](https://pdos.csail.mit.edu/6.5840/)

- **RAFT — Article:** [Raft — Consensus algorithm and paper](https://raft.github.io/)

- **UDS — Book:** [Roberto Vitillo — Understanding Distributed Systems (author site; book purchase may be needed)](https://understandingdistributed.systems/)

- **DDIA2 — Book:** [Designing Data-Intensive Applications, second edition (publisher; separate from supplied edition)](https://www.oreilly.com/library/view/designing-data-intensive-applications/9781098119058/)

- **VPC — Document:** [AWS — What is Amazon VPC?](https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html)

- **VPCBASE — Document:** [AWS — VPC basics](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html)

- **AZVNET — Document:** [Azure — Virtual Network overview](https://learn.microsoft.com/en-gb/azure/virtual-network/virtual-networks-overview)

- **GCVPC — Document:** [Google Cloud — VPC overview](https://docs.cloud.google.com/vpc/docs/overview)

- **GHA — Course:** [GitHub Actions — Quickstart](https://docs.github.com/en/actions/get-started/quickstart)

- **GHACON — Document:** [GitHub Actions — Core concepts](https://docs.github.com/en/actions/get-started/understand-github-actions)

- **OTEL — Document:** [OpenTelemetry — Observability primer](https://opentelemetry.io/docs/concepts/observability-primer/)

- **OWASP — Document:** [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/)

- **IAM — Document:** [AWS — IAM overview](https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html)

- **SRE — Book:** [Google SRE — First edition, free online](https://sre.google/sre-book/table-of-contents/)

- **SREW — Book:** [Google — The Site Reliability Workbook (free online)](https://sre.google/workbook/table-of-contents/)

- **IDB — Document:** [MDN — IndexedDB](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API)

- **SW — Document:** [MDN — Service workers](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API)

- **AIE — Article:** [Chip Huyen — Official AI Engineering companion and resource list](https://github.com/chiphuyen/aie-book/blob/main/resources.md)

- **HFLLM — Course:** [Hugging Face — LLM course](https://huggingface.co/learn/llm-course/chapter1/1)

- **HFAGENT — Course:** [Hugging Face — Agents course](https://huggingface.co/learn/agents-course/en/unit0/introduction)

- **RETR — Document:** [OpenAI — Retrieval guide](https://developers.openai.com/api/docs/guides/retrieval)

- **PINE — Document:** [Pinecone — Hybrid search](https://docs.pinecone.io/guides/search/hybrid-search)

- **EVAL — Document:** [OpenAI — Evaluation best practices](https://developers.openai.com/api/docs/guides/evaluation-best-practices)

- **AGENT — Document:** [OpenAI — Agents guide](https://developers.openai.com/api/docs/guides/agents)

- **AISEC — Document:** [OWASP — Top 10 for LLM applications](https://owasp.org/projects/top-10-for-large-language-model-applications)

- **V01 — Video:** [What happens when you type a URL into your browser? (ByteByteGo)](https://www.youtube.com/watch?v=AlkDbnbv7dk)

- **V02 — Video:** [REST API pros and cons (Hussein Nasser)](https://www.youtube.com/watch?v=M3XQ6yEC51Q)

- **V03 — Video:** [Docker tutorial for beginners (TechWorld with Nana; use selected sections)](https://www.youtube.com/watch?v=3c-iBn73dDE)

- **V04 — Video:** [Kubernetes tutorial for beginners (TechWorld with Nana; use selected sections)](https://www.youtube.com/watch?v=X48VuDVv0do)

- **V05 — Video:** [Database indexing (Hussein Nasser)](https://www.youtube.com/watch?v=YirvKh1jP9k)

- **V06 — Video:** [B-tree versus B+ tree (Hussein Nasser, advanced)](https://www.youtube.com/watch?v=a1Z40OC553Y)

- **V07 — Video:** [Cache systems every developer should know](https://www.youtube.com/watch?v=dGAgxozNWFE)

- **V08 — Video:** [Rate limiter system design: token bucket, leaky bucket and scaling](https://www.youtube.com/watch?v=YXkOdWBwqaA)

- **V09 — Video:** [MIT distributed systems — Fault tolerance: Raft (1), advanced](https://www.youtube.com/watch?v=64Zp3tzNbpE)

- **V10 — Video:** [Create a custom VPC on AWS (watch, no paid resources necessary)](https://www.youtube.com/watch?v=AKQ7FdEuWz4)

- **V11 — Video:** [OWASP API Security Top 10 course (selected sections)](https://www.youtube.com/watch?v=YYe0FdfdgDU)

- **V12 — Video:** [SREcon — Service levels and error budgets](https://www.youtube.com/watch?v=iOoxtpVBQ4I)

- **V13 — Video:** [Andrej Karpathy — Intro to large language models](https://www.youtube.com/watch?v=zjkBMFhNj_g)

- **V14 — Video:** [IBM Technology — What is retrieval-augmented generation?](https://www.youtube.com/watch?v=T-D1OfcDW1M)

- **V15 — Video:** [Hugging Face — Welcome to the agents course](https://www.youtube.com/watch?v=iLVyYDbdSmM)

- **BBG — Video:** [ByteByteGo video channel (select the current design topic)](https://www.youtube.com/channel/UCZgt6AzoyjslHTC9dz0UoTw)

- **HN — Video:** [Hussein Nasser video channel (supplemental backend engineering)](https://www.youtube.com/channel/UC_ML5xP23TOWKUcc-oAE_Eg)
