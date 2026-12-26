import type {Lesson} from './content';
import {syllabus} from './syllabus';

export const week2Lessons:Lesson[] = [
  {
    "title": "Day 1 · Frontend and backend architecture",
    "intro": "Why does a public catalogue benefit from a different frontend architecture than a private dashboard? A webpage is not simply 'the frontend': where and when HTML is generated affects loading, server workload, cacheability and interactivity. Follow a field-service screen from navigation to the first real user interaction.",
    "sections": [
      {
        "title": "Rendering strategies",
        "body": "CSR renders in the browser after JavaScript loads; SSR renders HTML per request on a server; SSG produces HTML at build time. Hydration attaches client behavior to server-rendered HTML. A public product page may benefit from SSR or SSG, while a private dashboard can use CSR. SSR adds server work and does not automatically make interaction fast.",
        "flow": [
          "Request",
          "HTML or app shell",
          "Hydration / render",
          "Interaction"
        ]
      },
      {
        "title": "State management",
        "body": "Local state belongs to a component, shared client state coordinates UI, and server state represents remote data. Angular Signals or React state can hold local values; a shared store is useful when many components coordinate. Avoid copying server data into multiple stores without a synchronization strategy. Cache remote data with a freshness policy and invalidate after mutations.",
        "flow": [
          "UI event",
          "State update",
          "Render",
          "API cache refresh"
        ]
      },
      {
        "title": "Browser caching and performance",
        "body": "Cache-Control controls reuse; ETag enables conditional requests and a 304 response when unchanged. Never publicly cache private account data. Core Web Vitals measure loading (LCP), responsiveness (INP) and visual stability (CLS). Investigate slow images, long JavaScript tasks and missing image dimensions respectively. Measure actual users as well as lab tests.",
        "flow": [
          "Network",
          "Render",
          "Interaction",
          "Measure"
        ]
      },
      {
        "title": "Advanced: micro-frontends",
        "body": "Micro-frontends split frontend ownership into independently delivered parts. They can help autonomous teams but introduce integration, dependency and accessibility complexity. Prefer a modular frontend until team boundaries justify independent delivery.",
        "flow": [
          "Shell",
          "Feature A",
          "Feature B"
        ]
      },
      {
        "title": "Choose rendering around the user journey",
        "body": "A public product detail page needs useful content when a user arrives from a link and may benefit from prebuilt HTML or rendering on the server. An authenticated technician's dashboard can wait for an API after the app shell loads; the dashboard must never reuse another technician's data. SSR requires the server to render on requests; SSG rebuilds HTML on a schedule or deployment; CSR executes rendering logic in the browser. Frameworks may mix strategies on different routes. Hydration connects the client JavaScript to already-rendered markup. Measure actual performance; the choice does not automatically solve slow queries or JavaScript execution.",
        "flow": [
          "Public product page → SSR/SSG candidate",
          "Private dashboard → authenticated UI",
          "API fetch",
          "Render and interact"
        ]
      },
      {
        "title": "Worked example: stale data after editing a work order",
        "body": "On save, the UI posts the change and receives 200. The list still shows the old status. Check the mutation response and fetch the record again. If the API returns the new data but the UI shows the old data, inspect state/cache invalidation or optimistic-update rollback. If the API returns stale data, investigate server caching or replica lag. Cache-Control: private prevents shared caches from storing private responses; no-store is appropriate when storage is unacceptable. ETag is a validator checked on a conditional request; a 304 means reuse the cached representation. Lazy loading and code splitting reduce initial resources but too many request waterfalls can hurt speed.",
        "flow": [
          "Save mutation",
          "Check HTTP result",
          "Refetch",
          "Inspect UI state vs backend data",
          "Verify update"
        ]
      }
    ],
    "resources": [
      [
        "Document",
        "React — Managing state",
        "https://react.dev/learn/managing-state"
      ],
      [
        "Document",
        "MDN — HTTP caching",
        "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching"
      ],
      [
        "Article",
        "web.dev — Web Vitals",
        "https://web.dev/articles/vitals"
      ],
      [
        "Document",
        "MDN — Service workers",
        "https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API"
      ]
    ],
    "lab": {
      "question": "A dashboard shows stale orders after a successful update. How would you diagnose it?",
      "evidence": "API returns the updated order; the UI still displays the old value.",
      "hint": "Check server-state cache and invalidation.",
      "answer": "Inspect the network response, cache key and mutation handling; invalidate or update the relevant cached data and verify the next render.",
      "criteria": [
        "network evidence",
        "state ownership",
        "cache invalidation",
        "verification"
      ]
    },
    "quiz": {
      "q": "Which metric measures interaction responsiveness?",
      "options": [
        "LCP",
        "INP",
        "CLS"
      ],
      "correct": 1,
      "why": "INP measures interaction responsiveness."
    }
  },
  {
    "title": "Day 2 · API design and communication",
    "intro": "You already call REST endpoints from Angular and React. Now think like the engineer designing the contract that others will use. A good API makes the resource, allowed action, error and response predictable. We will apply this to a work-order service rather than memorize an HTTP-method list.",
    "sections": [
      {
        "title": "REST resource modelling",
        "body": "Model resources as nouns: /orders and /orders/{id}. GET reads, POST creates or triggers processing, PUT replaces a resource, PATCH partially updates it, DELETE removes it. GET is safe; PUT and DELETE are idempotent in intended effect, not necessarily identical responses. REST is an architectural style, not simply JSON over HTTP.",
        "flow": [
          "Client",
          "Resource URI",
          "Method",
          "Representation"
        ]
      },
      {
        "title": "Contracts and errors",
        "body": "Specify request fields, response schema and status codes in OpenAPI. Return 201 for a created resource, 400 for malformed input, 401 for missing or invalid authentication, 403 for denied access, 404 for absent resources and 409 for conflicts. RFC 9457 problem details provides a standard error format with type, title, status and detail. Do not expose stack traces.",
        "flow": [
          "Validate",
          "Execute",
          "Status + body"
        ]
      },
      {
        "title": "Pagination and evolution",
        "body": "Offset pagination is simple but shifting records can cause duplicates or omissions. Cursor pagination uses a stable ordered key such as created_at plus id. Add optional fields compatibly; version breaking changes and publish deprecation plans. Contract tests check that consumers and providers agree.",
        "flow": [
          "Filter",
          "Stable sort",
          "Page",
          "Next cursor"
        ]
      },
      {
        "title": "Advanced: GraphQL and gRPC",
        "body": "GraphQL lets clients select fields through a typed schema, but needs query cost limits and resolver optimization. gRPC commonly uses Protocol Buffers and HTTP/2 for typed service calls and streaming. REST is often simpler for public browser APIs; choose based on clients and operational constraints.",
        "flow": [
          "Client",
          "Contract",
          "Service"
        ]
      },
      {
        "title": "Worked example: work-order API between two teams",
        "body": "Consider GET /work-orders?status=open&limit=20 and GET /work-orders/42. POST /work-orders creates a job; PATCH /work-orders/42 might update status; validation rejects impossible status changes, and authorization checks the caller. An API contract describes fields, types, allowed values and error responses. Use a stable error code or problem type plus a user-appropriate message, and add a correlation ID for diagnosis. A machine-readable OpenAPI contract can generate clients and tests. The endpoint name is not security: every mutation is checked again on the backend.",
        "flow": [
          "Consumer contract",
          "Request schema",
          "Server validation + authorization",
          "Response / structured error"
        ]
      },
      {
        "title": "Sync request vs asynchronous job",
        "body": "A list query normally returns synchronously: the client waits for the response. A long document import may take too long for the HTTP request deadline. POST /imports can durably accept work and return 202 Accepted plus a job identifier or status URL; the client polls or subscribes to progress. A 202 does not guarantee eventual success. The worker must expose failure state and retries. With cursor pagination, return a stable continuation token plus results; with offsets, new or deleted rows can shift positions. Select the contract based on access pattern, not a rule that every API must use the same style.",
        "flow": [
          "POST /imports",
          "Durably accept job",
          "202 + job id",
          "Worker runs",
          "GET /imports/id"
        ]
      }
    ],
    "resources": [
      [
        "Document",
        "Microsoft Learn — Web API design best practices",
        "https://learn.microsoft.com/en-sg/azure/architecture/best-practices/api-design"
      ],
      [
        "Document",
        "Microsoft Learn — Web API implementation best practices",
        "https://learn.microsoft.com/azure/architecture/best-practices/api-implementation"
      ],
      [
        "Document",
        "MDN — Overview of HTTP",
        "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview"
      ],
      [
        "Video",
        "REST API pros and cons (Hussein Nasser)",
        "https://www.youtube.com/watch?v=M3XQ6yEC51Q"
      ]
    ],
    "lab": {
      "question": "Design an orders API with pagination and validation errors.",
      "evidence": "Orders belong to an authenticated customer; list results may change between requests.",
      "hint": "Use stable sorting and explicit status codes.",
      "answer": "GET /orders with a cursor and stable ordering, POST /orders with validation, GET /orders/{id} with ownership checks; use structured errors and 201 for creation.",
      "criteria": [
        "resource modelling",
        "pagination",
        "errors",
        "ownership"
      ]
    },
    "quiz": {
      "q": "Which response indicates an authenticated caller lacks permission?",
      "options": [
        "401",
        "403",
        "201"
      ],
      "correct": 1,
      "why": "403 indicates access is forbidden."
    }
  },
  {
    "title": "Day 3 · API authentication and reliability",
    "intro": "Imagine an API that lets technicians update assigned jobs and a payment endpoint that accepts retries. The caller must be identified, the particular action must be allowed, and a repeated request must not repeat a charge. These are three separate problems.",
    "sections": [
      {
        "title": "Authentication and authorization",
        "body": "Authentication establishes identity; authorization decides what that identity may do. A session cookie can identify server-side session state. A JWT is a signed token format, not encryption by default; validate signature, issuer, audience and expiry. Check resource ownership on the server for every protected request.",
        "flow": [
          "Login",
          "Credential",
          "Validate",
          "Authorize"
        ]
      },
      {
        "title": "OAuth and browser boundaries",
        "body": "OAuth delegates authorization; OpenID Connect adds identity. Use authorization code with PKCE for browser-based public clients. Secure and HttpOnly cookies reduce certain risks; SameSite and CSRF protections address unwanted cross-site requests. CORS controls browser access to cross-origin responses, not API authorization.",
        "flow": [
          "Browser",
          "Identity provider",
          "API"
        ]
      },
      {
        "title": "Idempotency and retries",
        "body": "A retry after a timeout may repeat an operation that already succeeded. For POST payments or orders, accept an idempotency key scoped to the caller, persist the request fingerprint and result atomically, and reject reuse with different input. Retry transient errors with bounded backoff; do not blindly retry validation failures.",
        "flow": [
          "Request + key",
          "Atomic record",
          "Operation",
          "Replay result"
        ]
      },
      {
        "title": "Webhook verification",
        "body": "A webhook is an incoming server callback. Verify its signature over the original raw bytes using the provider secret and documented algorithm, enforce timestamp freshness when supported, and deduplicate event IDs. Acknowledge promptly after durable acceptance; process asynchronously if needed.",
        "flow": [
          "Raw request",
          "Verify signature",
          "Deduplicate",
          "Process"
        ]
      },
      {
        "title": "Sessions, access tokens and refresh tokens",
        "body": "An authentication mechanism establishes identity. A server-side session often stores the session record and gives the browser a random opaque identifier in a cookie. A token can carry signed claims or be opaque; JWT is a format, not a promise of encryption or secure implementation. Access tokens authorize a scoped request for a limited lifetime; refresh tokens can request new access tokens and need careful storage/rotation according to the provider. API keys often identify applications or projects, not necessarily end users. Authorization then checks what this user or service may do, including whether the resource belongs to their tenant. Never put a long-lived backend secret into frontend code.",
        "flow": [
          "Authenticate",
          "Receive session or token",
          "Call protected endpoint",
          "Check claims AND resource access"
        ]
      },
      {
        "title": "Retrying a side effect after an ambiguous failure",
        "body": "The customer submits a payment request and receives a timeout. The server might have committed the charge before the response was lost. Retrying with a new operation identifier could charge twice. An idempotency key scoped to the caller and operation allows retries of the same request to return the recorded result rather than repeat the side effect; use a durable unique record and handle in-progress state. Follow provider-specific expiry and error semantics. A webhook signature verifies authenticity and integrity under the provider scheme; replay checks and deduplication are separate. Verify raw bytes as documented, reject bad signatures and process one event safely even if it is delivered repeatedly.",
        "flow": [
          "POST with key",
          "Commit once",
          "Timeout after commit",
          "Retry same key",
          "Return existing result"
        ]
      }
    ],
    "resources": [
      [
        "Document",
        "OWASP — Authorization cheat sheet",
        "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html"
      ],
      [
        "Document",
        "OWASP API Security Top 10",
        "https://api-security.owasp.org/"
      ],
      [
        "Document",
        "Stripe — Idempotent requests (provider-specific example)",
        "https://docs.stripe.com/api/idempotent_requests"
      ],
      [
        "Document",
        "Stripe — Webhook endpoints and signature verification",
        "https://docs.stripe.com/webhooks/signature"
      ],
      [
        "Document",
        "MDN — Cross-Origin Resource Sharing",
        "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS"
      ],
      [
        "Document",
        "OWASP Cheat Sheet Series",
        "https://cheatsheetseries.owasp.org/"
      ]
    ],
    "lab": {
      "question": "A payment callback arrives twice and a third request has an invalid signature. What should happen?",
      "evidence": "The first event was processed successfully.",
      "hint": "Verify before processing and persist event IDs.",
      "answer": "Reject invalid signatures; acknowledge valid duplicates without repeating the side effect; persist event ID and business update atomically where possible.",
      "criteria": [
        "signature",
        "deduplication",
        "atomicity",
        "response"
      ]
    },
    "quiz": {
      "q": "Does CORS replace server authorization?",
      "options": [
        "Yes",
        "No",
        "Only for JWT"
      ],
      "correct": 1,
      "why": "Non-browser clients are not constrained by browser CORS enforcement."
    }
  },
  {
    "title": "Day 4 · Servers and cloud computing",
    "intro": "Your API runs locally on your laptop. When you want it available to others, it must run on reachable infrastructure. Before selecting EC2, Azure or Google Cloud, understand what resources you rent and which responsibilities you keep.",
    "sections": [
      {
        "title": "Physical compute and processes",
        "body": "A physical server contains CPU, RAM, storage and network interfaces. A process is a running program with its own address space; threads share process memory. Concurrency means tasks overlap in progress; parallelism means simultaneous execution. CPU-bound work needs compute, while I/O-bound work often waits for disk or network. RAM is volatile; durable storage survives process restart.",
        "flow": [
          "Hardware",
          "OS",
          "Process",
          "Threads"
        ]
      },
      {
        "title": "Virtual machines",
        "body": "A hypervisor isolates guest virtual machines and allocates virtual CPU, memory and devices. A VM runs its own guest OS. An instance is a provisioned compute resource; an image is a template used to create it. Containers share the host kernel and are covered next week.",
        "flow": [
          "Physical host",
          "Hypervisor",
          "Guest VM",
          "Application"
        ]
      },
      {
        "title": "Cloud service models",
        "body": "IaaS provides infrastructure while you manage OS and applications. PaaS manages more runtime and deployment concerns. SaaS delivers a complete application. Public cloud uses provider infrastructure; private cloud serves a restricted organization; hybrid connects environments. Shared responsibility varies by service, so managed does not mean security-free.",
        "flow": [
          "Provider infrastructure",
          "Managed layers",
          "Customer application"
        ]
      },
      {
        "title": "Sizing and cost",
        "body": "Choose resources from measured CPU, memory, disk and network needs. A vCPU is a virtual scheduling unit, not necessarily a dedicated physical core. GPU accelerates suitable parallel workloads. Start small, measure utilization and latency, then resize. Costs include compute duration, storage, requests and network egress.",
        "flow": [
          "Workload",
          "Measure",
          "Size",
          "Review cost"
        ]
      },
      {
        "title": "Relate the resource to an actual symptom",
        "body": "If an image-processing job saturates CPU, more suitable processing capacity or optimization may help. If a Python API waits 900 ms for a database query, buying a larger API VM may do little. A thread can wait for I/O while another task makes progress. An event loop coordinates asynchronous callbacks, but blocking CPU work on that same loop can stall other requests. Virtual machines isolate guest operating systems; a virtual CPU shares physical scheduling capacity according to the instance type. Use process, CPU, memory, disk and network measurements to diagnose, not resource names alone.",
        "flow": [
          "Slow API",
          "Measure CPU and wait",
          "Trace database/network",
          "Select relevant fix"
        ]
      },
      {
        "title": "On-premises, managed cloud and shared responsibility",
        "body": "On-premises infrastructure runs under an organization's operational control. A public cloud is a provider-operated platform with shared infrastructure and tenant isolation; private cloud restricts use to an organization; hybrid connects environments; multi-cloud uses more than one public provider. In IaaS you may install patches and run services yourself; in managed PaaS the provider handles more runtime concerns. You still manage application data, access policies, code and configuration according to the service's responsibility split. Region and availability zone selection affects latency, service availability, fault tolerance and potentially data residency.",
        "flow": [
          "Business constraints",
          "Choose service model",
          "Provider-managed layers",
          "Customer-managed layers"
        ]
      }
    ],
    "resources": [
      [
        "Course",
        "Microsoft Learn — Describe cloud concepts (free reading)",
        "https://learn.microsoft.com/en-us/training/paths/microsoft-azure-fundamentals-describe-cloud-concepts/"
      ],
      [
        "Course",
        "AWS — Cloud Practitioner training catalog (free digital and paid options)",
        "https://aws.amazon.com/training/course-descriptions/cloud-practitioner-essentials/"
      ],
      [
        "Document",
        "Google Cloud — Get started",
        "https://docs.cloud.google.com/docs/get-started"
      ],
      [
        "Document",
        "Google Cloud — Compare AWS, Azure and Google Cloud services",
        "https://docs.cloud.google.com/docs/get-started/aws-azure-gcp-service-comparison"
      ]
    ],
    "lab": {
      "question": "An API has low CPU but slow responses and high database wait time. Should you buy a larger VM?",
      "evidence": "CPU 15%; database query p95 900 ms.",
      "hint": "Identify the bottleneck before scaling.",
      "answer": "Inspect query plans, connection pools and database latency; optimize the measured bottleneck and retest before resizing compute.",
      "criteria": [
        "CPU evidence",
        "database bottleneck",
        "measurement",
        "trade-off"
      ]
    },
    "quiz": {
      "q": "What does a VM normally run?",
      "options": [
        "Its own guest OS",
        "Only a browser tab",
        "No operating system"
      ],
      "correct": 0,
      "why": "A VM normally runs a guest OS on virtual hardware."
    }
  },
  {
    "title": "Day 5 · Hosting and deployment models",
    "intro": "Consider Atlas: a frontend, API, a notebook store, and future AI tutor. We can deploy these roles in different ways without choosing the most expensive or complicated architecture. Hosts are tools to meet workload, security, persistence and operational requirements.",
    "sections": [
      {
        "title": "Deployment choices",
        "body": "Static hosting serves built assets; a managed web service runs a long-lived application process; functions run on demand with platform-specific limits. Edge runtimes execute near users but may restrict APIs or connection lifetimes. Background workers handle jobs outside request latency. A managed database persists data independently of application instances.",
        "flow": [
          "Frontend host",
          "API runtime",
          "Managed database",
          "Worker"
        ]
      },
      {
        "title": "Regions and availability zones",
        "body": "A region is a geographic deployment area; availability zones are isolated failure domains within a region, with provider-specific guarantees. Multi-zone deployment can tolerate some infrastructure failures but needs redundancy and failover. Choose region based on latency, data requirements and service availability.",
        "flow": [
          "Region",
          "Zone A",
          "Zone B"
        ]
      },
      {
        "title": "Serverless behavior",
        "body": "Functions can scale with requests and may scale to zero. A cold start initializes a runtime before handling work. Reuse connections where supported, but do not assume memory or local disk survives invocations. Long jobs may need queues and workers. Check timeout, concurrency and payload limits before selecting a platform.",
        "flow": [
          "Trigger",
          "Initialize if needed",
          "Execute",
          "Return"
        ]
      },
      {
        "title": "Compare providers and costs",
        "body": "AWS EC2, Azure VMs and Google Compute Engine are VM examples; AWS Lambda, Azure Functions and Cloud Run functions are function examples. Managed container services and static hosts offer other trade-offs. Compare runtime compatibility, database connectivity, persistence, observability and billing. Free tiers have limits and may change; set budgets and verify pricing before deployment.",
        "flow": [
          "Requirements",
          "Hosting options",
          "Cost estimate",
          "Decision"
        ]
      },
      {
        "title": "A small application does not need every cloud service",
        "body": "For a static React build, static hosting can deliver HTML, CSS and JavaScript. An API needs a compatible runtime, secrets kept on the server and reachable storage. A managed container service (CaaS or managed container platform) runs packaged processes; a function-as-a-service (FaaS) platform triggers short-lived executions subject to platform limits. Serverless means the platform abstracts infrastructure operations, not that no servers exist. A serverless runtime can be warm or cold; memory and local writable disk are not a durable store. A PostgreSQL database stores durable records; a separate queue and worker can handle long AI indexing or transcription tasks. Edge functions have runtime and locality constraints; verify requirements rather than assuming any Python backend will work on them.",
        "flow": [
          "Static UI",
          "API runtime",
          "Durable DB",
          "Queue for long work",
          "Worker"
        ]
      },
      {
        "title": "Choose region, cost and failure boundaries deliberately",
        "body": "A region is a geographic area; zones are provider-defined separate failure domains within some regions. Two replicas on one host do not tolerate loss of that host. Multi-zone replicas may reduce zone failure impact, but data replication, health checks and failover must work too. Compare provider examples: EC2/Azure VMs/Compute Engine for VMs; Lambda/Azure Functions/Cloud Run functions for event-driven execution, without assuming identical limits. Choose based on runtime, request duration, connection limits, storage, network placement, operational skills and data requirements. For local learning use Docker and mock services; free plans have quota and pricing differences, so verify current terms before provisioning real resources.",
        "flow": [
          "Workload + constraints",
          "Compare service categories",
          "Review failure and billing",
          "Choose simple viable deployment"
        ]
      }
    ],
    "resources": [
      [
        "Course",
        "Microsoft Learn — Describe cloud concepts (free reading)",
        "https://learn.microsoft.com/en-us/training/paths/microsoft-azure-fundamentals-describe-cloud-concepts/"
      ],
      [
        "Document",
        "Google Cloud — Get started",
        "https://docs.cloud.google.com/docs/get-started"
      ],
      [
        "Document",
        "Google Cloud — Compare AWS, Azure and Google Cloud services",
        "https://docs.cloud.google.com/docs/get-started/aws-azure-gcp-service-comparison"
      ],
      [
        "Document",
        "AWS Well-Architected Framework",
        "https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html"
      ]
    ],
    "lab": {
      "question": "Choose hosting for a React frontend, Python API and PostgreSQL database with occasional long-running jobs.",
      "evidence": "Low traffic; durable data; jobs may exceed request timeouts.",
      "hint": "Separate static assets, API, database and jobs.",
      "answer": "Use static hosting, a compatible managed API runtime, durable managed PostgreSQL and a queue/worker for long jobs; verify limits, connection handling and costs.",
      "criteria": [
        "runtime compatibility",
        "persistence",
        "worker",
        "cost limits"
      ]
    },
    "quiz": {
      "q": "Where should durable application records live?",
      "options": [
        "Function memory",
        "Managed database",
        "Temporary runtime disk"
      ],
      "correct": 1,
      "why": "Durable records must survive runtime replacement."
    }
  }
];

export const week2 = syllabus[1];
