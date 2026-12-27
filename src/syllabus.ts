// Source-mapped schedule, 24 December 2026. Books are reading locators, not redistributed content.
import type {Concept} from './curriculum';

export type Resource = [string,string,string];
export type StudyStatus = 'ready' | 'starter' | 'planned';
export type SyllabusDay = {
  module:string; caseStudy:boolean; title:string; minutes:number; objective:string;
  prerequisites:string; concepts:Concept[]; books:string; sourceIds:string[]; status:StudyStatus;
};
export const sourceCatalog:Record<string,Resource> = {
  "WEB": [
    "Document",
    "MDN — How the web works",
    "https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works"
  ],
  "HTTP": [
    "Document",
    "MDN — Overview of HTTP",
    "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview"
  ],
  "DNS": [
    "Article",
    "Cloudflare Learning Center — DNS",
    "https://www.cloudflare.com/learning/dns/what-is-dns/"
  ],
  "NETBOOK": [
    "Book",
    "Ilya Grigorik — High Performance Browser Networking (free online)",
    "https://hpbn.co/"
  ],
  "CDN": [
    "Article",
    "Cloudflare Learning Center — CDN",
    "https://www.cloudflare.com/learning/cdn/what-is-a-cdn/"
  ],
  "LB": [
    "Article",
    "Cloudflare Learning Center — Load balancing",
    "https://www.cloudflare.com/learning/performance/what-is-load-balancing/"
  ],
  "SSE": [
    "Document",
    "MDN — Using server-sent events",
    "https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events"
  ],
  "WS": [
    "Document",
    "MDN — WebSocket API",
    "https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API"
  ],
  "CACHE": [
    "Document",
    "MDN — HTTP caching",
    "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching"
  ],
  "DESIGN": [
    "Article",
    "ByteByteGo — Step-by-step system design interview guide",
    "https://blog.bytebytego.com/p/ep46-step-by-step-guide-on-system"
  ],
  "ARCH": [
    "Document",
    "Azure Architecture Center — Cloud design patterns",
    "https://learn.microsoft.com/en-us/azure/architecture/patterns"
  ],
  "ARCHGUIDE": [
    "Document",
    "Azure Architecture Center — Application architecture fundamentals",
    "https://learn.microsoft.com/en-us/azure/architecture/guide/"
  ],
  "REST": [
    "Document",
    "Microsoft Learn — Web API design best practices",
    "https://learn.microsoft.com/en-sg/azure/architecture/best-practices/api-design"
  ],
  "APISEC": [
    "Document",
    "OWASP API Security Top 10",
    "https://api-security.owasp.org/"
  ],
  "APIIMPL": [
    "Document",
    "Microsoft Learn — Web API implementation best practices",
    "https://learn.microsoft.com/azure/architecture/best-practices/api-implementation"
  ],
  "IDEM": [
    "Document",
    "Stripe — Idempotent requests (provider-specific example)",
    "https://docs.stripe.com/api/idempotent_requests"
  ],
  "WEBHOOK": [
    "Document",
    "Stripe — Webhook endpoints and signature verification",
    "https://docs.stripe.com/webhooks/signature"
  ],
  "CORS": [
    "Document",
    "MDN — Cross-Origin Resource Sharing",
    "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS"
  ],
  "AUTH": [
    "Document",
    "OWASP — Authorization cheat sheet",
    "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html"
  ],
  "STATE": [
    "Document",
    "React — Managing state",
    "https://react.dev/learn/managing-state"
  ],
  "VITALS": [
    "Article",
    "web.dev — Web Vitals",
    "https://web.dev/articles/vitals"
  ],
  "AZLEARN": [
    "Course",
    "Microsoft Learn — Describe cloud concepts (free reading)",
    "https://learn.microsoft.com/en-us/training/paths/microsoft-azure-fundamentals-describe-cloud-concepts/"
  ],
  "AWSLEARN": [
    "Course",
    "AWS — Cloud Practitioner training catalog (free digital and paid options)",
    "https://aws.amazon.com/training/course-descriptions/cloud-practitioner-essentials/"
  ],
  "GCLEARN": [
    "Document",
    "Google Cloud — Get started",
    "https://docs.cloud.google.com/docs/get-started"
  ],
  "CLOUDMAP": [
    "Document",
    "Google Cloud — Compare AWS, Azure and Google Cloud services",
    "https://docs.cloud.google.com/docs/get-started/aws-azure-gcp-service-comparison"
  ],
  "WA": [
    "Document",
    "AWS Well-Architected Framework",
    "https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html"
  ],
  "DOCKER": [
    "Course",
    "Docker Learn — Get started with Docker containers",
    "https://docs.docker.com/learn/paths/get-started-with-docker-containers/"
  ],
  "COMPOSE": [
    "Document",
    "Docker — Compose documentation",
    "https://docs.docker.com/compose/"
  ],
  "KUBE": [
    "Course",
    "Kubernetes — Learn Kubernetes Basics",
    "https://kubernetes.io/docs/tutorials/kubernetes-basics/"
  ],
  "PG": [
    "Course",
    "PostgreSQL — Official tutorial (select your installed version)",
    "https://www.postgresql.org/docs/current/tutorial.html"
  ],
  "INDEX": [
    "Document",
    "PostgreSQL — Index types",
    "https://www.postgresql.org/docs/current/indexes-types.html"
  ],
  "EXPLAIN": [
    "Document",
    "PostgreSQL — Using EXPLAIN",
    "https://www.postgresql.org/docs/current/using-explain.html"
  ],
  "TX": [
    "Document",
    "PostgreSQL — Transactions tutorial",
    "https://www.postgresql.org/docs/current/tutorial-transactions.html"
  ],
  "S3": [
    "Document",
    "AWS — Amazon S3 overview",
    "https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html"
  ],
  "REDIS": [
    "Document",
    "Redis — Key eviction",
    "https://redis.io/docs/latest/develop/reference/eviction/"
  ],
  "KAFKA": [
    "Document",
    "Apache Kafka — Introduction",
    "https://kafka.apache.org/intro/"
  ],
  "MIT": [
    "Course",
    "MIT 6.5840 — Distributed Systems (open course material, advanced)",
    "https://pdos.csail.mit.edu/6.5840/"
  ],
  "RAFT": [
    "Article",
    "Raft — Consensus algorithm and paper",
    "https://raft.github.io/"
  ],
  "UDS": [
    "Book",
    "Roberto Vitillo — Understanding Distributed Systems (author site; book purchase may be needed)",
    "https://understandingdistributed.systems/"
  ],
  "DDIA2": [
    "Book",
    "Designing Data-Intensive Applications, second edition (publisher; separate from supplied edition)",
    "https://www.oreilly.com/library/view/designing-data-intensive-applications/9781098119058/"
  ],
  "VPC": [
    "Document",
    "AWS — What is Amazon VPC?",
    "https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html"
  ],
  "VPCBASE": [
    "Document",
    "AWS — VPC basics",
    "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html"
  ],
  "AZVNET": [
    "Document",
    "Azure — Virtual Network overview",
    "https://learn.microsoft.com/en-gb/azure/virtual-network/virtual-networks-overview"
  ],
  "GCVPC": [
    "Document",
    "Google Cloud — VPC overview",
    "https://docs.cloud.google.com/vpc/docs/overview"
  ],
  "GHA": [
    "Course",
    "GitHub Actions — Quickstart",
    "https://docs.github.com/en/actions/get-started/quickstart"
  ],
  "GHACON": [
    "Document",
    "GitHub Actions — Core concepts",
    "https://docs.github.com/en/actions/get-started/understand-github-actions"
  ],
  "OTEL": [
    "Document",
    "OpenTelemetry — Observability primer",
    "https://opentelemetry.io/docs/concepts/observability-primer/"
  ],
  "OWASP": [
    "Document",
    "OWASP Cheat Sheet Series",
    "https://cheatsheetseries.owasp.org/"
  ],
  "IAM": [
    "Document",
    "AWS — IAM overview",
    "https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html"
  ],
  "SRE": [
    "Book",
    "Google SRE — First edition, free online",
    "https://sre.google/sre-book/table-of-contents/"
  ],
  "SREW": [
    "Book",
    "Google — The Site Reliability Workbook (free online)",
    "https://sre.google/workbook/table-of-contents/"
  ],
  "IDB": [
    "Document",
    "MDN — IndexedDB",
    "https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API"
  ],
  "SW": [
    "Document",
    "MDN — Service workers",
    "https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API"
  ],
  "AIE": [
    "Article",
    "Chip Huyen — Official AI Engineering companion and resource list",
    "https://github.com/chiphuyen/aie-book/blob/main/resources.md"
  ],
  "HFLLM": [
    "Course",
    "Hugging Face — LLM course",
    "https://huggingface.co/learn/llm-course/chapter1/1"
  ],
  "HFAGENT": [
    "Course",
    "Hugging Face — Agents course",
    "https://huggingface.co/learn/agents-course/en/unit0/introduction"
  ],
  "RETR": [
    "Document",
    "OpenAI — Retrieval guide",
    "https://developers.openai.com/api/docs/guides/retrieval"
  ],
  "PINE": [
    "Document",
    "Pinecone — Hybrid search",
    "https://docs.pinecone.io/guides/search/hybrid-search"
  ],
  "EVAL": [
    "Document",
    "OpenAI — Evaluation best practices",
    "https://developers.openai.com/api/docs/guides/evaluation-best-practices"
  ],
  "AGENT": [
    "Document",
    "OpenAI — Agents guide",
    "https://developers.openai.com/api/docs/guides/agents"
  ],
  "AISEC": [
    "Document",
    "OWASP — Top 10 for LLM applications",
    "https://owasp.org/projects/top-10-for-large-language-model-applications"
  ],
  "V01": [
    "Video",
    "What happens when you type a URL into your browser? (ByteByteGo)",
    "https://www.youtube.com/watch?v=AlkDbnbv7dk"
  ],
  "V02": [
    "Video",
    "REST API pros and cons (Hussein Nasser)",
    "https://www.youtube.com/watch?v=M3XQ6yEC51Q"
  ],
  "V03": [
    "Video",
    "Docker tutorial for beginners (TechWorld with Nana; use selected sections)",
    "https://www.youtube.com/watch?v=3c-iBn73dDE"
  ],
  "V04": [
    "Video",
    "Kubernetes tutorial for beginners (TechWorld with Nana; use selected sections)",
    "https://www.youtube.com/watch?v=X48VuDVv0do"
  ],
  "V05": [
    "Video",
    "Database indexing (Hussein Nasser)",
    "https://www.youtube.com/watch?v=YirvKh1jP9k"
  ],
  "V06": [
    "Video",
    "B-tree versus B+ tree (Hussein Nasser, advanced)",
    "https://www.youtube.com/watch?v=a1Z40OC553Y"
  ],
  "V07": [
    "Video",
    "Cache systems every developer should know",
    "https://www.youtube.com/watch?v=dGAgxozNWFE"
  ],
  "V08": [
    "Video",
    "Rate limiter system design: token bucket, leaky bucket and scaling",
    "https://www.youtube.com/watch?v=YXkOdWBwqaA"
  ],
  "V09": [
    "Video",
    "MIT distributed systems — Fault tolerance: Raft (1), advanced",
    "https://www.youtube.com/watch?v=64Zp3tzNbpE"
  ],
  "V10": [
    "Video",
    "Create a custom VPC on AWS (watch, no paid resources necessary)",
    "https://www.youtube.com/watch?v=AKQ7FdEuWz4"
  ],
  "V11": [
    "Video",
    "OWASP API Security Top 10 course (selected sections)",
    "https://www.youtube.com/watch?v=YYe0FdfdgDU"
  ],
  "V12": [
    "Video",
    "SREcon — Service levels and error budgets",
    "https://www.youtube.com/watch?v=iOoxtpVBQ4I"
  ],
  "V13": [
    "Video",
    "Andrej Karpathy — Intro to large language models",
    "https://www.youtube.com/watch?v=zjkBMFhNj_g"
  ],
  "V14": [
    "Video",
    "IBM Technology — What is retrieval-augmented generation?",
    "https://www.youtube.com/watch?v=T-D1OfcDW1M"
  ],
  "V15": [
    "Video",
    "Hugging Face — Welcome to the agents course",
    "https://www.youtube.com/watch?v=iLVyYDbdSmM"
  ],
  "BBG": [
    "Video",
    "ByteByteGo video channel (select the current design topic)",
    "https://www.youtube.com/channel/UCZgt6AzoyjslHTC9dz0UoTw"
  ],
  "HN": [
    "Video",
    "Hussein Nasser video channel (supplemental backend engineering)",
    "https://www.youtube.com/channel/UC_ML5xP23TOWKUcc-oAE_Eg"
  ],
  "DOCKVOLUME": [
    "Document",
    "Docker — Volumes",
    "https://docs.docker.com/engine/storage/volumes/"
  ],
  "DOCKBUILD": [
    "Document",
    "Docker — Multi-stage builds",
    "https://docs.docker.com/build/building/multi-stage/"
  ],
  "DOCKLIMIT": [
    "Document",
    "Docker — Resource constraints",
    "https://docs.docker.com/engine/containers/resource_constraints/"
  ],
  "COMPNET": [
    "Document",
    "Docker Compose — Networking",
    "https://docs.docker.com/compose/how-tos/networking/"
  ],
  "COMPHEALTH": [
    "Document",
    "Docker Compose — Control startup order",
    "https://docs.docker.com/compose/how-tos/startup-order/"
  ],
  "KCOMP": [
    "Document",
    "Kubernetes — Cluster components",
    "https://kubernetes.io/docs/concepts/overview/components/"
  ],
  "KDEP": [
    "Document",
    "Kubernetes — Deployments",
    "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/"
  ],
  "KSVC": [
    "Document",
    "Kubernetes — Services",
    "https://kubernetes.io/docs/concepts/services-networking/service/"
  ],
  "KPROBE": [
    "Document",
    "Kubernetes — Startup, readiness and liveness probes",
    "https://kubernetes.io/docs/concepts/workloads/pods/probes/"
  ],
  "KRES": [
    "Document",
    "Kubernetes — Resource management",
    "https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/"
  ],
  "KDEBUG": [
    "Document",
    "Kubernetes — Debug Pods",
    "https://kubernetes.io/docs/tasks/debug/debug-application/debug-pods/"
  ],
  "MINI": [
    "Document",
    "Minikube — Load local images",
    "https://minikube.sigs.k8s.io/docs/handbook/pushing/"
  ],
  "PGFK": [
    "Document",
    "PostgreSQL 16 — Constraints",
    "https://www.postgresql.org/docs/16/ddl-constraints.html"
  ],
  "PGINDEX": [
    "Document",
    "PostgreSQL 16 — Indexes",
    "https://www.postgresql.org/docs/16/indexes.html"
  ],
  "PGPLAN": [
    "Document",
    "PostgreSQL 16 — Using EXPLAIN",
    "https://www.postgresql.org/docs/16/using-explain.html"
  ],
  "PGISO": [
    "Document",
    "PostgreSQL 16 — Transaction isolation",
    "https://www.postgresql.org/docs/16/transaction-iso.html"
  ],
  "PGREPL": [
    "Document",
    "PostgreSQL 16 — Standby servers and replication",
    "https://www.postgresql.org/docs/16/warm-standby.html"
  ],
  "PGPART": [
    "Document",
    "PostgreSQL 16 — Table partitioning",
    "https://www.postgresql.org/docs/16/ddl-partitioning.html"
  ],
  "PGSTAT": [
    "Document",
    "PostgreSQL 16 — Monitoring statistics",
    "https://www.postgresql.org/docs/16/monitoring-stats.html"
  ],
  "PGDUMP": [
    "Document",
    "PostgreSQL 16 — SQL dump and restore",
    "https://www.postgresql.org/docs/16/backup-dump.html"
  ],
  "PGPITR": [
    "Document",
    "PostgreSQL 16 — Point-in-time recovery",
    "https://www.postgresql.org/docs/16/continuous-archiving.html"
  ],
  "PGCDC": [
    "Document",
    "PostgreSQL 16 — Logical replication",
    "https://www.postgresql.org/docs/16/logical-replication.html"
  ],
  "STORETYPES": [
    "Document",
    "AWS — Storage service interfaces",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-storage-services-overview/welcome.html"
  ],
  "S3URL": [
    "Document",
    "AWS S3 — Presigned URLs",
    "https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html"
  ],
  "S3MULTI": [
    "Document",
    "AWS S3 — Multipart upload",
    "https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html"
  ],
  "S3LIFE": [
    "Document",
    "AWS S3 — Lifecycle rules",
    "https://docs.aws.amazon.com/AmazonS3/latest/userguide/intro-lifecycle-rules.html"
  ],
  "OLAP": [
    "Document",
    "Microsoft Learn — OLAP workloads",
    "https://learn.microsoft.com/en-us/azure/architecture/data-guide/relational-data/online-analytical-processing"
  ],
  "BIGDATA": [
    "Document",
    "Microsoft Learn — Big data architectures",
    "https://learn.microsoft.com/en-us/azure/architecture/databases/guide/big-data-architectures"
  ],
  "PARQUET": [
    "Document",
    "Apache Parquet — Overview",
    "https://parquet.apache.org/docs/overview/"
  ],
  "ALB": [
    "Document",
    "AWS — Application Load Balancer",
    "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/introduction.html"
  ],
  "NLB": [
    "Document",
    "AWS — Network Load Balancer",
    "https://docs.aws.amazon.com/elasticloadbalancing/latest/network/introduction.html"
  ],
  "ASG": [
    "Document",
    "AWS — EC2 Auto Scaling",
    "https://docs.aws.amazon.com/autoscaling/ec2/userguide/what-is-amazon-ec2-auto-scaling.html"
  ],
  "CACHEASIDE": [
    "Document",
    "Azure Architecture Center — Cache-aside pattern",
    "https://learn.microsoft.com/en-us/azure/architecture/patterns/cache-aside"
  ],
  "REDISTTL": [
    "Document",
    "Redis — EXPIRE command and expiration",
    "https://redis.io/docs/latest/commands/expire/"
  ],
  "OUTBOX": [
    "Document",
    "AWS Prescriptive Guidance — Transactional outbox pattern",
    "https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html"
  ],
  "STRIPEHOOK": [
    "Document",
    "Stripe — Webhooks (provider-specific example)",
    "https://docs.stripe.com/webhooks"
  ],
  "RLREDIS": [
    "Course",
    "Redis — Rate limiting tutorial",
    "https://redis.io/tutorials/howtos/ratelimiting/"
  ],
  "R429": [
    "Document",
    "RFC 6585 — Additional HTTP status codes (429)",
    "https://www.rfc-editor.org/rfc/rfc6585#section-4"
  ],
  "RETRYAFTER": [
    "Document",
    "MDN — Retry-After header",
    "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Retry-After"
  ],
  "SREOVER": [
    "Book",
    "Google SRE — Handling overload",
    "https://sre.google/sre-book/handling-overload/"
  ],
  "SRECASC": [
    "Book",
    "Google SRE — Addressing cascading failures",
    "https://sre.google/sre-book/addressing-cascading-failures/"
  ],
  "SREMON": [
    "Book",
    "Google SRE — Monitoring distributed systems",
    "https://sre.google/sre-book/monitoring-distributed-systems/"
  ],
  "K6TEST": [
    "Document",
    "Grafana k6 — Load testing types",
    "https://grafana.com/docs/k6/latest/testing-guides/test-types/"
  ],
  "ARCHSTYLE": [
    "Document",
    "Azure Architecture Center — Architecture styles",
    "https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/"
  ],
  "STRANGLER": [
    "Document",
    "Azure Architecture Center — Strangler fig pattern",
    "https://learn.microsoft.com/en-us/azure/architecture/patterns/strangler-fig"
  ],
  "BFF": [
    "Document",
    "Azure Architecture Center — Backends for Frontends",
    "https://learn.microsoft.com/en-us/azure/architecture/patterns/backends-for-frontends"
  ],
  "BREAKER": [
    "Document",
    "Azure Architecture Center — Circuit breaker",
    "https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker"
  ],
  "BULKHEAD": [
    "Document",
    "Azure Architecture Center — Bulkhead pattern",
    "https://learn.microsoft.com/en-us/azure/architecture/patterns/bulkhead"
  ],
  "GRPC": [
    "Document",
    "gRPC — Core concepts",
    "https://grpc.io/docs/what-is-grpc/core-concepts/"
  ],
  "GRAPHQL": [
    "Course",
    "GraphQL — Learn the basics",
    "https://graphql.org/learn/"
  ],
  "IDBHOW": [
    "Document",
    "MDN — Using IndexedDB",
    "https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API/Using_IndexedDB"
  ],
  "BGSync": [
    "Document",
    "MDN — Background Synchronization API (check compatibility)",
    "https://developer.mozilla.org/en-US/docs/Web/API/Background_Synchronization_API"
  ],
  "IFMATCH": [
    "Document",
    "MDN — If-Match header",
    "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/If-Match"
  ],
  "POSTGIS": [
    "Document",
    "PostGIS — ST_DWithin",
    "https://postgis.net/docs/ST_DWithin.html"
  ],
  "VSTORE": [
    "Video",
    "IBM Technology — Block vs. File Storage",
    "https://www.youtube.com/watch?v=PmxWTTpXNLI"
  ],
  "VLAKE": [
    "Video",
    "IBM Technology — Data Lakehouses Explained",
    "https://www.youtube.com/watch?v=Enu-EH7RHHM"
  ],
  "VLB": [
    "Video",
    "IBM Technology — What is a Load Balancer?",
    "https://www.youtube.com/watch?v=sCR3SAVdyCc"
  ],
  "VCACHE": [
    "Video",
    "Basic Caching Techniques Explained (Hussein Nasser)",
    "https://www.youtube.com/watch?v=ccemOqDrc2I"
  ],
  "VMICRO": [
    "Video",
    "IBM Technology — What are Microservices?",
    "https://www.youtube.com/watch?v=CdBtNQZH8a4"
  ],
  "SQSDEL": [
    "Document",
    "AWS SQS — At-least-once delivery",
    "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues-at-least-once-delivery.html"
  ],
  "SQSVIS": [
    "Document",
    "AWS SQS — Visibility timeout",
    "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html"
  ],
  "SQSDLQ": [
    "Document",
    "AWS SQS — Dead-letter queues",
    "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html"
  ],
  "VKAFKA": [
    "Video",
    "IBM Technology — What is Kafka?",
    "https://www.youtube.com/watch?v=aj9CDZm0Glc"
  ],
  "VKAFTOP": [
    "Video",
    "Confluent — Introduction to Event Terms and Roles",
    "https://www.youtube.com/watch?v=pU9j-kqWpOo"
  ],
  "VROUTE": [
    "Document",
    "AWS VPC — Route tables",
    "https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Route_Tables.html"
  ],
  "VNAT": [
    "Document",
    "AWS VPC — NAT gateways",
    "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html"
  ],
  "VSG": [
    "Document",
    "AWS VPC — Security groups",
    "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-groups.html"
  ],
  "VNACL": [
    "Document",
    "AWS VPC — Network ACLs",
    "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html"
  ],
  "VVPN": [
    "Document",
    "AWS — Site-to-Site VPN",
    "https://docs.aws.amazon.com/vpn/latest/s2svpn/VPC_VPN.html"
  ],
  "VPL": [
    "Document",
    "AWS PrivateLink — Concepts",
    "https://docs.aws.amazon.com/vpc/latest/privatelink/concepts.html"
  ],
  "GHASEC": [
    "Document",
    "GitHub Actions — Secure use reference",
    "https://docs.github.com/en/actions/reference/security/secure-use"
  ],
  "TFSTATE": [
    "Document",
    "HashiCorp Terraform — State",
    "https://developer.hashicorp.com/terraform/language/state"
  ],
  "OIDC": [
    "Document",
    "OpenID Connect Core 1.0",
    "https://openid.net/specs/openid-connect-core-1_0.html"
  ],
  "OAUTHBCP": [
    "Document",
    "RFC 9700 — OAuth 2.0 security best current practice",
    "https://www.rfc-editor.org/rfc/rfc9700.html"
  ],
  "PASSHASH": [
    "Document",
    "OWASP — Password storage cheat sheet",
    "https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html"
  ],
  "TLSCS": [
    "Document",
    "OWASP — Transport layer security cheat sheet",
    "https://cheatsheetseries.owasp.org/cheatsheets/Transport_Layer_Security_Cheat_Sheet.html"
  ],
  "SQLSAFE": [
    "Document",
    "OWASP — SQL injection prevention",
    "https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html"
  ],
  "SSRFS": [
    "Document",
    "OWASP — SSRF prevention",
    "https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html"
  ],
  "CSRFS": [
    "Document",
    "OWASP — CSRF prevention",
    "https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html"
  ],
  "PGRLS": [
    "Document",
    "PostgreSQL 16 — Row security policies",
    "https://www.postgresql.org/docs/16/ddl-rowsecurity.html"
  ],
  "OTELE": [
    "Document",
    "OpenTelemetry — Signals",
    "https://opentelemetry.io/docs/concepts/signals/"
  ],
  "SRESLO": [
    "Book",
    "Google SRE Workbook — Implementing SLOs",
    "https://sre.google/workbook/implementing-slos/"
  ],
  "SREPOST": [
    "Book",
    "Google SRE — Postmortem culture",
    "https://sre.google/sre-book/postmortem-culture/"
  ],
  "FINOPS": [
    "Document",
    "FinOps Foundation — Framework",
    "https://www.finops.org/framework/"
  ],
  "AWSBUD": [
    "Document",
    "AWS Cost Management — Budgets",
    "https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html"
  ],
  "AISO": [
    "Document",
    "OpenAI — Structured outputs",
    "https://developers.openai.com/api/docs/guides/structured-outputs"
  ],
  "AITOOL": [
    "Document",
    "OpenAI — Function calling",
    "https://developers.openai.com/api/docs/guides/function-calling"
  ],
  "AICACHE": [
    "Document",
    "OpenAI — Prompt caching",
    "https://developers.openai.com/api/docs/guides/prompt-caching"
  ],
  "AILAT": [
    "Document",
    "OpenAI — Latency optimization",
    "https://developers.openai.com/api/docs/guides/latency-optimization"
  ],
  "AIRATE": [
    "Document",
    "OpenAI — Rate limits",
    "https://developers.openai.com/api/docs/guides/rate-limits"
  ],
  "AIDATA": [
    "Document",
    "OpenAI — Data controls (review actual contract and settings)",
    "https://developers.openai.com/api/docs/guides/your-data"
  ],
  "LANGGRAPH": [
    "Document",
    "LangGraph — Overview",
    "https://docs.langchain.com/oss/python/langgraph/overview"
  ],
  "LANGSMITH": [
    "Document",
    "LangSmith — Evaluation",
    "https://docs.langchain.com/langsmith/evaluation"
  ],
  "MCPNOV": [
    "Document",
    "MCP specification (2025-11-25 edition)",
    "https://modelcontextprotocol.io/specification/2025-11-25"
  ],
  "PEFT": [
    "Document",
    "Hugging Face — PEFT documentation",
    "https://huggingface.co/docs/peft/index"
  ]
};

