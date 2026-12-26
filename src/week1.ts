import type {Lesson} from './content';

// Original teaching text connected to the reference plan in syllabus.ts.
export const pilotLessons:Lesson[] = [
  {
    "title": "Day 1 · Explore complete software systems",
    "intro": "Imagine a field-service platform used by an energy company. A customer reports a broken meter. An office employee assigns the repair to a technician, who sees the job on a mobile phone. Three people use different screens, yet they share the same job record. How does that happen? Today we trace the system, identify its components, and understand why architecture depends on the business problem.",
    "sections": [
      {
        "title": "1. Start with the problem, not the cloud services",
        "body": "A system is cooperating software, data and infrastructure that supports a useful activity. In our example the customer requests repair, the dispatcher (the employee coordinating repair jobs) selects a technician, and the technician records completion. Functional requirements describe what actions must work: create, assign and complete a job. Non-functional requirements describe how well they work: only authorized people can edit a job, updates must survive restart, and technicians need to work offline. Those constraints drive architecture. A small internal ticket tool does not automatically need a CDN, queue, Kubernetes, or a fleet of servers.",
        "flow": [
          "Customer reports fault",
          "Dispatcher assigns",
          "Technician completes",
          "Customer sees status"
        ]
      },
      {
        "title": "2. What the browser, frontend, API and backend do",
        "body": "The frontend is the screen and interaction logic; the client is the program initiating a request (a browser or mobile app). When the dispatcher clicks Assign, the frontend sends an API request. An API is a contract between programs, and an endpoint is a particular address and operation, for example PATCH /jobs/42. The backend checks that the person is allowed to assign jobs, checks that the job exists, applies business rules, and writes the assignment. It returns an HTTP response describing success or failure. The browser then displays the result; it is not the authoritative store of the assignment.",
        "flow": [
          "Dispatcher browser",
          "PATCH /jobs/42",
          "API validates access",
          "Database saves",
          "Response / refreshed screen"
        ]
      },
      {
        "title": "3. Server, process and deployment are different things",
        "body": "A server is a program that accepts requests, or colloquially a computer hosting that program. A web server may deliver HTML, JavaScript and images or forward requests; an application server executes business logic. One application process can serve both roles. A process is a running program with its own memory. On your development laptop, Vite might listen at localhost:5173, a Python backend at localhost:8000, and a database at localhost:5432. Localhost refers to your current network namespace. The numbers are ports, not different computers. In production these same roles may run on different cloud machines, containers, or managed services. Development emphasizes fast feedback; staging rehearses production; production serves real users.",
        "flow": [
          "Frontend process :5173",
          "API process :8000",
          "Database process :5432"
        ]
      },
      {
        "title": "4. Why a database is different from memory and file storage",
        "body": "RAM holds the running program's temporary values. When an API process restarts, that memory is lost. A database stores structured records using persistence mechanisms, constraints and queries. A durable commit is designed to survive the failures covered by the database's durability guarantees. A field-service work order might have job_id, technician_id, status, and updated_at. Photographs or PDFs can instead live in object storage while the database records their identifiers and permissions. Multiple APIs can share authoritative data. Persistence still needs backups, recovery tests and security; it is not a guarantee against every loss.",
        "flow": [
          "Job data",
          "Database (structured records)",
          "Photo/PDF",
          "Object storage",
          "Database keeps reference"
        ]
      },
      {
        "title": "5. Request path versus background work",
        "body": "Imagine the assignment also triggers a notification. The user needs a quick response confirming that the assignment was saved, but sending email may take seconds or fail. The API can durably record the assignment and arrange a notification job. A queue holds pending work and a worker processes it outside the original request. A durable outbox is one approach to avoid losing the intent to notify if the database commits but queue publication fails; we study it in Week 7. Background processing is optional, not part of every request. It also introduces retry and duplicate-message questions.",
        "flow": [
          "Assignment API",
          "Durable record",
          "Return success",
          "Queue/outbox",
          "Notification worker"
        ]
      },
      {
        "title": "6. How different systems change architecture",
        "body": "An online shop emphasizes catalogue search, correct stock reservation, payment and delivery; read-heavy product data may be cached, while inventory changes need controlled concurrency. Field service emphasizes GPS, offline work and later synchronization. IT service management (ITSM) tracks employee incidents, assignment, escalation and service-level targets. Enterprise resource planning (ERP) joins accounting, procurement and stock records, making transaction integrity important. A knowledge assistant ingests documents, retrieves allowed passages and sends context to an AI model; it must evaluate relevance and control permissions. These share the client/API/storage foundation but differ in traffic, data, failure and trust requirements.",
        "flow": [
          "Business need",
          "Requirements",
          "Data and workload",
          "Architecture choice"
        ]
      },
      {
        "title": "7. Read an architecture diagram",
        "body": "A logical diagram shows responsibilities and relationships. A deployment diagram adds physical or virtual placement: networks, instances, regions and boundaries. A data-flow arrow means information moves; a control flow shows who initiates an operation. High-level design (HLD) identifies components and interactions; low-level design (LLD) specifies interfaces, algorithms and data structures. When you open System Explorer, follow the arrows for a single action. Ask of every box: who calls it, what does it own, and what happens if it fails? Public traffic might traverse an edge proxy or load balancer, but a small system can be simpler. We will learn each component in the week where it solves a real problem.",
        "flow": [
          "Client",
          "Optional edge / gateway",
          "Application",
          "Data service",
          "Background work when needed"
        ]
      }
    ],
    "resources": [
      [
        "Document",
        "MDN — How the web works",
        "https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works"
      ],
      [
        "Article",
        "ByteByteGo — Step-by-step system design interview guide",
        "https://blog.bytebytego.com/p/ep46-step-by-step-guide-on-system"
      ],
      [
        "Document",
        "Azure Architecture Center — Application architecture fundamentals",
        "https://learn.microsoft.com/en-us/azure/architecture/guide/"
      ],
      [
        "Video",
        "What happens when you type a URL into your browser? (ByteByteGo)",
        "https://www.youtube.com/watch?v=AlkDbnbv7dk"
      ]
    ],
    "lab": {
      "question": "Describe the components needed for an online shop to accept an order. Which component validates stock and which stores the order?",
      "evidence": "A browser sends a Buy request. Stock must be checked before an order is confirmed.",
      "hint": "Separate interface, business rules and persistence.",
      "answer": "The browser sends an API request to create an order. The backend checks the caller’s permission and validates the input; stock must be checked/reserved atomically with the appropriate database operation so two buyers cannot both reserve the last item. The database enforces durable constraints and records the order. The API returns confirmation only for the committed operation; email can be sent by a separate worker if required.",
      "criteria": [
        "client",
        "API",
        "business rules",
        "database",
        "response"
      ]
    },
    "quiz": {
      "q": "What does localhost refer to?",
      "options": [
        "A public cloud server",
        "The current network namespace",
        "The database port"
      ],
      "correct": 1,
      "why": "Loopback refers to the current network namespace, not a remote host."
    }
  },
  {
    "title": "Day 2 · Design a URL shortener",
    "intro": "You have been asked to build short links for messages and internal documents. Do not start by selecting Redis or Kubernetes. In a system design interview, first find out what users need and how heavily the service will be used. Then design the simplest solution that meets those needs.",
    "sections": [
      {
        "title": "1. Requirements and constraints",
        "body": "Functional: create a short link for a valid HTTP(S) URL and redirect visitors to its destination. Should links expire? Can users change destinations? Do we need accounts, analytics or custom aliases? For this exercise assume public links, optional expiry, no accounts or analytics. Non-functional: durable mappings, timely redirects and a defined availability objective. Scope validation and abuse controls before a public launch; links can become phishing or spam vectors. An assumption is a temporary decision to make the exercise tractable, not an actual requirement.",
        "flow": [
          "Clarify user actions",
          "Agree scope",
          "Set quality targets",
          "State assumptions"
        ]
      },
      {
        "title": "2. Estimate traffic: write and read are different",
        "body": "Assume 10,000 new links/day and 100,000 redirects/day. There are 86,400 seconds per day. Average writes = 10,000 / 86,400 ≈ 0.116 per second. Average redirects = 100,000 / 86,400 ≈ 1.16 per second. A tenfold assumed peak means about 1.2 writes/s and 12 redirects/s if the traffic patterns scale similarly. An average is not a maximum; choose a plausible peak and measure when you can. This is only an order-of-magnitude estimate, not a promise that a specific server will meet the latency target.",
        "flow": [
          "Daily writes/reads",
          "Divide by 86,400",
          "Apply peak factor",
          "Measure actual load"
        ]
      },
      {
        "title": "3. Estimate storage and choose an initial architecture",
        "body": "Assume each mapping uses 500 raw bytes. Over 365 days: 10,000 × 365 × 500 = 1,825,000,000 bytes, about 1.83 GB (decimal) of raw data, before indexes, metadata, replication and backup overhead. A single stateless API plus durable relational database with a unique lookup index is a reasonable starting point for this assumed load, subject to availability targets and load testing. An ID is a unique identifier; a short code is the public lookup key. Store code (unique), destination, created_at and expires_at if needed.",
        "flow": [
          "Client",
          "API",
          "Unique code index",
          "Database"
        ]
      },
      {
        "title": "4. Define API behavior for writes and reads",
        "body": "POST /links accepts a destination, validates it and returns 201 Created with the code when a new mapping is committed. GET /{code} looks up the mapping. If found and valid, the service returns a 302 or 307 temporary redirect with Location: destination; the browser makes a new request to that destination. A permanent 301/308 redirect has different caching and method semantics, so choose based on requirements. An unknown code can return 404. Decide expiry behavior explicitly. The shortener does not fetch the destination on behalf of the browser in this basic design.",
        "flow": [
          "POST /links",
          "Validate + store",
          "Return short URL",
          "GET /code",
          "Redirect with Location"
        ]
      },
      {
        "title": "5. Generate codes safely",
        "body": "One option is a random eight-character base62 string, using 26 lowercase, 26 uppercase and 10 digits. The space has 62^8 possibilities, but random collisions remain possible before all values are used. A database unique constraint prevents concurrent duplicates; on a collision generate a fresh code and retry within a bound. Sequential IDs mapped to base62 are simpler but enumerable. Distributed IDs may avoid a central allocation bottleneck, at the price of clock or coordination concerns. They are advanced choices, not needed by default here.",
        "flow": [
          "Generate code",
          "Try insert with unique constraint",
          "Success or collision",
          "Retry if needed"
        ]
      },
      {
        "title": "6. Where scaling, failures and trade-offs enter",
        "body": "What if a celebrity shares one link and the 12 reads/s estimate becomes thousands? Measure database lookup latency and request rates first. A cache can serve repeated code lookups, but expiry, abuse takedowns and changed destinations need an invalidation policy. Additional stateless API replicas behind a load balancer can serve more requests, provided the database can keep up. Replicas and backups answer different availability and recovery needs. Explain each extra component in terms of a measured bottleneck, required availability, safety, and cost. This method will repeat throughout Atlas.",
        "flow": [
          "Measure",
          "Find bottleneck",
          "Choose smallest change",
          "Test and revisit"
        ]
      }
    ],
    "resources": [
      [
        "Article",
        "ByteByteGo — Step-by-step system design interview guide",
        "https://blog.bytebytego.com/p/ep46-step-by-step-guide-on-system"
      ],
      [
        "Document",
        "Microsoft Learn — Web API design best practices",
        "https://learn.microsoft.com/en-sg/azure/architecture/best-practices/api-design"
      ],
      [
        "Video",
        "ByteByteGo video channel (select the current design topic)",
        "https://www.youtube.com/channel/UCZgt6AzoyjslHTC9dz0UoTw"
      ]
    ],
    "lab": {
      "question": "Design the URL shortener for the stated workload. Explain why you would or would not add a cache now.",
      "evidence": "10,000 new links/day; 100,000 redirects/day; 500 bytes per record; tenfold peak.",
      "hint": "Estimate requests per second and storage before selecting components.",
      "answer": "Average: 0.116 writes/s and 1.16 redirects/s; assumed tenfold peak: about 1.2 writes/s and 12 redirects/s. Raw annual storage: 1.825 GB before indexes/backups. Start with one API, a durable database and uniqueness constraint on the code. POST /links creates a mapping; GET /{code} returns a Location redirect. Measure latency and hot links before adding a cache; a cache needs expiry and invalidation.",
      "criteria": [
        "requirements",
        "capacity estimate",
        "API and data model",
        "unique constraint",
        "trade-offs"
      ]
    },
    "quiz": {
      "q": "What should drive the decision to add a distributed cache?",
      "options": [
        "Every architecture needs one",
        "Measured workload and latency requirements",
        "The number of frontend pages"
      ],
      "correct": 1,
      "why": "Add complexity when requirements and evidence justify it."
    }
  },
  {
    "title": "Day 3 · Find a server: IP, ports and DNS",
    "intro": "Your React UI works at localhost:5173, but its API call fails. Or a deployed domain opens on one device and not another. Before thinking about database bugs, understand how a client finds the right server and transport endpoint.",
    "sections": [
      {
        "title": "1. Internet, web, IP addresses and packets",
        "body": "The internet is an interconnected network of networks. The Web is one application ecosystem built on internet technologies, typically using HTTP. Your internet service provider (ISP) connects you to other networks. An IP address is a network-layer identifier for an interface or destination; IPv4 addresses are 32-bit and IPv6 addresses are 128-bit. Private IPv4 ranges are intended for internal networks and not globally routed. Public addresses can be globally routed, subject to firewall and routing policy. Data travels in packets carrying addressing information. Routers forward IP packets between networks; a local switch connects link-layer devices.",
        "flow": [
          "Client",
          "Local network",
          "Router",
          "ISP and other networks",
          "Destination"
        ]
      },
      {
        "title": "2. Host, port, socket and localhost",
        "body": "A hostname identifies a named destination; an IP address identifies a network endpoint. A port number identifies a transport endpoint for TCP or UDP, allowing different programs on a host to communicate. A socket is the program's interface to a network endpoint. A Python API may listen on 127.0.0.1:8000, so only processes within that network namespace can reach it by loopback. Binding to 0.0.0.0 means listening on all local IPv4 interfaces, not an address that users should visit. Localhost usually resolves to 127.0.0.1 or ::1. A Docker container normally has its own loopback; localhost inside it does not automatically mean your host or another container. An open port alone does not grant authorization.",
        "flow": [
          "Client socket",
          "Destination IP",
          "TCP port 8000",
          "Listening API process"
        ]
      },
      {
        "title": "3. Names, URLs and DNS",
        "body": "A URL such as https://api.example.com:443/jobs/42?detail=true has a scheme, hostname, optional port, path and query. DNS translates a hostname to DNS records, not an entire URL and not an API path. example.com is a domain and api.example.com is a subdomain. A DNS resolver asks authoritative sources for records when it cannot answer from cache. On an uncached lookup, it can follow referrals through root and top-level-domain (TLD) servers to the authoritative nameserver for the domain. The application uses the resulting address to connect to the appropriate port; DNS does not deliver the page.",
        "flow": [
          "Hostname",
          "Recursive resolver",
          "Root / TLD referrals",
          "Authoritative server",
          "IP address"
        ]
      },
      {
        "title": "4. Record types and the role of TTL",
        "body": "A records contain IPv4 addresses, AAAA records IPv6 addresses, CNAME aliases a name to another name, MX identifies mail exchangers, and TXT stores text such as domain verification information. A resolver can cache a record for its time to live (TTL). After changing DNS, a resolver may keep a previously cached answer until its TTL expires; lowering the TTL now does not erase existing cached answers. DNS routing policies can answer with different addresses by location or availability. DNSSEC authenticates signed DNS data; encrypted DNS protects transport between the client and resolver, not necessarily every DNS query end-to-end.",
        "flow": [
          "Change DNS record",
          "Resolver holds old cache",
          "TTL expires",
          "Obtain new record"
        ]
      },
      {
        "title": "5. Static, dynamic, MAC and DHCP",
        "body": "Static addresses are intended to remain fixed; dynamic addresses may change. On many local networks DHCP supplies a device with an address and configuration such as gateway and DNS servers. The device's MAC address identifies its link-layer interface. ARP resolves an IPv4 address to a local link-layer address; IPv6 uses Neighbor Discovery instead. These functions are local network concerns, not a substitute for public DNS. NAT can translate addresses and ports at a boundary and will be studied with cloud networks.",
        "flow": [
          "Device joins network",
          "DHCP configuration",
          "Local neighbor lookup",
          "Route packets"
        ]
      },
      {
        "title": "6. Debug a network failure with evidence",
        "body": "Use dig example.com A or nslookup example.com to inspect name resolution. Use ss -ltn on Linux to check listening TCP sockets. Use curl -v http://localhost:8000/health to observe the connection and response. If the hostname cannot be resolved, start with DNS. If the connection is refused, check the exact host, port, listener and firewall; if it times out, check reachability and filtering. If you already receive an HTTP status, some connection and HTTP exchange succeeded, but the upstream service may still fail. Do not restart random services until you have found the failing layer.",
        "flow": [
          "Resolve host",
          "Check listening port",
          "Try connection",
          "Inspect response"
        ]
      }
    ],
    "resources": [
      [
        "Document",
        "MDN — How the web works",
        "https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works"
      ],
      [
        "Article",
        "Cloudflare Learning Center — DNS",
        "https://www.cloudflare.com/learning/dns/what-is-dns/"
      ],
      [
        "Book",
        "Ilya Grigorik — High Performance Browser Networking (free online)",
        "https://hpbn.co/"
      ],
      [
        "Video",
        "Hussein Nasser video channel (supplemental backend engineering)",
        "https://www.youtube.com/channel/UC_ML5xP23TOWKUcc-oAE_Eg"
      ]
    ],
    "lab": {
      "question": "The frontend opens at localhost:5173 but clicking Buy produces ERR_CONNECTION_REFUSED at localhost:3000. Diagnose and propose a verification.",
      "evidence": "Network tab: GET http://localhost:3000/orders fails before an HTTP status. ss -ltn shows :5173 but not :3000.",
      "hint": "Which process should be listening? Is this an HTTP response?",
      "answer": "The evidence indicates that the API listener is missing at the expected TCP port in the inspected namespace. This failure occurs before an HTTP response. Check whether the process started, whether it bound to the intended host/port, and whether container port mapping or firewall rejection is involved. Start or correct the API, verify ss -ltn and curl -v http://localhost:3000/orders, then retest from the browser.",
      "criteria": [
        "API listener or process",
        "port and host",
        "verify with curl or ss",
        "connection failure before HTTP"
      ]
    },
    "quiz": {
      "q": "Which DNS record maps a name to IPv6?",
      "options": [
        "A",
        "AAAA",
        "CNAME"
      ],
      "correct": 1,
      "why": "AAAA stores an IPv6 address; A stores IPv4."
    }
  },
  {
    "title": "Day 4 · Communicate: HTTP, TCP and TLS",
    "intro": "Once a browser knows the host address, it still needs an agreed way to send data, protect the connection and understand the server's reply. We will follow a network request through transport, encryption and HTTP, then use an actual error message to identify its layer.",
    "sections": [
      {
        "title": "1. Network layers: separate responsibilities",
        "body": "Think of a request as data wrapped by several protocols. Application-level HTTP describes requests and responses. Transport protocols carry bytes or datagrams between endpoints. IP routes packets between networks. Link protocols deliver frames along the current local connection. The TCP/IP model groups these responsibilities; the OSI model describes seven conceptual layers. They are useful for diagnosing which part failed, not mandatory boxes deployed in a cloud. Some modern protocols combine functions differently; HTTP/3 uses QUIC on UDP.",
        "flow": [
          "HTTP application",
          "TCP / QUIC transport",
          "IP network",
          "Link layer"
        ]
      },
      {
        "title": "2. TCP versus UDP",
        "body": "TCP offers an ordered reliable byte stream while the connection works. It establishes a connection with SYN, SYN-ACK and ACK, numbers bytes, acknowledges and retransmits lost data; it does not guarantee that the application processed a request. Connections can close normally with FIN/ACK or be reset. UDP provides datagrams without built-in ordered or reliable delivery. Applications can build reliability above UDP; QUIC is one example. A voice call may prioritize timely packets, whereas transmitting a file usually requires every byte. Keep-alive or persistent HTTP connections can reduce repeated connection startup costs.",
        "flow": [
          "Client SYN",
          "Server SYN-ACK",
          "Client ACK",
          "Data and acknowledgements"
        ]
      },
      {
        "title": "3. HTTP is a request/response contract",
        "body": "HTTP is an application protocol. A request combines a method (GET, POST, PUT, PATCH, DELETE), target path, headers and optional body. GET /jobs/42 asks to retrieve a job; PATCH /jobs/42 can request a change. The server responds with a status, response headers, and possibly a body, for example JSON. Headers carry metadata such as Content-Type or Authorization; the body carries content. HTTP itself does not remember a logged-in user between requests. Cookies are values the browser sends according to domain/path and security rules; sessions or tokens can connect requests to an identity. The backend must still authorize each action.",
        "flow": [
          "Method + target",
          "Request headers",
          "Optional body",
          "Server process",
          "Status + headers + body"
        ]
      },
      {
        "title": "4. Understand important response statuses",
        "body": "200 indicates a successful request; 201 indicates a newly created resource; 204 has no response content. 301/302/307/308 indicate redirect variants. 400 is a bad request, 401 requires valid authentication, 403 means the request is forbidden, 404 means the target resource is not found (or intentionally hidden), 409 signals a conflict, and 429 means too many requests. 500 is a server error, 502 often comes from a gateway receiving an invalid upstream response, and 503 indicates unavailable service. 504 indicates the gateway did not get a timely upstream response. Exact meanings depend on the response and context; inspect headers and logs. A missing HTTP status can indicate an earlier layer failed.",
        "flow": [
          "2xx success",
          "3xx redirect",
          "4xx client/error condition",
          "5xx server/gateway error"
        ]
      },
      {
        "title": "5. HTTPS and TLS: what is protected",
        "body": "HTTPS means HTTP over a secure transport. TLS encrypts traffic in transit and protects integrity; the client verifies a server certificate against its trusted issuers, hostname and validity period. A TCP connection can succeed while TLS validation fails, for example after a certificate expires. TLS can terminate at a reverse proxy, which then talks to an upstream using a separate connection; internal TLS must be configured according to trust requirements. SSL is an obsolete predecessor, not the protocol to select for a new service. HTTPS does not guarantee the application is authorized, free of bugs, or immune to CSRF.",
        "flow": [
          "Transport connection",
          "TLS handshake and certificate",
          "Secure channel",
          "HTTP exchange"
        ]
      },
      {
        "title": "6. HTTP/1.1, HTTP/2 and HTTP/3",
        "body": "HTTP semantics such as GET and status codes remain mostly the same across versions. HTTP/1.1 can reuse TCP connections. HTTP/2 allows multiple logical streams on one connection, reducing some limitations of serial request handling; TCP packet loss can still stall the connection. HTTP/3 carries streams over QUIC (on UDP), reducing some connection-wide head-of-line blocking. Versions do not remove API latency, database bottlenecks or authentication checks. Use curl -v and the browser's Network protocol column to inspect negotiated behavior. Advanced: TLS handshake details vary by version and resumption.",
        "flow": [
          "HTTP semantics",
          "HTTP/1.1 over TCP",
          "HTTP/2 over TCP",
          "HTTP/3 over QUIC"
        ]
      }
    ],
    "resources": [
      [
        "Document",
        "MDN — Overview of HTTP",
        "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview"
      ],
      [
        "Book",
        "Ilya Grigorik — High Performance Browser Networking (free online)",
        "https://hpbn.co/"
      ],
      [
        "Document",
        "MDN — Cross-Origin Resource Sharing",
        "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS"
      ],
      [
        "Video",
        "What happens when you type a URL into your browser? (ByteByteGo)",
        "https://www.youtube.com/watch?v=AlkDbnbv7dk"
      ]
    ],
    "lab": {
      "question": "A checkout request returns HTTP 401. A teammate suggests restarting DNS. What should you investigate?",
      "evidence": "TLS succeeds; GET /checkout returns 401; Authorization header is absent.",
      "hint": "An HTTP response proves some server received the request.",
      "answer": "An HTTP 401 tells us that some HTTP server responded; a DNS restart is not the first diagnostic step. Check which server returned the status, the Authorization header or session cookie, token expiry, issuer/audience and server authentication logs. Do not log secrets. Verify a known-valid session/token and repeat the same request; a caller with valid identity but insufficient access should be handled separately (often 403).",
      "criteria": [
        "authentication",
        "missing token or header",
        "HTTP response",
        "retry or logs"
      ]
    },
    "quiz": {
      "q": "Which status most directly indicates missing or invalid authentication?",
      "options": [
        "401",
        "404",
        "500"
      ],
      "correct": 0,
      "why": "401 indicates authentication is required or failed."
    }
  },
  {
    "title": "Day 5 · Trace production traffic and real-time updates",
    "intro": "A production request may reach several intermediary services before the backend. A field-service dashboard also needs live progress, while an AI chat streams text. We will learn which layer solves each problem, and how to diagnose failures without assuming every application needs the same architecture.",
    "sections": [
      {
        "title": "1. Network routing and boundaries",
        "body": "A switch normally forwards frames within a local network; a router forwards IP packets between networks. A gateway is a broad term for a boundary connecting systems or networks. Ingress is traffic entering a defined boundary, and egress is traffic leaving it. A hop is an intermediate forwarding step. NAT translates network addresses, often ports as well; it can allow hosts using private addresses to make outbound connections. NAT is not an application authorization or encryption mechanism. Cloud networking will return to route tables, NAT gateways, firewalls and VPNs in Week 8.",
        "flow": [
          "Device",
          "Local switch",
          "Router / NAT",
          "External network",
          "Destination"
        ]
      },
      {
        "title": "2. Forward proxy, reverse proxy and API gateway",
        "body": "A forward proxy acts on behalf of clients, for example a company proxy that mediates employee browsing. A reverse proxy sits in front of server-side services, receives client requests and forwards them upstream. It may terminate TLS, route by hostname/path, authenticate or cache. An API gateway is a front door that applies API-facing policies such as routing, authentication, rate limiting, and metrics. The roles overlap: one product can implement several. A reverse proxy is not automatically a load balancer or authentication system, and an API gateway does not replace business-level checks inside the backend.",
        "flow": [
          "Client",
          "Reverse proxy / gateway",
          "Route by path",
          "Application API"
        ]
      },
      {
        "title": "3. Load balancer, CDN, edge and origin",
        "body": "A load balancer distributes requests or connections across eligible backends, typically using health information and a routing policy. It improves capacity and availability only when the rest of the system can handle the traffic and failures. A content delivery network (CDN) delivers eligible cacheable content from locations closer to users; an edge location is such a nearby service point. On a cache miss the CDN retrieves from an origin, the source of the content. Private account data should not be cached publicly. A Web Application Firewall (WAF) can filter some application-layer attacks before requests reach an origin. DNS may point at edge or gateway services; not every system needs each stage.",
        "flow": [
          "Browser",
          "DNS lookup",
          "CDN / WAF when needed",
          "Load balancer",
          "Healthy API instance"
        ]
      },
      {
        "title": "4. Request-response vs live communication",
        "body": "Polling means the client repeatedly asks for updates (simple, sometimes wasteful). Long polling holds a request until an update or timeout and then reconnects. Server-sent events (SSE) stream events from server to browser over HTTP, useful for AI text or status updates; clients send other requests separately. WebSocket opens a persistent bidirectional message channel, useful for chat or collaborative editing. A webhook is a callback request between servers, such as a payment event; it must be authenticated and handled for duplicate delivery. Streaming is incremental delivery, not a guarantee of persistence or exact timing. Choose communication pattern based on direction, latency, reconnection, and infrastructure constraints.",
        "flow": [
          "Status poll or open stream",
          "Backend event",
          "Delivery mechanism",
          "Client updates interface"
        ]
      },
      {
        "title": "5. Latency, bandwidth and throughput",
        "body": "Latency is the delay to complete a task or transfer; round-trip time (RTT) is the time to send a signal and receive a corresponding response. Bandwidth is the potential link capacity, while throughput is the achieved rate of transfer (or, for a service, number of operations per second). Jitter is variation in delay; packet loss means packets fail to arrive and may need retransmission. An API may have low network RTT but high response time because it waits on a query. Measure DNS, connection, TLS, time to first byte and total time before choosing a fix. Connection and request timeouts protect different stages.",
        "flow": [
          "DNS time",
          "Connect and TLS",
          "Server processing",
          "First byte",
          "Transfer complete"
        ]
      },
      {
        "title": "6. Follow the evidence: 502 and buffered streams",
        "body": "If an edge gateway returns 502, first check its upstream address, health and logs; the user's DNS probably resolved far enough to reach the gateway. If a browser receives all AI stream events only at the end, verify the backend emits and flushes incremental events, then inspect response headers and proxies for buffering or compression behavior, then inspect the client's stream handling. Compare a direct backend request with a request through the proxy using curl -N. Do not change timeout or disable security blindly; identify the buffering layer and test a narrowly scoped configuration. Use the existing Request journey simulator to compare failures.",
        "flow": [
          "Direct backend stream",
          "Proxy stream",
          "Client event handler",
          "Compare timing",
          "Fix verified layer"
        ]
      }
    ],
    "resources": [
      [
        "Article",
        "Cloudflare Learning Center — CDN",
        "https://www.cloudflare.com/learning/cdn/what-is-a-cdn/"
      ],
      [
        "Article",
        "Cloudflare Learning Center — Load balancing",
        "https://www.cloudflare.com/learning/performance/what-is-load-balancing/"
      ],
      [
        "Document",
        "MDN — Using server-sent events",
        "https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events"
      ],
      [
        "Document",
        "MDN — WebSocket API",
        "https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API"
      ],
      [
        "Book",
        "Ilya Grigorik — High Performance Browser Networking (free online)",
        "https://hpbn.co/"
      ]
    ],
    "lab": {
      "question": "An AI chat produces tokens on the backend every 100 ms but the browser receives everything at the end. Investigate.",
      "evidence": "Direct API curl -N shows incremental events; through reverse proxy all events arrive together.",
      "hint": "Compare direct and proxied streams.",
      "answer": "Compare direct backend curl -N output with the proxied endpoint. Inspect timing of individual SSE chunks, protocol/headers and proxy buffering/compression, then check whether the frontend consumes the stream instead of awaiting the whole response as JSON. If the direct stream is incremental but the proxied one is not, investigate proxy configuration. Apply a targeted fix and verify time to first event and incremental updates end to end.",
      "criteria": [
        "proxy buffering",
        "SSE or text/event-stream",
        "direct versus proxy",
        "verify incremental events"
      ]
    },
    "quiz": {
      "q": "Which is a natural fit for one-way token streaming over HTTP?",
      "options": [
        "SSE",
        "Repeated database migrations",
        "DNS"
      ],
      "correct": 0,
      "why": "SSE delivers server-to-client events over an HTTP stream."
    }
  }
];
