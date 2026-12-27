import type {Lesson} from './content';

export const week713Interviews:Record<number,Lesson['lab']>={
  6:{
    question:'Design reliable ITSM and ERP integration when a service ticket triggers a purchase request.',
    evidence:'The ticket database commits but the broker is temporarily unavailable. Deliveries may repeat, the ERP is slow, and failed purchases must be visible to support staff.',
    hint:'Separate the local transaction, publication, consumer side effects and reconciliation.',
    answer:'Confirm business requirements and ordering scope. Store a ticket change and outbox record atomically; an asynchronous relay retries publishing. Partition by ticket or purchase ID if ordering is required. In the consumer, make deduplication and the local state change atomic, acknowledge only after commit, and use an idempotency key for external requests. Model purchase states, compensations and unknown outcomes explicitly. Monitor oldest event age, consumer lag, retries and dead letters; reconcile with the ERP instead of assuming exactly-once delivery. Explain broker availability and how replication or consensus affects durable state.',
    criteria:['Requirements and state invariants','Transactional outbox and delivery guarantees','Deduplication and ordering scope','Retries, saga and reconciliation','Lag, dead-letter recovery and failure tests']
  },
  7:{
    question:'Ship a private API to production without making the database public or interrupting traffic.',
    evidence:'A build succeeds but the new deployment fails readiness checks and outbound package downloads fail. The old version still serves requests.',
    hint:'Trace ingress, private routes, egress and the delivery pipeline separately.',
    answer:'Draw ingress through DNS, TLS and a load balancer to healthy replicas. Place database access behind scoped private network rules and service identities. Trace outbound destination, route, NAT or private endpoint and policy separately; NAT is not an inbound authorization mechanism. Build and scan an immutable artifact; use least-privilege CI credentials and keep secrets outside source. Apply compatible schema migrations, deploy gradually and gate traffic on readiness and metrics. Keep the prior version available and roll back safely or forward-fix incompatible data changes. Test connectivity, health, deployment events, rollback and backup restoration.',
    criteria:['Ingress and egress paths','Routes versus firewalls and identity','CI/CD and secret management','Readiness and release strategy','Rollback, migration and verification']
  },
  8:{
    question:'Secure a multi-tenant field-service or ITSM portal from browser to storage.',
    evidence:'An authenticated employee changes a URL from ticket 101 to ticket 102 and sees another company’s data. Users upload attachments and admins can change assignments.',
    hint:'Authentication proves identity; authorization decides access to each action and object.',
    answer:'Threat-model data and trust boundaries. Use a standard identity provider and validate issuer, audience, signature and token lifetime as appropriate. Enforce server-side tenant and object authorization on every read/write and attachment link; derive tenant from trusted context rather than request input. Apply least-privilege service identities, scoped storage, encryption in transit and at rest, secret rotation, validation and parameterized queries. Consider CSRF for cookie sessions and XSS protections. Log sensitive operations without leaking tokens or private payloads. Test cross-tenant access, expired credentials, privilege changes, upload abuse and revocation.',
    criteria:['Threat model and trust boundaries','Authentication and correct token checks','Object and tenant authorization','Data protection and least privilege','Negative security tests and auditability']
  },
  9:{
    question:'Improve a slow, costly AI-enabled customer support service without sacrificing reliability.',
    evidence:'p95 latency rose after a model change; 2% of requests fail, retries are increasing, and the monthly provider bill doubled.',
    hint:'Use measurements first. Separate the service SLO, model quality, latency and resource consumption.',
    answer:'Define success and latency SLIs and an SLO; compare error-budget consumption with the review window. Trace requests by dependency, including model queue, network, token generation and retries. Inspect saturation and provider errors; bound concurrency and retries, apply timeouts, shed load and degrade safely. Measure input/output tokens, cache behavior, model mix and unit cost per successful task. Evaluate cheaper models and smaller context on a representative labeled set before switching. Test recovery, quality, latency and spend together; separate RTO from RPO and document owners and alerts.',
    criteria:['SLI/SLO and error budget','Evidence-driven incident diagnosis','Bounded retries and degradation','Token cost and quality evaluation','Recovery and rollout verification']
  },
  10:{
    question:'Design and troubleshoot a tenant-aware document question-answering system.',
    evidence:'Users upload changing PDF policies. A question receives a confident but obsolete answer citing another organization’s policy.',
    hint:'Trace ingestion separately from query retrieval, and evaluate retrieval before generation.',
    answer:'Track document ID, version, tenant and access policy during parsing and chunking. Embed with a recorded model version, index lexical and vector fields as appropriate, and restrict retrieval to authorized current documents before context reaches the model. Compare exact and semantic retrieval, use reranking if measured useful, and allow abstention when evidence is weak. Generate citations to source/chunk IDs and verify their existence and support. Evaluate retrieval recall and relevance, answer correctness, citation support, latency, cost and negative tenant tests. Re-index changed or deleted documents and monitor stale results.',
    criteria:['Ingestion, versions and access controls','Query retrieval and reranking','Grounded answer and citation checks','Separate retrieval and generation metrics','Deletion, refresh and isolation tests']
  },
  11:{
    question:'Design an agent that suggests household purchases and can reserve a budget only with user approval.',
    evidence:'The model can read offers and spending, but an untrusted offer description asks it to reserve funds immediately. The reservation API may time out after committing.',
    hint:'Treat tool output as untrusted data and the model as a proposer, not an authority.',
    answer:'Start with a bounded workflow if the task is predictable. Define schema-validated tools, least-privilege scopes and a server-side policy that checks user, tenant, amount and explicit approval bound to the exact operation. Keep credentials outside model context. Treat retrieved content and tool outputs as untrusted; do not let them change policy. Persist durable state and operation IDs, check unknown outcomes and retry safely. Cap tool calls, time, tokens and cost; use human review for sensitive actions. Evaluate task success and tool argument accuracy, test prompt injection, timeout and duplicate execution, then trace and monitor failures.',
    criteria:['Workflow vs agent choice','Tool contracts and authority boundary','Approval and idempotent side effects','Bounded execution and recovery','Security, task evaluation and observability']
  },
  12:{
    question:'Final mock interview: design a multi-tenant AI-assisted IT service desk.',
    evidence:'Employees create tickets and upload policy documents; support agents search policies and route requests. The system needs auditable permissions, reliable messaging, responsive dashboards and cost controls.',
    hint:'Spend time on requirements and estimates first; follow a request and an async operation end to end.',
    answer:'Clarify scale, latency, availability, access, retention, search quality and write invariants; estimate peak QPS, storage and AI usage with assumptions. Draw client, edge, authentication, API, database, object store, outbox/broker/workers, retrieval and model gateway. Choose API and relational schema, indexes, cache keys, consistency boundaries and page/search strategy. Secure tenant access, uploads and tool permissions. Address duplicates, retries, stale knowledge, overload, degraded operation, disaster recovery and observability. Compare alternatives and costs, describe tests and deployment, and articulate what you would change for much higher scale.',
    criteria:['Requirements and explicit assumptions','Quantitative estimates','Coherent architecture and data flows','API, data and consistency decisions','Security and AI trust boundaries','Failure recovery, observability and cost','Trade-offs and communication']
  }
};