export const syllabus:SyllabusDay[][] = [
  [
    {
      "module": "m01",
      "caseStudy": false,
      "title": "Explore complete software systems",
      "minutes": 120,
      "objective": "Trace a field-service job assignment, an e-commerce order, ITSM support ticket, ERP stock transaction and an AI document question. Draw one small system with API and storage; explain which components are optional.",
      "prerequisites": "Earlier lessons are recommended, not required. Use the linked references to refresh prerequisites.",
      "concepts": [
        {
          "name": "Client",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "frontend",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "backend",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "API",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "endpoint",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "request",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "response",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "server",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "web server",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "application server",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "database",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "persistent storage",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "process",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "development/staging/production",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Functional requirements",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "non-functional requirements",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "business vs technical requirements",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "system boundary",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "data flow vs control flow",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "logical vs deployment architecture",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "integration",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "HLD vs LLD",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "failure domains preview",
          "priority": "Advanced",
          "difficulty": "Hard"
        }
      ],
      "books": "Xu 1, 3; DDIA 1",
      "sourceIds": [
        "WEB",
        "DESIGN",
        "ARCHGUIDE",
        "V01"
      ],
      "status": "ready"
    },
    {
      "module": "m01",
      "caseStudy": false,
      "title": "Design a URL shortener",
      "minutes": 120,
      "objective": "Design a short-link service from requirements, with a stated traffic estimate and failure scenario. Start with one service and database; justify the first scaling change.",
      "prerequisites": "Earlier lessons are recommended, not required. Use the linked references to refresh prerequisites.",
      "concepts": [
        {
          "name": "Scope",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "assumptions",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "read/write workload",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "latency",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "throughput",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "availability",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "API contract",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "data model",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "unique ID",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Capacity estimation (average/peak requests and storage)",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "URL redirect",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "unique constraint",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "collision handling",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "trade-offs",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "Base62",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "distributed ID generation",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "collision probability",
          "priority": "Advanced",
          "difficulty": "Hard"
        }
      ],
      "books": "Xu 2, 3, 7, 8; DDIA 1",
      "sourceIds": [
        "DESIGN",
        "REST",
        "BBG"
      ],
      "status": "ready"
    },
    {
      "module": "m02",
      "caseStudy": false,
      "title": "Find a server: IP, ports and DNS",
      "minutes": 120,
      "objective": "Use dig/nslookup, ss -ltn and curl on a local API; distinguish DNS failure from wrong port. No external infrastructure required.",
      "prerequisites": "Earlier lessons are recommended, not required. Use the linked references to refresh prerequisites.",
      "concepts": [
        {
          "name": "Internet vs web",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "ISP",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "IPv4",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "IPv6",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "public/private IP",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "static/dynamic IP",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "localhost",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "domain",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "subdomain",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "URL",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "ports",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "sockets",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "DHCP",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Packets and packet switching",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "DNS resolver",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "root/TLD/authoritative nameserver",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "A/AAAA/CNAME/MX/TXT records",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "DNS caching and TTL",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "connection refusal",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "MAC address",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "ARP",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "DNSSEC",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "encrypted DNS",
          "priority": "Advanced",
          "difficulty": "Hard"
        }
      ],
      "books": "Xu 1; DDIA 8 (network failures)",
      "sourceIds": [
        "WEB",
        "DNS",
        "NETBOOK",
        "HN"
      ],
      "status": "ready"
    },
    {
      "module": "m02",
      "caseStudy": false,
      "title": "Communicate: HTTP, TCP and TLS",
      "minutes": 120,
      "objective": "Read browser Network and curl -v output; classify 401/403/404/500, certificate errors and transport refusal. Compare TCP and QUIC paths at a conceptual level.",
      "prerequisites": "Earlier lessons are recommended, not required. Use the linked references to refresh prerequisites.",
      "concepts": [
        {
          "name": "HTTP/HTTPS",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "methodology of HTTP request/response",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "methods",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "status codes",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "headers",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "body/payload",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "cookies",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "TLS certificate",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "TCP/IP model",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "TCP",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "UDP",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "TCP handshake",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "connection establishment/termination",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "keep-alive",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "TLS validation",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "diagnose protocol failures",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "OSI model",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "HTTP/2 multiplexing",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "HTTP/3 and QUIC",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "TLS handshake internals",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "SSL history",
          "priority": "Advanced",
          "difficulty": "Hard"
        }
      ],
      "books": "Xu 1; DDIA 8",
      "sourceIds": [
        "HTTP",
        "NETBOOK",
        "CORS",
        "V01"
      ],
      "status": "ready"
    },
    {
      "module": "m02",
      "caseStudy": false,
      "title": "Trace production traffic and real-time updates",
      "minutes": 120,
      "objective": "Use request simulator; diagnose 502 and buffered streaming; choose SSE vs WebSocket vs webhooks for three realistic applications.",
      "prerequisites": "Earlier lessons are recommended, not required. Use the linked references to refresh prerequisites.",
      "concepts": [
        {
          "name": "Router",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "switch",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "gateway",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "proxy",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "CDN",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "edge",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "origin",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "ingress/egress",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "NAT",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "network hop",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "WAF preview",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Forward/reverse proxy",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "API gateway",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "load balancer",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "DNS routing",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "polling",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "long polling",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "SSE",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "WebSocket",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "webhook",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "streaming",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "latency",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "bandwidth",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "throughput",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "RTT",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "connection/request timeout",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "Packet loss",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "jitter",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "proxy buffering",
          "priority": "Advanced",
          "difficulty": "Hard"
        }
      ],
      "books": "Xu 1, 10, 12; DDIA 8",
      "sourceIds": [
        "CDN",
        "LB",
        "SSE",
        "WS",
        "NETBOOK"
      ],
      "status": "ready"
    }
  ],
  [
    {
      "module": "m03",
      "caseStudy": false,
      "title": "Frontend and backend architecture",
      "minutes": 120,
      "objective": "Compare public catalogue page and private field-service dashboard; measure one slow UI with DevTools and explain what changes server load.",
      "prerequisites": "Earlier lessons are recommended, not required. Use the linked references to refresh prerequisites.",
      "concepts": [
        {
          "name": "CSR",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "SSR",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "SSG",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "hydration",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "component state",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "shared client state",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "server state",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Client-side caching",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "Cache-Control",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "ETag",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "conditional GET",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "Core Web Vitals (LCP/INP/CLS)",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "lazy loading",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "code splitting",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "Micro-frontends",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "prefetching",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "service worker strategy",
          "priority": "Advanced",
          "difficulty": "Hard"
        }
      ],
      "books": "Xu 1; DDIA 1",
      "sourceIds": [
        "STATE",
        "CACHE",
        "VITALS",
        "SW"
      ],
      "status": "ready"
    },
    {
      "module": "m03",
      "caseStudy": false,
      "title": "API design and communication",
      "minutes": 120,
      "objective": "Write a work-order API contract with validation, response codes and pagination. Decide when a long task returns 202 and a job status URL.",
      "prerequisites": "Earlier lessons are recommended, not required. Use the linked references to refresh prerequisites.",
      "concepts": [
        {
          "name": "Resource",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "URI",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "REST",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "JSON",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "endpoint",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "request schema",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "response schema",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "status code",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "CRUD",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "middleware",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "REST resource modelling",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "validation",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "error formats",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "pagination (offset/cursor)",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "filtering",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "sorting",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "OpenAPI",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "versioning",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "backwards compatibility",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "sync vs async",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "GraphQL",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "RPC/gRPC",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "Protocol Buffers",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "content negotiation",
          "priority": "Advanced",
          "difficulty": "Hard"
        }
      ],
      "books": "Xu 3, 8; DDIA 4",
      "sourceIds": [
        "REST",
        "APIIMPL",
        "HTTP",
        "V02"
      ],
      "status": "ready"
    },
    {
      "module": "m03",
      "caseStudy": false,
      "title": "API authentication and reliability",
      "minutes": 120,
      "objective": "Secure a job endpoint and design safe duplicate payment/webhook handling. Identify why two authenticated users may have different permissions.",
      "prerequisites": "Earlier lessons are recommended, not required. Use the linked references to refresh prerequisites.",
      "concepts": [
        {
          "name": "Authentication vs authorization",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "sessions",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "access token",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "refresh token",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "JWT",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "API key",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "TLS",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "secure cookie",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Per-object authorization",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "OAuth 2.0 vs OIDC",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "idempotency key",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "webhook signature verification and replay check",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "CORS",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "CSRF",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "retries/timeouts",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "OAuth flows and PKCE internals",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "token revocation strategies",
          "priority": "Advanced",
          "difficulty": "Hard"
        }
      ],
      "books": "DDIA 8 (failure); Xu 3",
      "sourceIds": [
        "AUTH",
        "APISEC",
        "IDEM",
        "WEBHOOK",
        "CORS",
        "OWASP"
      ],
      "status": "ready"
    },
    {
      "module": "m04",
      "caseStudy": false,
      "title": "Servers and cloud computing",
      "minutes": 120,
      "objective": "Inspect Linux ports, processes, CPU, and memory; compare running API locally, on a VM and on managed hosting.",
      "prerequisites": "Earlier lessons are recommended, not required. Use the linked references to refresh prerequisites.",
      "concepts": [
        {
          "name": "Bare metal",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "data centre",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "CPU",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "vCPU",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "GPU",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "RAM",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "disk",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "OS",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "process",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "thread",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "on-premises",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "public/private/hybrid/multi-cloud",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "VM",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "region",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "availability zone",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Virtualization",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "hypervisor",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "VM image",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "instance",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "resource isolation",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "concurrency vs parallelism",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "event loop",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "fault domains",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "shared responsibility",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "CPU-bound vs I/O-bound scheduling",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "NUMA awareness",
          "priority": "Advanced",
          "difficulty": "Hard"
        }
      ],
      "books": "DDIA 1; Xu 1",
      "sourceIds": [
        "AZLEARN",
        "AWSLEARN",
        "GCLEARN",
        "CLOUDMAP"
      ],
      "status": "ready"
    },
    {
      "module": "m04",
      "caseStudy": false,
      "title": "Hosting and deployment models",
      "minutes": 120,
      "objective": "Choose hosting for Atlas or AI Knowledge Workspace: static UI, API, database and long-running ingestion jobs. Compare free local study vs paid deployment.",
      "prerequisites": "Earlier lessons are recommended, not required. Use the linked references to refresh prerequisites.",
      "concepts": [
        {
          "name": "IaaS",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "PaaS",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "SaaS",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "FaaS",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "CaaS",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "managed vs self-hosted",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "serverless",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "cloud/edge functions",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "worker",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "event trigger",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Cold start",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "execution limit",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "pay-per-use",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "scale-to-zero vs always-running",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "managed database",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "resource lifecycles",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "region/AZ selection",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "shared responsibility",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "Multi-cloud portability",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "infrastructure-as-code preview",
          "priority": "Advanced",
          "difficulty": "Hard"
        }
      ],
      "books": "Xu 1; DDIA 1",
      "sourceIds": [
        "AZLEARN",
        "GCLEARN",
        "CLOUDMAP",
        "WA"
      ],
      "status": "ready"
    }
  ],
  [
    {
      "module": "m05",
      "caseStudy": false,
      "title": "Images, containers and volumes",
      "minutes": 120,
      "objective": "Build and run an API container; observe that deleting a container does not delete a separately mounted volume. Use non-secret configuration.",
      "prerequisites": "Earlier lessons are recommended, not required. Use the linked references to refresh prerequisites.",
      "concepts": [
        {
          "name": "Container",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "image",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Docker Engine",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "runtime",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Dockerfile",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "base image",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "layer",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "build context",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "lifecycle",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "environment variable",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "port mapping",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Containers vs VMs",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "bind mount",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "named volume",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "ephemeral writable layer",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "resource limit",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "build reproducibility",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "multi-stage build",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "Namespaces and cgroups",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "image digest and signing",
          "priority": "Advanced",
          "difficulty": "Hard"
        }
      ],
      "books": "DDIA 1 (operability)",
      "sourceIds": [
        "DOCKER",
        "V03",
        "DOCKVOLUME",
        "DOCKBUILD",
        "DOCKLIMIT"
      ],
      "status": "ready"
    },
    {
      "module": "m05",
      "caseStudy": false,
      "title": "Compose, networks and registries",
      "minutes": 120,
      "objective": "Run API plus Postgres locally; fix DB_HOST=localhost by using service DNS. Check network and persistence before changing configuration.",
      "prerequisites": "Earlier lessons are recommended, not required. Use the linked references to refresh prerequisites.",
      "concepts": [
        {
          "name": "Compose file",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "service",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "registry",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "repository",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "tag",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Docker Hub",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "container log",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "default bridge network",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Service discovery",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "container DNS",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "host vs bridge networking",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "health check",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "startup dependency vs readiness",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "restart policy",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "network isolation",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "Rootless containers",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "image scanning",
          "priority": "Advanced",
          "difficulty": "Hard"
        }
      ],
      "books": "DDIA 1 (operability)",
      "sourceIds": [
        "COMPOSE",
        "DOCKER",
        "V03",
        "COMPNET",
        "COMPHEALTH"
      ],
      "status": "ready"
    },
    {
      "module": "m05",
      "caseStudy": false,
      "title": "Kubernetes, regions and availability zones",
      "minutes": 120,
      "objective": "Use local Minikube or a conceptual manifest; delete a pod and describe why it is replaced. Distinguish Kubernetes Service from application business service.",
      "prerequisites": "Earlier lessons are recommended, not required. Use the linked references to refresh prerequisites.",
      "concepts": [
        {
          "name": "Orchestration",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "cluster",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "control plane",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "node",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "pod",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Deployment",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "ReplicaSet",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Service",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "namespace",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Desired state",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "scheduling",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "scaling replicas",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "ConfigMap",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "Secret",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "Ingress",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "health/readiness/liveness",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "region and AZ failure domains",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "Gateway API",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "StatefulSet",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "persistent volume claim",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "cluster autoscaler",
          "priority": "Advanced",
          "difficulty": "Hard"
        }
      ],
      "books": "DDIA 1; Xu 1",
      "sourceIds": [
        "KUBE",
        "WA",
        "V04",
        "KCOMP",
        "KDEP",
        "KSVC",
        "KPROBE",
        "MINI"
      ],
      "status": "ready"
    },
    {
      "module": "m05",
      "caseStudy": false,
      "title": "Deploy and observe a containerized service",
      "minutes": 120,
      "objective": "Deploy two replicas in a local cluster and update the image; diagnose a bad image tag or misconfigured readiness probe.",
      "prerequisites": "Earlier lessons are recommended, not required. Use the linked references to refresh prerequisites.",
      "concepts": [
        {
          "name": "Resource requests and limits",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "rolling update",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "image version",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "kubectl",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "logs",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "events",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Service routing",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "rollout status",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "probe diagnosis",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "secret injection",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "CI image build",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "Horizontal Pod Autoscaler",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "service mesh preview",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "policy enforcement",
          "priority": "Advanced",
          "difficulty": "Hard"
        }
      ],
      "books": "DDIA 1",
      "sourceIds": [
        "KUBE",
        "DOCKER",
        "GHACON",
        "KDEP",
        "KPROBE",
        "KRES",
        "KDEBUG"
      ],
      "status": "ready"
    },
    {
      "module": "m05",
      "caseStudy": false,
      "title": "Container troubleshooting and platform selection",
      "minutes": 120,
      "objective": "Review incident logs and choose the smallest viable hosting platform for a small API. Explain when Kubernetes adds unnecessary complexity.",
      "prerequisites": "Earlier lessons are recommended, not required. Use the linked references to refresh prerequisites.",
      "concepts": [
        {
          "name": "Docker Compose vs Kubernetes",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "dev/staging/prod",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "VM vs managed containers",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "failure boundaries",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "CrashLoopBackOff",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "OOM",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "data persistence",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "horizontal replicas",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "rollback",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "cost/operational trade-off",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "Multi-AZ scheduling and disruption budgets",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "container supply chain",
          "priority": "Advanced",
          "difficulty": "Hard"
        }
      ],
      "books": "Xu 1; DDIA 1",
      "sourceIds": [
        "KUBE",
        "COMPOSE",
        "WA",
        "CLOUDMAP",
        "KDEBUG",
        "KRES",
        "DOCKLIMIT"
      ],
      "status": "ready"
    }
  ],
  [
    {
      "module": "m06",
      "caseStudy": false,
      "title": "SQL, NoSQL and schemas",
      "minutes": 120,
      "objective": "Model customers, work orders and technicians; compare relational and document data for different queries. Explain why a vector store is not a general transaction database.",
      "prerequisites": "Earlier lessons are recommended, not required. Use the linked references to refresh prerequisites.",
      "concepts": [
        {
          "name": "DBMS",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "relational",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "SQL",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "NoSQL",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "document",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "key-value",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "wide-column",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "graph",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "time-series",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "vector database",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "table",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "row",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "column",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "schema",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "PK/FK",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Relationships",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "constraints",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "normalization/denormalization",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "ORM/ODM",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "migrations",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "access-pattern design",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "unique IDs",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "Polyglot persistence",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "schema evolution across services",
          "priority": "Advanced",
          "difficulty": "Hard"
        }
      ],
      "books": "DDIA 2, 4; Xu 6 (key-value comparison)",
      "sourceIds": [
        "PG",
        "ARCHGUIDE",
        "DDIA2",
        "PGFK"
      ],
      "status": "ready"
    },
    {
      "module": "m06",
      "caseStudy": false,
      "title": "Indexes and query plans",
      "minutes": 120,
      "objective": "Run an EXPLAIN comparison on an orders query; choose a composite index and explain write/storage costs. Discuss a geo-query separately.",
      "prerequisites": "Earlier lessons are recommended, not required. Use the linked references to refresh prerequisites.",
      "concepts": [
        {
          "name": "Full table scan",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "index",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "query optimizer",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "selectivity",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "execution plan",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "index overhead",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "B-tree/B+ tree",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "hash/composite/unique/covering/partial indexes",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "full-text/inverted index",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "query plan with EXPLAIN",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "N+1",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "offset/cursor pagination",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "LSM-tree",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "Bloom filter",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "geohash/quadtree",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "spatial indexes",
          "priority": "Advanced",
          "difficulty": "Hard"
        }
      ],
      "books": "DDIA 3 (storage and retrieval); Xu 1 (scaling context)",
      "sourceIds": [
        "INDEX",
        "EXPLAIN",
        "V05",
        "V06",
        "PGINDEX",
        "PGPLAN"
      ],
      "status": "ready"
    },
    {
      "module": "m06",
      "caseStudy": false,
      "title": "Transactions, ACID and isolation",
      "minutes": 120,
      "objective": "Simulate two buyers attempting to reserve the last item; protect the invariant with atomic update or transaction and constraint.",
      "prerequisites": "Earlier lessons are recommended, not required. Use the linked references to refresh prerequisites.",
      "concepts": [
        {
          "name": "Transaction",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "atomicity",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "consistency",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "isolation",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "durability",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "commit",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "rollback",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Race condition",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "lost update",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "dirty/nonrepeatable/phantom reads",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "isolation levels",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "optimistic/pessimistic locking",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "concurrent stock purchase",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "deadlock",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "MVCC",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "Write-ahead log",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "serializability and write skew",
          "priority": "Advanced",
          "difficulty": "Hard"
        }
      ],
      "books": "DDIA 7; Xu 6",
      "sourceIds": [
        "TX",
        "PG",
        "MIT",
        "PGISO"
      ],
      "status": "ready"
    },
    {
      "module": "m06",
      "caseStudy": false,
      "title": "Replication, sharding and connection pools",
      "minutes": 120,
      "objective": "Explain stale read after write and exhausted connection pool; choose a key for evenly distributed orders without promising global consistency.",
      "prerequisites": "Earlier lessons are recommended, not required. Use the linked references to refresh prerequisites.",
      "concepts": [
        {
          "name": "Primary",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "replica",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "connection pool",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "failover",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "partition",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "shard",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Read replicas",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "synchronous/asynchronous replication",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "replication lag",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "horizontal/vertical partitioning",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "shard key",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "hot partition",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "strong vs eventual consistency",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "pool limits",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "managed DB",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "Consistent hashing",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "replication conflict resolution",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "quorum preview",
          "priority": "Advanced",
          "difficulty": "Hard"
        }
      ],
      "books": "DDIA 5, 6, 9; Xu 5, 6",
      "sourceIds": [
        "PG",
        "ARCH",
        "UDS",
        "PGREPL",
        "PGPART",
        "PGSTAT"
      ],
      "status": "ready"
    },
    {
      "module": "m06",
      "caseStudy": false,
      "title": "Database operations and data access review",
      "minutes": 120,
      "objective": "Review a database incident (slow reads and a failed migration). Explain evidence, fix, rollback and restore verification.",
      "prerequisites": "Earlier lessons are recommended, not required. Use the linked references to refresh prerequisites.",
      "concepts": [
        {
          "name": "Durability",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "backup",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "snapshot",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "restore",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "retention",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "migrations",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Point-in-time recovery",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "schema changes",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "connection saturation",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "read/write load",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "query tuning",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "rollback",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "Zero-downtime migration",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "change data capture preview",
          "priority": "Advanced",
          "difficulty": "Hard"
        }
      ],
      "books": "DDIA 3, 4, 5, 7; Xu 6",
      "sourceIds": [
        "PG",
        "EXPLAIN",
        "WA",
        "SREW",
        "PGDUMP",
        "PGPITR",
        "PGSTAT",
        "PGCDC"
      ],
      "status": "ready"
    }
  ],
  [
    {
      "module": "m07",
      "caseStudy": false,
      "title": "Object, block and file storage",
      "minutes": 120,
      "objective": "Design receipt/PDF and image storage with short-lived upload URLs, authorization, metadata and lifecycle. Draw storage and database roles.",
      "prerequisites": "Earlier lessons are recommended, not required. Use the linked references to refresh prerequisites.",
      "concepts": [
        {
          "name": "Object storage",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "bucket",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "key",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "metadata",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "block storage",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "file storage",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "storage classes",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "lifecycle policy",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "archive",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Presigned URL",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "multipart upload",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "versioning",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "durability vs availability",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "access permissions",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "backup vs replica",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "snapshot",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "PITR",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "Cross-region replication",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "storage throughput",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "content-addressed storage",
          "priority": "Advanced",
          "difficulty": "Hard"
        }
      ],
      "books": "Xu 15 (file synchronization); DDIA 3 (storage fundamentals)",
      "sourceIds": [
        "S3",
        "WA",
        "CLOUDMAP",
        "STORETYPES",
        "S3URL",
        "S3MULTI",
        "S3LIFE",
        "VSTORE"
      ],
      "status": "ready"
    },
    {
      "module": "m07",
      "caseStudy": false,
      "title": "Analytics and data pipelines",
      "minutes": 120,
      "objective": "Design nightly inventory reporting from order events; separate transaction database from analytical workloads.",
      "prerequisites": "Earlier lessons are recommended, not required. Use the linked references to refresh prerequisites.",
      "concepts": [
        {
          "name": "OLTP",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "OLAP",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "warehouse",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "data lake",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "lakehouse",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "batch",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "ETL",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "ELT",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "dataset",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Batch pipeline",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "extraction/transformation/load",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "schema evolution",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "partitioned datasets",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "BI reporting",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "data quality",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "Columnar formats",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "materialized views",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "data lineage",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "CDC and stream windows preview",
          "priority": "Advanced",
          "difficulty": "Hard"
        }
      ],
      "books": "DDIA 3, 4, 10, 11 (analytical storage, encoding, batch and stream)",
      "sourceIds": [
        "ARCHGUIDE",
        "MIT",
        "DDIA2",
        "OLAP",
        "BIGDATA",
        "PARQUET",
        "VLAKE"
      ],
      "status": "ready"
    },
    {
      "module": "m08",
      "caseStudy": false,
      "title": "Scaling and load balancing",
      "minutes": 120,
      "objective": "Estimate peak traffic and compare single instance vs multiple stateless instances behind a load balancer; simulate unavailable backends.",
      "prerequisites": "Earlier lessons are recommended, not required. Use the linked references to refresh prerequisites.",
      "concepts": [
        {
          "name": "Scale up/down/out/in",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "elasticity",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "autoscaling",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "stateful/stateless",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "bottleneck",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "utilization",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "RPS vs QPS",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "concurrent users",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "target group",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Capacity planning",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "L4 vs L7 load balancing",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "round robin/weighted/least connections/IP hash",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "sticky sessions",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "health checks",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "connection draining",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "TLS termination",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "service discovery",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "global load balancing",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "Consistent hashing",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "load shedding preview",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "multi-region complexity",
          "priority": "Advanced",
          "difficulty": "Hard"
        }
      ],
      "books": "Xu 1, 2, 5; DDIA 1 (scale, estimation, hashing and performance)",
      "sourceIds": [
        "LB",
        "WA",
        "ARCH",
        "ALB",
        "NLB",
        "ASG",
        "VLB"
      ],
      "status": "ready"
    },
    {
      "module": "m08",
      "caseStudy": false,
      "title": "Caching and freshness",
      "minutes": 120,
      "objective": "Add cache-aside for product lookup; compare TTLs and simulate stock updates to avoid serving misleading availability.",
      "prerequisites": "Earlier lessons are recommended, not required. Use the linked references to refresh prerequisites.",
      "concepts": [
        {
          "name": "Cache hit/miss",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "hit ratio",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "TTL",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "browser/CDN/application/distributed cache",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Redis/Memcached",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Cache-aside",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "read-through",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "write-through",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "write-back",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "LRU/LFU",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "invalidation",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "warming",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "stale data",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "stampede",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "penetration",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "Hot keys",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "distributed cache sizing",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "cache coherence",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "Bloom filter use for misses",
          "priority": "Advanced",
          "difficulty": "Hard"
        }
      ],
      "books": "Xu 1, 6 (cache and distributed key-value context); DDIA 3 (storage context)",
      "sourceIds": [
        "CACHE",
        "REDIS",
        "CDN",
        "CACHEASIDE",
        "REDISTTL",
        "VCACHE"
      ],
      "status": "ready"
    },
    {
      "module": "m08",
      "caseStudy": true,
      "title": "Case study: e-commerce inventory and checkout",
      "minutes": 120,
      "objective": "Produce a full architecture with request paths and two failure paths; explain which data must be strongly consistent and which may be cached.",
      "prerequisites": "Earlier lessons are recommended, not required. Use the linked references to refresh prerequisites.",
      "concepts": [
        {
          "name": "Catalogue",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "cart",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "inventory",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "payment",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "order",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "fulfillment",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "notification",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Identify traffic and read/write profile",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "design cache/index",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "inventory invariant",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "checkout idempotency",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "asynchronous notification",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "failure handling",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "Payment reconciliation",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "multi-region inventory contention",
          "priority": "Advanced",
          "difficulty": "Hard"
        }
      ],
      "books": "Xu 1, 3, 10 (scaling, design method, notifications); DDIA 7 (transactions)",
      "sourceIds": [
        "DESIGN",
        "IDEM",
        "ARCH",
        "WA",
        "OUTBOX",
        "STRIPEHOOK"
      ],
      "status": "ready"
    }
  ],
  [
    {
      "module": "m09",
      "caseStudy": false,
      "title": "Rate limiting and traffic protection",
      "minutes": 120,
      "objective": "Simulate 10-request burst and compare token-bucket behavior with fixed window. Decide identity and retry guidance; separate limits from authentication.",
      "prerequisites": "Earlier lessons are recommended, not required. Use the linked references to refresh prerequisites.",
      "concepts": [
        {
          "name": "Rate limiting",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "throttling",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "quota",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "burst",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "HTTP 429",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Retry-After",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "per-user/per-IP limit",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Fixed/sliding window",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "token/leaky bucket",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "distributed counter",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "fairness",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "concurrency limit",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "backpressure",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "admission control",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "load shedding",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "Approximate counters",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "distributed clock/skew challenges",
          "priority": "Advanced",
          "difficulty": "Hard"
        }
      ],
      "books": "Xu 4; DDIA 8 (limiter design and distributed timing/failure)",
      "sourceIds": [
        "HTTP",
        "ARCH",
        "V08",
        "APISEC",
        "RLREDIS",
        "R429",
        "RETRYAFTER",
        "SREOVER"
      ],
      "status": "ready"
    },
    {
      "module": "m09",
      "caseStudy": false,
      "title": "Performance diagnosis",
      "minutes": 120,
      "objective": "Read timing/percentile traces and identify whether frontend, DB, network or CPU dominates. Propose a measurement before changing architecture.",
      "prerequisites": "Earlier lessons are recommended, not required. Use the linked references to refresh prerequisites.",
      "concepts": [
        {
          "name": "Response time",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "latency",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "throughput",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "percentile (p50/p95/p99)",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "tail latency",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "CPU-bound/I/O-bound",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Profiling",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "load/stress/spike/soak tests",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "batching",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "debouncing",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "compression",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "async processing",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "connection reuse",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "network and database bottlenecks",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "Queueing and Little's Law intuition",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "coordinated omission",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "adaptive concurrency",
          "priority": "Advanced",
          "difficulty": "Hard"
        }
      ],
      "books": "Xu 2; DDIA 1, 8 (estimation, latency, failures)",
      "sourceIds": [
        "NETBOOK",
        "VITALS",
        "EXPLAIN",
        "SRE",
        "SREMON",
        "K6TEST",
        "SRECASC"
      ],
      "status": "ready"
    },
    {
      "module": "m10",
      "caseStudy": false,
      "title": "Application architecture and service boundaries",
      "minutes": 120,
      "objective": "Map an ERP or ITSM system into modules and choose monolith or services based on concrete change and scale requirements.",
      "prerequisites": "Earlier lessons are recommended, not required. Use the linked references to refresh prerequisites.",
      "concepts": [
        {
          "name": "Client-server",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "monolith",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "modular monolith",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "microservices",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "SOA",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "layered",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "MVC",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "coupling/cohesion",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "separation of concerns",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "dependency injection",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Clean/hexagonal architecture",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "DDD boundary",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "ownership",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "single/multi-tenancy",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "source of truth",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "team/operational trade-offs",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "Bounded contexts and domain events",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "strangler migration",
          "priority": "Advanced",
          "difficulty": "Hard"
        }
      ],
      "books": "Xu 1, 3; DDIA 1, 12 (design and maintainability)",
      "sourceIds": [
        "ARCHGUIDE",
        "ARCH",
        "DESIGN",
        "ARCHSTYLE",
        "STRANGLER",
        "VMICRO"
      ],
      "status": "ready"
    },
    {
      "module": "m10",
      "caseStudy": false,
      "title": "How services communicate",
      "minutes": 120,
      "objective": "Compare a synchronous inventory query and async notification; draw a BFF and service boundaries. Diagnose cascading timeout.",
      "prerequisites": "Earlier lessons are recommended, not required. Use the linked references to refresh prerequisites.",
      "concepts": [
        {
          "name": "Synchronous/asynchronous",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "REST",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "events",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "JSON",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "API gateway",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "service discovery",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "API versioning",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "RPC/gRPC",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "GraphQL",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "middleware",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "BFF",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "API composition",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "fan-out",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "retry/timeout",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "circuit breaker",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "bulkhead",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "graceful degradation",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "Service mesh",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "timeout propagation",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "schema compatibility internals",
          "priority": "Advanced",
          "difficulty": "Hard"
        }
      ],
      "books": "DDIA 4, 8; Xu 3, 10 (communication, failure and notification)",
      "sourceIds": [
        "REST",
        "APIIMPL",
        "ARCH",
        "UDS",
        "GRPC",
        "GRAPHQL",
        "BFF",
        "BREAKER",
        "BULKHEAD",
        "SRECASC",
        "OUTBOX"
      ],
      "status": "ready"
    },
    {
      "module": "m10",
      "caseStudy": true,
      "title": "Case study: offline field-service application",
      "minutes": 120,
      "objective": "Design field-service job updates with intermittent connectivity. Trace offline edit, sync, conflict and eventual confirmation.",
      "prerequisites": "Earlier lessons are recommended, not required. Use the linked references to refresh prerequisites.",
      "concepts": [
        {
          "name": "Job assignment",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "engineer/technician mobile app",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "GPS",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "offline data",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "synchronization",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "work orders",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "IndexedDB",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "service workers",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "local outbox",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "deduplication",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "retries",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "conflict resolution",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "geospatial search",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "real-time update",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "uploads",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "Multi-device conflict merge",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "spatial index selection",
          "priority": "Advanced",
          "difficulty": "Hard"
        }
      ],
      "books": "Xu 10, 12, 15; DDIA 5, 7, 8 (sync, messaging, consistency and failures)",
      "sourceIds": [
        "IDB",
        "SW",
        "WS",
        "ARCH",
        "IDBHOW",
        "BGSync",
        "IFMATCH",
        "POSTGIS",
        "S3URL",
        "OUTBOX"
      ],
      "status": "ready"
    }
  ],
  [
    {
      "module": "m11",
      "caseStudy": false,
      "title": "Queues, workers and background jobs",
      "minutes": 120,
      "objective": "Design receipt generation or PDF ingestion that returns job ID; stop worker, retry, observe duplicate effects avoided by idempotency.",
      "prerequisites": "Earlier lessons are recommended, not required. Use the linked references to refresh prerequisites.",
      "concepts": [
        {
          "name": "Producer",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "consumer",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "broker",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "queue",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "worker",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "background job",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "cron",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "FIFO",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "acknowledgement",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "dead-letter queue",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Visibility timeout",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "retries/backoff/jitter",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "idempotent consumer",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "duplicate delivery",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "at-most/at-least-once",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "poison message",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "backlog",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "job status",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "Exactly-once effects vs delivery claims",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "transactional outbox",
          "priority": "Advanced",
          "difficulty": "Hard"
        }
      ],
      "books": "Xu 10; DDIA 11",
      "sourceIds": [
        "ARCH",
        "KAFKA",
        "SRE",
        "SQSDEL",
        "SQSVIS",
        "SQSDLQ",
        "OUTBOX",
        "VKAFKA"
      ],
      "status": "ready"
    },
    {
      "module": "m11",
      "caseStudy": false,
      "title": "Events, pub/sub and streams",
      "minutes": 120,
      "objective": "Trace one order event through multiple consumers, diagnose growing lag and compare message queue with replayable stream.",
      "prerequisites": "Earlier lessons are recommended, not required. Use the linked references to refresh prerequisites.",
      "concepts": [
        {
          "name": "Topic",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "subscription",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "event bus",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "pub/sub",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Kafka",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "RabbitMQ",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "producer",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "consumer group",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "partition",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "offset",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Ordering key",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "consumer lag",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "replay",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "retention",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "event-driven architecture",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "schema evolution",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "offset commit",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "windowed processing",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "Event time vs processing time",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "watermarks",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "stream joins",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "exactly-once scope",
          "priority": "Advanced",
          "difficulty": "Hard"
        }
      ],
      "books": "DDIA 4, 11; Xu 10, 11",
      "sourceIds": [
        "KAFKA",
        "MIT",
        "ARCH",
        "VKAFKA",
        "VKAFTOP",
        "OUTBOX",
        "BIGDATA"
      ],
      "status": "ready"
    },
    {
      "module": "m12",
      "caseStudy": false,
      "title": "Distributed consistency and replication",
      "minutes": 120,
      "objective": "Model three replicas and unreachable node. Explain different choices under a partition without the misleading 'choose any two' rule.",
      "prerequisites": "Earlier lessons are recommended, not required. Use the linked references to refresh prerequisites.",
      "concepts": [
        {
          "name": "Distributed system",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "network partition",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "replication",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "strong/eventual consistency",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "failure",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "leader/follower",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "CAP during partition",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "quorums",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "multi-leader and leaderless replication",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "conflict",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "stale read",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "read-your-writes",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "causal consistency",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "PACELC",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "logical clocks",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "vector clocks",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "linearizability",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "quorum caveats",
          "priority": "Advanced",
          "difficulty": "Hard"
        }
      ],
      "books": "DDIA 5, 8, 9; Xu 6",
      "sourceIds": [
        "UDS",
        "MIT",
        "RAFT",
        "PGREPL",
        "SRECASC"
      ],
      "status": "ready"
    },
    {
      "module": "m12",
      "caseStudy": false,
      "title": "Consensus, transactions and failure recovery",
      "minutes": 120,
      "objective": "Trace order creation across payment, inventory and shipping, including failed step, compensating action and outbox publication.",
      "prerequisites": "Earlier lessons are recommended, not required. Use the linked references to refresh prerequisites.",
      "concepts": [
        {
          "name": "Leader election",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "consensus",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "heartbeat",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "split brain",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "retry",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "timeout",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "idempotency",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Raft intuition",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "distributed locks",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "distributed transaction",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "saga",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "orchestration/choreography",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "compensation",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "outbox",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "CDC",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "circuit breaker",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "bulkhead",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "Event sourcing",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "CQRS",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "Raft internals",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "fencing tokens",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "two-phase commit limitations",
          "priority": "Advanced",
          "difficulty": "Hard"
        }
      ],
      "books": "DDIA 7, 8, 9, 11; Xu 6",
      "sourceIds": [
        "RAFT",
        "MIT",
        "ARCH",
        "V09",
        "OUTBOX",
        "BREAKER",
        "BULKHEAD",
        "SRECASC"
      ],
      "status": "ready"
    },
    {
      "module": "m12",
      "caseStudy": true,
      "title": "Case study: ITSM and ERP integration",
      "minutes": 120,
      "objective": "Design ticket escalation and purchase-order approval. Distinguish a local atomic accounting transaction from asynchronous notifications and cross-service workflow.",
      "prerequisites": "Earlier lessons are recommended, not required. Use the linked references to refresh prerequisites.",
      "concepts": [
        {
          "name": "Incident",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "ticket",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "SLA",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "procurement",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "approval",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "ledger",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "audit trail",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Reliable workflows",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "event ordering",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "transactional inventory and accounting",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "RBAC",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "service integration",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "deduplication",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "compensation",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "CDC reporting pipeline",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "multi-tenant isolation",
          "priority": "Advanced",
          "difficulty": "Hard"
        }
      ],
      "books": "DDIA 7, 9, 11; Xu 10",
      "sourceIds": [
        "ARCH",
        "TX",
        "AUTH",
        "KAFKA",
        "OUTBOX",
        "PGISO"
      ],
      "status": "ready"
    }
  ],
  [
    {
      "module": "m13",
      "caseStudy": false,
      "title": "Virtual networks, subnets and routing",
      "minutes": 120,
      "objective": "Draw an internet-facing reverse proxy with private API and DB subnets. Determine which routes are required for an outbound update.",
      "prerequisites": "Earlier lessons are recommended, not required. Use the linked references to refresh prerequisites.",
      "concepts": [
        {
          "name": "VPC",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "VNet",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "subnet",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "CIDR",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "IP range",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "route table",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "public/private subnet",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "network interface",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "internet gateway",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "NAT gateway",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Ingress/egress",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "route destination/next hop",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "DNS",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "private endpoint",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "stateful vs stateless filtering",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "basic CIDR calculation",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "IPv6 routing",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "overlapping CIDRs",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "transit routing",
          "priority": "Advanced",
          "difficulty": "Hard"
        }
      ],
      "books": "DDIA 8 (network failures)",
      "sourceIds": [
        "VPC",
        "VPCBASE",
        "AZVNET",
        "GCVPC",
        "V10",
        "VROUTE",
        "VNAT",
        "VSG",
        "VNACL"
      ],
      "status": "ready"
    },
    {
      "module": "m13",
      "caseStudy": false,
      "title": "Connecting and isolating networks",
      "minutes": 120,
      "objective": "Diagnose why API cannot reach private DB; explain VPN vs private endpoint vs public exposure. Study from diagrams rather than provisioning paid cloud resources.",
      "prerequisites": "Earlier lessons are recommended, not required. Use the linked references to refresh prerequisites.",
      "concepts": [
        {
          "name": "Firewall",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "security group",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "network ACL",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "segmentation",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "bastion",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "SSH",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "WAF",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "VPN",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "DDoS protection",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Site-to-site VPN",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "VPC peering",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "private service access",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "dedicated private connectivity",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "defense in depth",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "network reachability diagnosis",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "mTLS",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "zero-trust network architecture",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "transit hubs",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "private DNS",
          "priority": "Advanced",
          "difficulty": "Hard"
        }
      ],
      "books": "DDIA 8",
      "sourceIds": [
        "VPC",
        "AZVNET",
        "GCVPC",
        "WA",
        "VSG",
        "VNACL",
        "VVPN",
        "VPL"
      ],
      "status": "ready"
    },
    {
      "module": "m15",
      "caseStudy": false,
      "title": "DevOps, testing and CI/CD",
      "minutes": 120,
      "objective": "Create a local/GitHub CI workflow for build and unit test; verify failure stops deployment. No cloud credentials in repository.",
      "prerequisites": "Earlier lessons are recommended, not required. Use the linked references to refresh prerequisites.",
      "concepts": [
        {
          "name": "DevOps",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "SDLC",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "CI",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "continuous delivery/deployment",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "pipeline",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "artifacts",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "repository",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "environment",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "unit/integration/E2E test",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "GitHub Actions",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Jenkins",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Quality gate",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "lint/static analysis",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "automated build and test",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "secret injection",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "environment configuration",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "artifact promotion",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "deployment approval",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "Supply-chain signing",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "SBOM",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "reproducible builds",
          "priority": "Advanced",
          "difficulty": "Hard"
        }
      ],
      "books": "DDIA 1 (operability)",
      "sourceIds": [
        "GHA",
        "GHACON",
        "DOCKER",
        "GHASEC",
        "KDEP"
      ],
      "status": "ready"
    },
    {
      "module": "m15",
      "caseStudy": false,
      "title": "Infrastructure and release strategies",
      "minutes": 120,
      "objective": "Compare two releases; plan expand/contract database migration, canary metric and rollback. Explain why application rollback may not undo database changes.",
      "prerequisites": "Earlier lessons are recommended, not required. Use the linked references to refresh prerequisites.",
      "concepts": [
        {
          "name": "Infrastructure as code",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Terraform",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "CloudFormation",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "declarative vs imperative",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "configuration management",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "immutable infrastructure",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "rollback",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Rolling/blue-green/canary/recreate",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "feature flags",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "database migration strategies",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "zero-downtime assumptions",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "GitOps",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "rollout verification",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "Progressive delivery",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "policy-as-code",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "state management",
          "priority": "Advanced",
          "difficulty": "Hard"
        }
      ],
      "books": "DDIA 4; Xu 1",
      "sourceIds": [
        "WA",
        "ARCH",
        "KUBE",
        "GHACON",
        "TFSTATE",
        "KDEP",
        "KPROBE",
        "GHASEC"
      ],
      "status": "ready"
    },
    {
      "module": "m15",
      "caseStudy": true,
      "title": "Case study: deploy a small full-stack app",
      "minutes": 120,
      "objective": "Design a production deployment for Atlas or your knowledge workspace. Include CI, static assets, API and persistent services without requiring paid cloud provisioning.",
      "prerequisites": "Earlier lessons are recommended, not required. Use the linked references to refresh prerequisites.",
      "concepts": [
        {
          "name": "Environment",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "frontend host",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "API runtime",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "DB",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "object store",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "worker",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "domain",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Private network decision",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "deployment pipeline",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "secrets",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "health checks",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "rollback",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "cloud service equivalents",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "cost guardrails",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "Multi-region deployment",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "GitOps at team scale",
          "priority": "Advanced",
          "difficulty": "Hard"
        }
      ],
      "books": "Xu 1; DDIA 1",
      "sourceIds": [
        "WA",
        "CLOUDMAP",
        "GHA",
        "ARCHGUIDE",
        "VPL",
        "GHASEC",
        "AWSBUD",
        "OUTBOX"
      ],
      "status": "ready"
    }
  ],
  [
    {
      "module": "m14",
      "caseStudy": false,
      "title": "Identity, authentication and authorization",
      "minutes": 120,
      "objective": "Design permissions for technicians, administrators and service accounts; test horizontal and vertical unauthorized access in local fixtures.",
      "prerequisites": "Earlier lessons are recommended, not required. Use the linked references to refresh prerequisites.",
      "concepts": [
        {
          "name": "IAM",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "user",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "group",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "role",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "policy",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "RBAC",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "MFA",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "API key",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "session",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "token",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "access/refresh token",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "JWT",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "OAuth 2.0",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "OIDC",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "SSO",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Least privilege",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "object/tenant authorization",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "service account",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "workload identity",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "temporary credentials",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "secrets separate from source",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "access review",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "ABAC",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "SAML",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "OIDC/OAuth flow internals",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "federation",
          "priority": "Advanced",
          "difficulty": "Hard"
        }
      ],
      "books": "Xu 3 (design constraints); DDIA 12 (responsibility)",
      "sourceIds": [
        "IAM",
        "AUTH",
        "OWASP",
        "APISEC",
        "OIDC",
        "OAUTHBCP",
        "PGRLS"
      ],
      "status": "ready"
    },
    {
      "module": "m14",
      "caseStudy": false,
      "title": "Protect network traffic, secrets and data",
      "minutes": 120,
      "objective": "Trace TLS and encrypted storage; find a leaked secret in a hypothetical configuration and plan rotation without using real credentials.",
      "prerequisites": "Earlier lessons are recommended, not required. Use the linked references to refresh prerequisites.",
      "concepts": [
        {
          "name": "Encryption at rest/in transit",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "symmetric/asymmetric encryption",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "hash",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "salt",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "password hashing",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "KMS",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "secret manager",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "secure cookies",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Certificate trust",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "secret rotation",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "key/access separation",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "private communication",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "defense in depth",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "WAF",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "DDoS",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "network rules",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "mTLS",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "envelope encryption",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "certificate rotation",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "zero trust",
          "priority": "Advanced",
          "difficulty": "Hard"
        }
      ],
      "books": "DDIA 8, 12",
      "sourceIds": [
        "OWASP",
        "IAM",
        "VPC",
        "HTTP",
        "PASSHASH",
        "TLSCS",
        "GHASEC"
      ],
      "status": "ready"
    },
    {
      "module": "m14",
      "caseStudy": false,
      "title": "Common web and API vulnerabilities",
      "minutes": 120,
      "objective": "Review a synthetic insecure API design; explain safe remediation for IDOR, SQL injection, CSRF and bad CORS. Test only your own local app.",
      "prerequisites": "Earlier lessons are recommended, not required. Use the linked references to refresh prerequisites.",
      "concepts": [
        {
          "name": "OWASP Top 10",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "broken access control",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "IDOR",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "XSS",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "SQL injection",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "CSRF",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "SSRF",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "CORS",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "CSP",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Input validation",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "parameterized query",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "output encoding",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "secure cookie flags",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "per-resource authorization",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "safe outbound URLs",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "dependency scanning",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "CSP nonces and security headers",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "SSRF controls for cloud metadata",
          "priority": "Advanced",
          "difficulty": "Hard"
        }
      ],
      "books": "DDIA 12 (responsibility)",
      "sourceIds": [
        "OWASP",
        "APISEC",
        "CORS",
        "V11",
        "SQLSAFE",
        "SSRFS",
        "CSRFS",
        "AUTH"
      ],
      "status": "ready"
    },
    {
      "module": "m14",
      "caseStudy": false,
      "title": "Enterprise security, privacy and governance",
      "minutes": 120,
      "objective": "Trace a tenant data request and design access audit, retention and deletion. Flag policy/legal requirements for professional validation.",
      "prerequisites": "Earlier lessons are recommended, not required. Use the linked references to refresh prerequisites.",
      "concepts": [
        {
          "name": "Threat modelling",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "attack surface",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "audit log",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "vulnerability scan",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "dependency and supply-chain security",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "data classification",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "PII",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "residency",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "retention/deletion",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "GDPR awareness",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Tenant isolation",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "row-level security",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "masking",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "data minimization",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "security monitoring",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "incident response",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "data deletion flow",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "Privacy-by-design assessment",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "DLP",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "formal compliance review (not legal training)",
          "priority": "Advanced",
          "difficulty": "Hard"
        }
      ],
      "books": "DDIA 12",
      "sourceIds": [
        "OWASP",
        "AUTH",
        "IAM",
        "WA",
        "PGRLS",
        "AIDATA"
      ],
      "status": "ready"
    },
    {
      "module": "m14",
      "caseStudy": true,
      "title": "Case study: secure multi-tenant ITSM/ERP portal",
      "minutes": 120,
      "objective": "Draw role boundaries and verify that one customer cannot retrieve another customer's tickets or documents. Explain security controls at browser, API, database and cloud layers.",
      "prerequisites": "Earlier lessons are recommended, not required. Use the linked references to refresh prerequisites.",
      "concepts": [
        {
          "name": "Tenant",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "identity",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "employee roles",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "permission",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "audit",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "sensitive attachments",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Threat model",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "tenant data boundary",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "secure upload",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "service identity",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "backup access",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "abuse protections",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "incident checklist",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "Tenant-specific encryption keys",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "federated SSO",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "defense in depth",
          "priority": "Advanced",
          "difficulty": "Hard"
        }
      ],
      "books": "DDIA 12; Xu 3",
      "sourceIds": [
        "AUTH",
        "APISEC",
        "OWASP",
        "WA",
        "PGRLS",
        "S3URL",
        "TLSCS"
      ],
      "status": "ready"
    }
  ],
  [
    {
      "module": "m16",
      "caseStudy": false,
      "title": "Observability and incident diagnosis",
      "minutes": 120,
      "objective": "Use a synthetic slow request trace to identify slow DB and queue steps; distinguish cause from symptom. Draft alert with meaningful window.",
      "prerequisites": "Earlier lessons are recommended, not required. Use the linked references to refresh prerequisites.",
      "concepts": [
        {
          "name": "Monitoring",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "observability",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "logs",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "metrics",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "traces",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "structured logs",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "aggregation",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "correlation ID",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "trace ID",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "span",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "APM",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "dashboard",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "alert",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "OpenTelemetry",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Prometheus",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Grafana",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "ELK",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "RED/USE",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "golden signals",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "distributed trace",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "baseline",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "alert usefulness",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "latency/error/saturation evidence",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "Sampling",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "high-cardinality cost",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "instrumentation strategy",
          "priority": "Advanced",
          "difficulty": "Hard"
        }
      ],
      "books": "DDIA 1, 8; Xu 1",
      "sourceIds": [
        "OTEL",
        "SRE",
        "SREW",
        "OTELE",
        "SREMON",
        "K6TEST"
      ],
      "status": "ready"
    },
    {
      "module": "m16",
      "caseStudy": false,
      "title": "Reliability, availability and recovery",
      "minutes": 120,
      "objective": "Calculate 99.9% availability budget over 30 days; plan recovery of small API and DB; verify restore rather than assume backup is sufficient.",
      "prerequisites": "Earlier lessons are recommended, not required. Use the linked references to refresh prerequisites.",
      "concepts": [
        {
          "name": "SRE",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "availability",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "redundancy",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "fault tolerance",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "SPOF",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "failover",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "active-active/passive",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "SLI/SLO/SLA",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "error budget",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "MTTR/MTBF",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "runbook",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "incident",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "postmortem",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Readiness/health check",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "RPO/RTO",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "disaster recovery",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "business continuity",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "multi-AZ vs multi-region",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "restore testing",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "graceful degradation",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "Chaos engineering",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "error-budget policy",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "correlated failures",
          "priority": "Advanced",
          "difficulty": "Hard"
        }
      ],
      "books": "DDIA 1, 5, 8; Xu 1",
      "sourceIds": [
        "SRE",
        "SREW",
        "WA",
        "V12",
        "SRESLO",
        "SREPOST",
        "PGPITR"
      ],
      "status": "ready"
    },
    {
      "module": "m16",
      "caseStudy": true,
      "title": "Case study: reliability and cloud cost review",
      "minutes": 120,
      "objective": "Draft reliability/cost design for field-service traffic; compare low volume and peak load. Use hypothetical rates and verify real pricing before deployment.",
      "prerequisites": "Earlier lessons are recommended, not required. Use the linked references to refresh prerequisites.",
      "concepts": [
        {
          "name": "FinOps",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "billing",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "compute/storage/egress",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "on-demand",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "reserved capacity",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "spot",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "rightsizing",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "cost tags",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "budgets and alerts",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Cost per request",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "scaling trade-offs",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "capacity utilization",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "cache vs compute",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "availability objectives",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "cost anomaly",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "Regional pricing differences",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "commitment trade-offs",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "workload placement",
          "priority": "Advanced",
          "difficulty": "Hard"
        }
      ],
      "books": "Xu 2; DDIA 1",
      "sourceIds": [
        "WA",
        "SREW",
        "CLOUDMAP",
        "FINOPS",
        "AWSBUD",
        "SRESLO"
      ],
      "status": "ready"
    },
    {
      "module": "m17",
      "caseStudy": false,
      "title": "LLM fundamentals: model, tokens and inference",
      "minutes": 120,
      "objective": "Compare deterministic software vs model generation; estimate token budgets for a support assistant, inspect output variance and identify why long context can be costly.",
      "prerequisites": "Earlier lessons are recommended, not required. Use the linked references to refresh prerequisites.",
      "concepts": [
        {
          "name": "AI vs ML vs deep learning",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "generative AI",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "foundation model",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "LLM",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "multimodal model",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "training vs inference",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "token",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "tokenization",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "context window",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "model provider",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Transformer and attention intuition",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "hallucination",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "temperature/top-p",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "hosted vs self-hosted",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "context and output budgets",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "Training objectives",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "transformer internals",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "sampling math",
          "priority": "Advanced",
          "difficulty": "Hard"
        }
      ],
      "books": "AIE 1, 2",
      "sourceIds": [
        "AIE",
        "HFLLM",
        "V13",
        "AILAT",
        "AIDATA"
      ],
      "status": "ready"
    },
    {
      "module": "m17",
      "caseStudy": false,
      "title": "Build a simple AI API",
      "minutes": 120,
      "objective": "Design a typed extraction endpoint using a mocked model; reject invalid output and show how to stream safely. Keep all API keys server-side.",
      "prerequisites": "Earlier lessons are recommended, not required. Use the linked references to refresh prerequisites.",
      "concepts": [
        {
          "name": "System/user prompts",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "message roles",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "prompt engineering",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "structured output",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "model API",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "streaming",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "tool calling preview",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Schema validation",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "prompt/model version",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "context sizing",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "retries/timeouts",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "output validation",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "eval baseline",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "Fine-tuning vs prompting",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "LoRA",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "quantization (overview)",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "alignment",
          "priority": "Advanced",
          "difficulty": "Hard"
        }
      ],
      "books": "AIE 2, 3, 5, 7, 9",
      "sourceIds": [
        "AIE",
        "HFLLM",
        "EVAL",
        "AISEC",
        "AISO",
        "AITOOL",
        "PEFT",
        "AIRATE"
      ],
      "status": "ready"
    }
  ],
  [
    {
      "module": "m18",
      "caseStudy": false,
      "title": "RAG: ingestion and document lifecycle",
      "minutes": 120,
      "objective": "Design ingestion from a sample policy document. Track source version and chunk metadata; decide how updates/deletes propagate.",
      "prerequisites": "Earlier lessons are recommended, not required. Use the linked references to refresh prerequisites.",
      "concepts": [
        {
          "name": "Retrieval-augmented generation",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "source",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "ingestion",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "parsing",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "OCR",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "chunk",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "chunk size/overlap",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "metadata",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "embedding",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "dimensions",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "vector store",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Document identifiers",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "incremental ingestion",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "versioning",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "deletion",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "data quality",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "permissions before retrieval",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "pipeline status",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "Layout-aware parsing",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "multilingual retrieval",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "deduplication strategies",
          "priority": "Advanced",
          "difficulty": "Hard"
        }
      ],
      "books": "AIE 6, 8; DDIA 11",
      "sourceIds": [
        "AIE",
        "RETR",
        "HFLLM",
        "V14",
        "S3URL",
        "AIDATA",
        "PINE"
      ],
      "status": "ready"
    },
    {
      "module": "m18",
      "caseStudy": false,
      "title": "Retrieval, indexes and context",
      "minutes": 120,
      "objective": "Compare lexical, dense and hybrid retrieval against the same sample queries. Explain why top-k and similarity score are not guarantees of correctness.",
      "prerequisites": "Earlier lessons are recommended, not required. Use the linked references to refresh prerequisites.",
      "concepts": [
        {
          "name": "Semantic search",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "vector similarity",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "cosine similarity",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "keyword search",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "BM25",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "top-k",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "metadata filter",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "context construction",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Hybrid search",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "dense vs sparse retrieval",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "query rewriting",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "multi-query retrieval",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "reranking",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "chunk and context trade-offs",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "grounding",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "citations",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "ANN",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "HNSW",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "retrieval index tuning",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "score normalization",
          "priority": "Advanced",
          "difficulty": "Hard"
        }
      ],
      "books": "AIE 6; DDIA 3",
      "sourceIds": [
        "RETR",
        "PINE",
        "AIE",
        "PGINDEX"
      ],
      "status": "ready"
    },
    {
      "module": "m18",
      "caseStudy": false,
      "title": "RAG quality, evaluation and debugging",
      "minutes": 120,
      "objective": "Create 10 labelled queries and separate retrieval miss from generation error. Compare configurations and explain limitations of a small test set.",
      "prerequisites": "Earlier lessons are recommended, not required. Use the linked references to refresh prerequisites.",
      "concepts": [
        {
          "name": "Hallucination",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "faithfulness/groundedness",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "answer relevance",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "retrieval relevance",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "golden dataset",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "human review",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Retrieval precision/recall at k",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "labeled documents",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "offline evaluation",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "generation evaluation",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "no-answer behavior",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "trace injection/ACL failures",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "regression testing",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "MRR",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "NDCG",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "LLM-as-judge calibration",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "online A/B test",
          "priority": "Advanced",
          "difficulty": "Hard"
        }
      ],
      "books": "AIE 3, 4, 6; DDIA 1",
      "sourceIds": [
        "EVAL",
        "AIE",
        "PINE",
        "LANGSMITH",
        "SREMON"
      ],
      "status": "ready"
    },
    {
      "module": "m18",
      "caseStudy": false,
      "title": "RAG architecture, security and operations",
      "minutes": 120,
      "objective": "Trace a RAG failure: stale policy, missing permission filter and long context. Fix each at the correct stage; add a regression check.",
      "prerequisites": "Earlier lessons are recommended, not required. Use the linked references to refresh prerequisites.",
      "concepts": [
        {
          "name": "Retrieval service",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "embeddings API",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "vector DB",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "metadata store",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "source links",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "refresh job",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "caching",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Permission filtering",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "tenant isolation",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "freshness",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "document deletion",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "PII handling",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "indirect prompt injection",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "token budget",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "timeouts",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "fallback/no-answer",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "Re-index migration",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "embedding model version compatibility",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "reranker latency",
          "priority": "Advanced",
          "difficulty": "Hard"
        }
      ],
      "books": "AIE 5, 6, 9, 10",
      "sourceIds": [
        "AISEC",
        "RETR",
        "PINE",
        "EVAL",
        "AIDATA",
        "AITOOL",
        "AIRATE"
      ],
      "status": "ready"
    },
    {
      "module": "m18",
      "caseStudy": true,
      "title": "Case study: enterprise knowledge assistant",
      "minutes": 120,
      "objective": "Design an enterprise PDF Q&A assistant like your knowledge workspace; explain source authorization, update/delete, evidence and no-answer paths.",
      "prerequisites": "Earlier lessons are recommended, not required. Use the linked references to refresh prerequisites.",
      "concepts": [
        {
          "name": "Upload",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "indexing",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "retrieval",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "model gateway",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "generated answer",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "citation",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Design ingestion and query flows",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "source provenance",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "access boundary",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "retrieval/generation evaluation",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "cost",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "latency",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "injection resistance",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "Large-scale indexing, multiple tenants and reranking cost",
          "priority": "Advanced",
          "difficulty": "Hard"
        }
      ],
      "books": "AIE 3, 4, 5, 6, 9, 10; DDIA 1",
      "sourceIds": [
        "AIE",
        "RETR",
        "EVAL",
        "AISEC",
        "OUTBOX",
        "S3URL",
        "AIDATA",
        "LANGSMITH"
      ],
      "status": "ready"
    }
  ],
  [
    {
      "module": "m19",
      "caseStudy": false,
      "title": "Workflows, agents and tools",
      "minutes": 120,
      "objective": "Design a bounded shopping-planner workflow with tool outputs and explicit review/approval; contrast deterministic steps with model-selected tools.",
      "prerequisites": "Earlier lessons are recommended, not required. Use the linked references to refresh prerequisites.",
      "concepts": [
        {
          "name": "Workflow vs agent",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "intent classifier",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "router",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "orchestrator",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "tool",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "tool calling",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "planning/execution",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "state",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "graph",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "state machine",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "short/long-term memory",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "conversation history",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Tool selection",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "tool schema",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "deterministic validation",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "checkpoint",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "human in the loop",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "approval",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "bounded steps",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "single-agent",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "LangChain/LangGraph as examples",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "ReAct",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "multi-agent trade-offs",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "MCP",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "long-running durable workflow",
          "priority": "Advanced",
          "difficulty": "Hard"
        }
      ],
      "books": "AIE 5, 6, 10",
      "sourceIds": [
        "HFAGENT",
        "AGENT",
        "AIE",
        "V15",
        "AITOOL",
        "LANGGRAPH",
        "MCPNOV"
      ],
      "status": "ready"
    },
    {
      "module": "m19",
      "caseStudy": false,
      "title": "Model gateway and inference performance",
      "minutes": 120,
      "objective": "Calculate hypothetical per-request cost, diagnose high TTFT vs low token throughput, plan fallback and budget cap.",
      "prerequisites": "Earlier lessons are recommended, not required. Use the linked references to refresh prerequisites.",
      "concepts": [
        {
          "name": "Model gateway",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "routing",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "fallback",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "retry",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "timeout",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "model serving",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "GPU inference",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "streaming",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "TTFT",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "tokens/sec",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "RPM/TPM",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "token budget",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Prompt/semantic caching",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "request/batch sizing",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "dynamic batching",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "token and cost estimation",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "latency budget",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "circuit breaker",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "model selection",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "KV cache",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "quantization",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "speculative decoding",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "self-hosting capacity",
          "priority": "Advanced",
          "difficulty": "Hard"
        }
      ],
      "books": "AIE 2, 9, 10",
      "sourceIds": [
        "AIE",
        "HFLLM",
        "AGENT",
        "EVAL",
        "AICACHE",
        "AILAT",
        "AIRATE",
        "FINOPS"
      ],
      "status": "ready"
    },
    {
      "module": "m19",
      "caseStudy": false,
      "title": "AI security and guardrails",
      "minutes": 120,
      "objective": "Test synthetic malicious document text against tool-use policy. Prevent tool calls that expose private data or mutate state without approval.",
      "prerequisites": "Earlier lessons are recommended, not required. Use the linked references to refresh prerequisites.",
      "concepts": [
        {
          "name": "Guardrail",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "input/output validation",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "moderation",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "prompt injection",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "jailbreak",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "PII redaction",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "tool permission",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "sandbox",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "exfiltration risk",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Direct/indirect injection",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "untrusted tool and RAG content",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "least privilege",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "allowlist",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "safe error",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "approval for side effects",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "tenant isolation",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "deterministic policy",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "Adversarial testing",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "model attack taxonomy",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "policy execution boundary",
          "priority": "Advanced",
          "difficulty": "Hard"
        }
      ],
      "books": "AIE 5, 6, 10",
      "sourceIds": [
        "AISEC",
        "OWASP",
        "AUTH",
        "AGENT",
        "AITOOL",
        "AIDATA"
      ],
      "status": "ready"
    },
    {
      "module": "m19",
      "caseStudy": false,
      "title": "AI evaluation and LLMOps",
      "minutes": 120,
      "objective": "Create agent regression cases (correct tool, invalid input, no permission, timeouts). Evaluate model result and deterministic workflow behavior separately.",
      "prerequisites": "Earlier lessons are recommended, not required. Use the linked references to refresh prerequisites.",
      "concepts": [
        {
          "name": "Golden dataset",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "hallucination",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "relevance",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "groundedness",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "model/prompt version",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "trace",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "latency",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "cost",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "drift",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "MLOps/LLMOps",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Offline/online eval",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "human review",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "LLM-as-judge",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "bias checks",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "regression",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "agent trajectory",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "tool-call accuracy",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "A/B rollout",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "trace-based diagnosis",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "LangSmith as example",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "Judge agreement/calibration",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "adversarial eval",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "continuous eval",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "model/data drift analysis",
          "priority": "Advanced",
          "difficulty": "Hard"
        }
      ],
      "books": "AIE 3, 4, 8, 10",
      "sourceIds": [
        "EVAL",
        "AIE",
        "OTEL",
        "AISEC",
        "LANGSMITH",
        "OTELE",
        "AISO"
      ],
      "status": "ready"
    },
    {
      "module": "m19",
      "caseStudy": false,
      "title": "Production AI architecture and release readiness",
      "minutes": 120,
      "objective": "Design production Bonwise extraction/agent pipeline. Show upload→extract→validate→review→commit; fail safely and compare RAG, prompt engineering and fine-tuning.",
      "prerequisites": "Earlier lessons are recommended, not required. Use the linked references to refresh prerequisites.",
      "concepts": [
        {
          "name": "Ingestion workers",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "prompt registry",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "evaluation pipeline",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "monitoring",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "fallback",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "provider quota",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "feedback loop",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Route models by task",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "human review",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "observability",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "cost controls",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "release gate",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "fine-tuning decision",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "incident response",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "data retention",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "LoRA/PEFT overview",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "data annotation/synthesis",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "GPU capacity tuning",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "advanced multi-agent patterns",
          "priority": "Advanced",
          "difficulty": "Hard"
        }
      ],
      "books": "AIE 7, 8, 9, 10; DDIA 1",
      "sourceIds": [
        "AIE",
        "EVAL",
        "AISEC",
        "WA",
        "AISO",
        "PEFT",
        "LANGGRAPH",
        "AIDATA",
        "AWSBUD"
      ],
      "status": "ready"
    }
  ],
  [
    {
      "module": "m21",
      "caseStudy": false,
      "title": "Interview method and compact designs",
      "minutes": 120,
      "objective": "Timed design one small system; explain decisions aloud. Score assumptions, API/data, flow, evidence of scaling/security and trade-offs.",
      "prerequisites": "Earlier lessons are recommended, not required. Use the linked references to refresh prerequisites.",
      "concepts": [
        {
          "name": "Requirements clarification",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "assumptions",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "scope",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "constraints",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "estimates",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "HLD",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "API",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "data model",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "bottleneck",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "trade-off",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "45–60 minute structured design",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "read/write estimate",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "URL shortener",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "Pastebin",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "signed file upload",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "rate limiter",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "Distributed IDs",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "hot links",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "object storage abuse controls",
          "priority": "Advanced",
          "difficulty": "Hard"
        }
      ],
      "books": "Xu 2, 3, 4, 7, 8, 15",
      "sourceIds": [
        "DESIGN",
        "REST",
        "BBG",
        "S3URL",
        "RLREDIS"
      ],
      "status": "ready"
    },
    {
      "module": "m21",
      "caseStudy": false,
      "title": "Full-stack design interview scenarios",
      "minutes": 120,
      "objective": "Choose two systems and explain how requirements change the architecture; compare a design with simpler alternative and discuss recovery.",
      "prerequisites": "Earlier lessons are recommended, not required. Use the linked references to refresh prerequisites.",
      "concepts": [
        {
          "name": "Checkout",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "search autocomplete",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "ticket booking",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "news feed",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "chat",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "notifications",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "job scheduler",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Distributed cache",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "concurrency",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "fan-out",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "presence",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "ordering",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "peak capacity",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "queue retries",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "data consistency",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "search latency",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "Crawler",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "video delivery and transcoding",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "large-scale file sync",
          "priority": "Advanced",
          "difficulty": "Hard"
        }
      ],
      "books": "Xu 5, 6, 9–15; DDIA 5–9, 11",
      "sourceIds": [
        "DESIGN",
        "ARCH",
        "MIT",
        "BBG",
        "OUTBOX",
        "PGISO",
        "KSVC"
      ],
      "status": "ready"
    },
    {
      "module": "m21",
      "caseStudy": false,
      "title": "Enterprise and cloud interview scenarios",
      "minutes": 120,
      "objective": "Timed design: offline technician or secure service portal. Include architecture and failure diagrams, then justify cloud choices independently of brand.",
      "prerequisites": "Earlier lessons are recommended, not required. Use the linked references to refresh prerequisites.",
      "concepts": [
        {
          "name": "Field service",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "offline sync",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "ITSM",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "ERP",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "deployment",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "cloud equivalents",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Multi-tenant access",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "routing",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "VPN vs endpoint",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "service boundaries",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "CI/CD",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "observability",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "recovery",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "cost",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "privacy constraints",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "Multi-region architecture",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "complex integration patterns",
          "priority": "Advanced",
          "difficulty": "Hard"
        }
      ],
      "books": "Xu 1, 3; DDIA 7–9; Google SRE",
      "sourceIds": [
        "CLOUDMAP",
        "WA",
        "SREW",
        "ARCH",
        "VPL",
        "GHASEC",
        "SRESLO"
      ],
      "status": "ready"
    },
    {
      "module": "m21",
      "caseStudy": false,
      "title": "AI system design interviews",
      "minutes": 120,
      "objective": "Design a secure grounded AI assistant and debug two failed runs; separate retrieval, generation and orchestration evidence.",
      "prerequisites": "Earlier lessons are recommended, not required. Use the linked references to refresh prerequisites.",
      "concepts": [
        {
          "name": "Chatbot with history",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "PDF Q&A",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "RAG pipeline",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "extraction",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "agent",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "gateway",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "eval platform",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "Design enterprise RAG",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "debug retrieval drop",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "token/latency/cost",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "chunking/search/rerank",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "hallucination",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "prompt injection",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "tool permissions",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "agent failure",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "regression",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "Embedding migration",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "multi-tenant agent platform",
          "priority": "Advanced",
          "difficulty": "Hard"
        },
        {
          "name": "model serving",
          "priority": "Advanced",
          "difficulty": "Hard"
        }
      ],
      "books": "AIE 3–6, 9–10",
      "sourceIds": [
        "AIE",
        "RETR",
        "EVAL",
        "AISEC",
        "HFAGENT",
        "AISO",
        "AITOOL",
        "AIDATA",
        "LANGSMITH"
      ],
      "status": "ready"
    },
    {
      "module": "m21",
      "caseStudy": false,
      "title": "Final assessment and next learning plan",
      "minutes": 120,
      "objective": "Record a 45–60 minute explanation of a chosen system, compare with rubric and identify next steps. Revisit weak lessons without locking access.",
      "prerequisites": "Earlier lessons are recommended, not required. Use the linked references to refresh prerequisites.",
      "concepts": [
        {
          "name": "Review requirements, APIs, data, network and infrastructure",
          "priority": "Core",
          "difficulty": "Easy"
        },
        {
          "name": "One complete timed mock interview",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "explain system architecture, capacity, scale, data consistency, failure modes, security, cost and testing",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "written/audio self-assessment",
          "priority": "Core",
          "difficulty": "Hard"
        },
        {
          "name": "Select two advanced weak areas for deeper study",
          "priority": "Advanced",
          "difficulty": "Hard"
        }
      ],
      "books": "Xu 3, 16; DDIA 12; AIE 10",
      "sourceIds": [
        "DESIGN",
        "SREW",
        "EVAL",
        "ARCH",
        "SRESLO",
        "AUTH"
      ],
      "status": "ready"
    }
  ]
];

export function getStudyResources(week:number,day?:number):Resource[] {
  const rows=syllabus[week] || [];
  const ids=day===undefined?rows.flatMap(row=>row.sourceIds):rows[day]?.sourceIds || [];
  return [...new Set(ids)].map(id=>sourceCatalog[id]).filter(Boolean);
}
export const studyStatusLabel:Record<StudyStatus,string> = {
  ready:'', starter:'Starter lesson · fuller content planned', planned:'Planned · references available'
};
