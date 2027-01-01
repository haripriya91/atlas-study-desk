// Original beginner-level architecture lessons. References are reading locators, not copied book text.
export type NodeId='client'|'dns'|'waf'|'cdn'|'lb'|'api'|'cache'|'db'|'files'|'queue'|'worker'|'offline'|'index'|'model'|'external'|'monitor';
export type Reference={title:string,url:string,kind:'Guide'|'Documentation'|'Video'|'Course'};
const guide=(title:string,url:string):Reference=>({title,url,kind:'Guide'});
const doc=(title:string,url:string):Reference=>({title,url,kind:'Documentation'});
const video=(title:string,url:string):Reference=>({title,url,kind:'Video'});
const course=(title:string,url:string):Reference=>({title,url,kind:'Course'});
export const explorerRefs={
 web:guide('MDN · How the web works','https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works'),
 http:guide('MDN · Overview of HTTP','https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview'),
 dns:guide('Cloudflare · What is DNS?','https://www.cloudflare.com/learning/dns/what-is-dns/'),
 https:guide('Cloudflare · What is HTTPS?','https://www.cloudflare.com/learning/ssl/what-is-https/'),
 waf:guide('Cloudflare · What is a web application firewall?','https://www.cloudflare.com/learning/ddos/glossary/web-application-firewall-waf/'),
 cdn:guide('Cloudflare · What is a CDN?','https://www.cloudflare.com/learning/cdn/what-is-a-cdn/'),
 cdnVideo:video('ByteByteGo · What is a CDN? How does it work?','https://www.youtube.com/watch?v=RI9np1LWzqw'),
 lb:doc('AWS · What is Elastic Load Balancing?','https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/what-is-load-balancing.html'),
 lbVideo:video('ByteByteGo · What is a load balancer really about?','https://www.youtube.com/watch?v=LQuuoHTyYz8'),
 api:guide('MDN · Client-server overview','https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Client-Server_overview'),
 cache:guide('Microsoft · Cache-aside pattern','https://learn.microsoft.com/en-us/azure/architecture/patterns/cache-aside/'),
 tx:doc('PostgreSQL 16 · Transactions','https://www.postgresql.org/docs/16/tutorial-transactions.html'),
 storage:doc('AWS · Object storage with Amazon S3','https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html'),
 queueVideo:video('IBM Technology · What is a Message Queue?','https://www.youtube.com/watch?v=xErwDaOc-Gs'),
 queue:doc('AWS · Introduction to message queues (SQS)','https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html'),
 delivery:doc('AWS · At-least-once delivery','https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues-at-least-once-delivery.html'),
 leveling:guide('Microsoft · Queue-based load leveling','https://learn.microsoft.com/en-us/azure/architecture/patterns/queue-based-load-leveling'),
 outbox:guide('AWS · Transactional outbox pattern','https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html'),
 indexed:guide('MDN · Using IndexedDB','https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API/Using_IndexedDB'),
 pwa:course('web.dev · Learn PWA: service workers','https://web.dev/learn/pwa/service-workers'),
 offlineData:course('web.dev · Learn PWA: offline data','https://web.dev/learn/pwa/offline-data'),
 itsm:guide('Atlassian · What is IT service management?','https://www.atlassian.com/itsm'),
 erp:guide('SAP · What is ERP?','https://www.sap.com/products/erp/what-is-erp.html'),
 ragVideo:video('IBM Technology · What is Retrieval-Augmented Generation (RAG)?','https://www.youtube.com/watch?v=T-D1OfcDW1M'),
 sw:doc('MDN · Service Worker API','https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API'),
 embed:doc('OpenAI · Vector embeddings','https://developers.openai.com/api/docs/guides/embeddings'),
 retrieval:doc('OpenAI · Retrieval and semantic search','https://developers.openai.com/api/docs/guides/retrieval'),
 tools:doc('OpenAI · Function calling','https://developers.openai.com/api/docs/guides/function-calling'),
 signals:doc('OpenTelemetry · Logs, metrics and traces','https://opentelemetry.io/docs/concepts/signals/')
} satisfies Record<string,Reference>;
export type RefId=keyof typeof explorerRefs;
export type ComponentLesson={
 title:string; short:string; definition:string; analogy:string; purpose:string; mechanics:string[];
 exampleFlow:string[]; boundary:string; failure:string; book:string; refs:RefId[]; lesson:[number,number];
 providers?:[string,string,string]
};
const xu='Alex Xu, System Design Interview, Vol. 1 · Ch. 1 (Scale from zero to millions of users)';
const ddia=(chapter:string)=>'Martin Kleppmann, Designing Data-Intensive Applications, 1st ed. · '+chapter;
const aie=(chapter:string)=>'Chip Huyen, AI Engineering · '+chapter;
export const componentLessons:Record<NodeId,ComponentLesson>={
 client:{
  title:'Client (browser or mobile app)',short:'User interface',
  definition:'The client is the software on your device that you interact with. A browser displays a website; a mobile app may draw its own screen. The frontend is the part of the application the user sees and uses. It sends messages to another computer, called a server, when it needs information or needs to save something.',
  analogy:'Think of ordering food from a menu. The screen is the menu and order form; the kitchen is the server that does the work.',
  purpose:'The client handles interaction, display and immediate input checks. Keeping business records on the server lets multiple users see the same saved information and prevents the browser from deciding what it is allowed to change.',
  mechanics:['A click can trigger an HTTP (Hypertext Transfer Protocol) request, a structured message asking for a page, data or a change. GET usually reads; POST often submits something.','The request includes an address (URL), headers such as authentication details, and sometimes a body containing data. HTTPS means HTTP sent over a connection protected by TLS (Transport Layer Security), which encrypts data in transit.','The server responds with a status code and data. For example, 200 can mean a successful read; 201 can mean a resource was created. The frontend updates the screen using the result.'],
  exampleFlow:['Click a button','Send HTTPS request','Receive response','Update the screen'],
  boundary:'Frontend validation is a convenience, not security. The server must independently check identity, permission and input. The browser does not need direct access to the database.',
  failure:'If a button spins forever, open the browser Developer Tools → Network. Did a request leave the browser? Which URL, status and response time? A 401/403 is different from a connection failure.',
  book:xu,refs:['web','http','https','api'],lesson:[0,0]
 },
 dns:{
  title:'DNS — Domain Name System',short:'Find the address',
  definition:'A domain name is a human-friendly address such as shop.example. Computers send network traffic to IP addresses, which identify a destination on a network. DNS is a naming system that answers questions like “which address should I contact for this name?”',
  analogy:'You know a restaurant by name. A map app looks up its street address before you start travelling. The map is not the road that delivers the meal.',
  purpose:'We can change the machines serving an application without forcing customers to remember a new numerical address. DNS can point to an edge service, a load balancer or a single server.',
  mechanics:['The device or browser checks whether it already has a usable DNS answer. If not, it asks a DNS resolver (a service that looks up names).','The resolver may answer from its cache or ask other DNS servers, including the authoritative server responsible for the domain. The result can include one or more IP addresses, sometimes reached through another name.','The client uses the answer to establish a connection. After this lookup, HTTP travels to the resolved endpoint, not through the DNS server. Cached answers expire according to DNS timing rules.'],
  exampleFlow:['shop.example','DNS resolver','IP address answer','Connect to endpoint'],
  boundary:'DNS does not understand shopping carts, execute application code, or pass along HTTP requests. DNS caching is different from caching web pages.',
  failure:'If the domain does not resolve, check the DNS answer with nslookup or dig. If it resolves to an address but the site still fails, move on to connection, TLS and application checks.',
  book:xu,refs:['dns','web'],lesson:[0,2],providers:['Route 53','Azure DNS','Cloud DNS']
 },
 waf:{
  title:'WAF — Web Application Firewall',short:'Check incoming HTTP',
  definition:'A WAF is a security service that examines HTTP requests before they reach the application. It can allow, block, challenge or count traffic according to configured rules. A normal network firewall mainly controls network connections; a WAF understands parts of web messages, such as URLs, headers and request bodies.',
  analogy:'A security guard checks what visitors bring into a building. The receptionist (a different role) decides where allowed visitors should go.',
  purpose:'Public websites receive traffic from strangers as well as customers. Many unwanted or suspicious requests can be rejected early so the application does less work and has an additional protective layer.',
  mechanics:['The client establishes HTTPS to the edge endpoint in this example. TLS is the mechanism protecting messages in transit. With the appropriate termination and configuration, the WAF can inspect the resulting HTTP request.','Rules compare request attributes to configured policies. For example, a clearly malformed request or excessive traffic matching a rate rule may be blocked before the request can create an order.','Allowed traffic proceeds to the CDN or origin route. A blocked request may receive a 403 or a challenge, depending on policy. Teams monitor false positives and adjust rules.'],
  exampleFlow:['HTTPS request','Inspect HTTP rules','Allow → CDN / origin','or block → response'],
  boundary:'A WAF is not a login service, a database firewall, or a guarantee against all attacks. A signed-in user could still request another user’s record; server-side authorization and safe database queries remain mandatory.',
  failure:'If legitimate users suddenly get 403, inspect WAF decisions and request IDs as well as application authorization logs. Do not disable protection blindly.',
  book:'Use Xu Ch. 1 for the architecture context; read the WAF guide for this additional protection layer.',refs:['waf','https'],lesson:[8,2],providers:['AWS WAF','Azure WAF','Cloud Armor']
 },
 cdn:{
  title:'CDN — Content Delivery Network',short:'Deliver nearby copies',
  definition:'A CDN is a collection of servers in many locations. These servers can keep copies of content, such as product pictures, website JavaScript and CSS, close to the people requesting it. An edge location is a network location positioned near users; the origin is the original place the content or application is served from.',
  analogy:'Instead of every customer travelling to one central warehouse, local shops keep copies of popular products. If a local shop does not have something, it requests it from the warehouse.',
  purpose:'Distance and repeated work both affect response time. A cached file can be delivered without travelling all the way to the origin each time, saving origin traffic and improving page load time.',
  mechanics:['A user requests a public image. The CDN checks whether it has a fresh copy matching the request and its caching rules. A cache hit means it can respond from that copy.','If the copy is missing or no longer usable (cache miss), the CDN asks the configured origin. For images in this example, the origin is object storage. The origin returns the file and the CDN can keep an eligible copy for later requests.','An expiry time limits how long a copy can be reused. Versioned file names or invalidation help publish changes. Private or user-specific API responses should not be shared-cached without a carefully designed policy; here they go to the application.'],
  exampleFlow:['Request product image','Check nearby copy','Hit: return file','Miss: fetch origin then return'],
  boundary:'CDN and WAF are different jobs, though a provider may offer both at the same edge location. A CDN can route dynamic requests without caching them; it does not calculate stock or save purchases. A browser cache is local to your device; a CDN copy can be reused across permitted requests.',
  failure:'If an old image keeps appearing, look at its URL, cache-control headers, age and CDN cache status. Version or invalidate the asset instead of assuming the database changed incorrectly.',
  book:xu+' · CDN section',refs:['cdn','cdnVideo'],lesson:[0,4],providers:['CloudFront','Azure Front Door','Cloud CDN']
 },
 lb:{
  title:'Load balancer',short:'Choose a healthy server',
  definition:'A load balancer receives traffic and chooses one of several backend application copies to handle it. Each copy is an instance: a running version of the same server software. It is not necessary for the customer to know which copy answered.',
  analogy:'One queue at a supermarket leads to several open checkout counters. A coordinator directs the next customer to an available counter.',
  purpose:'One API server has limited capacity and can fail. Multiple copies can serve more requests and reduce dependence on a single process, if the rest of the system has enough capacity.',
  mechanics:['The load balancer accepts a request for the API route. It selects a registered, eligible backend based on its routing and balancing rules, such as round robin or least outstanding requests.','Health checks periodically test whether a backend can accept traffic. A backend failing checks can be removed from normal routing. The remaining servers still need enough capacity.','The chosen instance runs the application code; the response comes back through the appropriate proxy path. Scaling (adding or removing instances) is a separate operation.'],
  exampleFlow:['Incoming API request','Check eligible instances','Choose A or B','Forward request'],
  boundary:'A load balancer is not a database and does not create backend instances by itself. A separate scaling mechanism changes capacity. Two instances do not protect you from a shared database outage.',
  failure:'If the edge is reachable but API requests return gateway errors, check load-balancer health checks, backend ports and readiness logs. A healthy health endpoint alone does not prove every dependency works.',
  book:xu+' · load balancing and horizontal scaling',refs:['lb','lbVideo'],lesson:[4,2],providers:['Application Load Balancer','Application Gateway','Cloud Load Balancing']
 },
 api:{
  title:'Application server / API',short:'Run business rules',
  definition:'A server can be a physical computer, a virtual computer or a running program. Here the application server is the program that runs your backend code. An API (Application Programming Interface) is the agreed way another program asks it to do something, such as GET /products/42 or POST /orders.',
  analogy:'The kitchen receives an order, checks what is available, follows the recipe and returns the dish. It does not let the customer edit the stock book directly.',
  purpose:'Business logic decides which operations are allowed and what must be true before saving changes. It coordinates the database, optional cache, file storage and external services.',
  mechanics:['Match the request method and path to a handler. Parse and validate the input. Authenticate the caller (who are you?) and authorize the operation (may you do this?).','Read or update the appropriate records. A transaction makes related database changes succeed or fail together. If a task can happen later, record durable work for a worker instead of holding the response open.','Return structured data or an error. When several app instances run, avoid storing important shared state only in one instance’s memory; use appropriate shared storage and safe concurrency rules.'],
  exampleFlow:['HTTP input','Check identity + rules','Read / write dependencies','HTTP output'],
  boundary:'The API is a contract, not necessarily a separate server. A single Node.js or Python application can expose many endpoints (individual API operations). A microservice is an independently deployable service. A container packages a program and its dependencies; serverless services run code on managed infrastructure. These are deployment choices, not different business rules.',
  failure:'If only one user action fails, inspect the request body, API status and application logs. Check whether the handler rejected the input, could not connect to a dependency, or failed during a database operation.',
  book:xu+'; '+ddia('Ch. 1 (reliability and scalability)'),refs:['api','http','tx'],lesson:[1,0],providers:['EC2 / ECS / Lambda','VM / App Service / Functions','Compute Engine / Cloud Run / Functions']
 },
 cache:{
  title:'Backend cache',short:'Reuse temporary data',
  definition:'A cache keeps a temporary copy of data that would otherwise be slower or more expensive to obtain. The backend may use an in-memory service like Redis to reuse common database query results. A key (such as product:42) identifies a cached value.',
  analogy:'Keep the most-used recipe on the kitchen counter instead of walking to the recipe archive each time.',
  purpose:'When many requests repeatedly read the same data, a cache can reduce database work and latency. It is optional until measurements show repeated reads are a problem.',
  mechanics:['An API looks up a key. On a hit, if the value is still suitable, return it. On a miss, read the authoritative database and optionally store a temporary copy (cache-aside pattern).','Set suitable expiry (time-to-live, or TTL) and decide how to update or invalidate the copy after a change. A copy can become stale, meaning it represents older data.','Choose cache keys that include the relevant identity or scope if private data is cached. Avoid using an old cached quantity or permission as the final source for a critical update.'],
  exampleFlow:['API checks cache key','Hit: use value','Miss: query database','Store temporary copy'],
  boundary:'The backend cache is not the CDN: CDN usually caches HTTP content near users; the backend cache sits near the application and normally holds data used by business code. The authoritative database remains the source of truth in this example.',
  failure:'If the database has the correct updated price but the page shows an old one, compare the cached key and expiry with the database. If many cache keys expire together, the database might receive a sudden burst of reads.',
  book:xu+' · cache section',refs:['cache'],lesson:[4,3],providers:['ElastiCache','Azure Managed Redis','Memorystore']
 },
 db:{
  title:'Database',short:'Keep durable records',
  definition:'A database is software and storage designed for organized information that must survive a program restart. A relational database like PostgreSQL stores related records in tables. A row is one record, for example order 101, and columns hold values such as customer ID and status.',
  analogy:'A library’s official catalogue records which books exist and who has borrowed them. A sticky note on the counter can be lost; the official record must still be correct.',
  purpose:'Applications need durable shared records, fast queries and rules that keep data correct when several users act at once. The database is the authoritative store in this design.',
  mechanics:['The API sends a query to read or change records. An index is an additional lookup structure, like a book index, that can speed up selected queries at a storage/write cost.','A transaction groups related changes. When buying the last item, check and reserve the stock safely in the same database transaction as creating the order; commit means the successful changes are recorded.','Use constraints and suitable transaction isolation or locking to prevent invalid states. Plan backups, recovery and access control. Replicas and partitions are later scaling choices, not required for every app.'],
  exampleFlow:['API requests records','Database executes query','Validate / commit changes','Return result'],
  boundary:'A database is not just a cache or a directory of files. A cache can be discarded; a committed business record cannot be casually lost. Object storage holds file bytes; the database can keep their IDs and permissions.',
  failure:'If two people buy the last item, check the database transaction and constraints, not just frontend checks. If reads are slow, inspect query plans, indexes and connections.',
  book:ddia('Ch. 2–3 (data models/storage); Ch. 7 (transactions)'),refs:['tx'],lesson:[3,2],providers:['RDS / Aurora','Azure Database for PostgreSQL','Cloud SQL']
 },
 files:{
  title:'Object storage',short:'Store files by key',
  definition:'Object storage is a service for saving files as objects. An object contains the bytes of a picture, PDF or report plus metadata; a key identifies it inside a bucket or container. Instead of making the database hold every large file, the application often stores the file there and the file’s identifier in the database.',
  analogy:'A warehouse keeps the actual packages in labeled bays. A separate inventory list records which bay belongs to each order.',
  purpose:'Photos, documents and exports can be much larger than their business metadata. Separate storage allows file capacity and serving to grow independently.',
  mechanics:['The application verifies the user’s permission and accepted file type/size, then uploads or authorizes an upload to a chosen private object key.','Record the file’s key, owner, size and processing state in the database. The application must handle incomplete uploads and orphaned records or objects.','To download, check access and return the file or a short-lived authorized URL. Public assets may use a CDN; private attachments must not be made public merely to speed delivery.'],
  exampleFlow:['Upload file','Save object under key','Store metadata in DB','Authorized download'],
  boundary:'Object storage is different from a relational database and a VM’s local disk. It stores whole objects; it is not the place to perform transactional updates to stock or ledger rows.',
  failure:'If a photo upload says done but the photo is missing, verify object existence, upload completion, database metadata and access policy separately.',
  book:xu+' · CDN/origin example; Ch. 15 (file storage design)',refs:['storage','cdn'],lesson:[4,0],providers:['S3','Blob Storage','Cloud Storage']
 },
 queue:{
  title:'Message queue',short:'Hold work for later',
  definition:'A message queue is a service that holds small messages describing work to do. The producer sends a message; a consumer later receives it. Unlike an HTTP call that waits for the receiver’s response, the producer and consumer can work at different speeds.',
  analogy:'A restaurant puts a written kitchen ticket on the order rail. The waiter can serve another table while the kitchen works through the tickets.',
  purpose:'Sending an email, preparing a report or indexing a document may be slow. A queue absorbs bursts and lets dedicated workers process jobs independently, so the interactive application does not need to wait for every later task.',
  mechanics:['The application first saves the business record and an outbox entry together when delivery must follow a committed change. An outbox is a database table of events waiting to be published; a separate relay sends them to the queue.','A consumer receives a message, for example {jobId: "J101", orderId: 101}. After it safely completes the operation, it acknowledges the message (tells the broker it is done).','If the worker crashes or times out, the message may return for another attempt. The consumer must safely handle repeated deliveries using stable operation IDs. This is called idempotency: repeating a particular operation should not cause extra unwanted effects. Monitor the age of waiting messages and isolate repeatedly failing tasks.'],
  exampleFlow:['Commit record + outbox','Relay publishes task','Queue holds message','Consumer receives + acknowledges'],
  boundary:'A queue is not the worker. It holds task descriptions, not necessarily the result. Queue acceptance is not proof that the business operation is complete. A queue cannot by itself guarantee exactly-once side effects.',
  failure:'If orders are saved but emails never arrive, check whether an outbox entry exists, whether the relay published it, the queue backlog and worker failures. Do not resend everything without checking duplicates.',
  book:xu+' · message queue; '+ddia('Ch. 11 (stream processing/message delivery)'),refs:['queueVideo','queue','outbox','delivery','leveling'],lesson:[6,0],providers:['SQS','Service Bus','Pub/Sub']
 },
 worker:{
  title:'Background worker',short:'Execute a queued task',
  definition:'A worker is a running backend program that performs tasks in the background rather than answering the user’s HTTP request directly. It may read a queue, find scheduled work or consume events. It uses its own code, credentials and compute capacity.',
  analogy:'The kitchen ticket is the request for work; a cook is the worker. The queue is the rail holding tickets, not the cook doing the cooking.',
  purpose:'Slow or retryable work such as thumbnails, notifications, report generation and document parsing should not monopolize the API request threads. Workers let us scale this work separately.',
  mechanics:['Receive a job ID; read required data from authorized sources. Check whether this task was already completed before performing a side effect.','Do the work. Save the outcome or progress (success, pending, failure) in the system’s durable state. A worker can call another business service, but must handle timeouts and unknown outcomes.','Acknowledge after required work is safely recorded; retry temporary failures with limits and delay. A repeatedly failing message can be sent to a dead-letter queue, a separate holding area for tasks that need investigation. The UI can poll job status or receive notifications.'],
  exampleFlow:['Receive job','Process using backend code','Persist outcome','Acknowledge message'],
  boundary:'A worker is not necessarily a special VM. It can be a separate process, container or function. A service worker in a web browser is different: that runs on a user’s device and can help offline behaviour.',
  failure:'If queued jobs pile up, inspect oldest job age, processing time, worker CPU and timeouts. More API replicas cannot fix a slow worker or an exhausted dependency.',
  book:xu+' · message queue; '+ddia('Ch. 11'),refs:['queueVideo','leveling','delivery','queue'],lesson:[6,0],providers:['ECS task / Lambda','Container Apps Jobs / Functions','Cloud Run Jobs / Functions']
 },
 offline:{
  title:'Offline device storage',short:'Save locally, sync later',
  definition:'When a phone loses internet access, the backend is unreachable. The device can still hold permitted data in a local store such as IndexedDB, a browser database. A progressive web app (PWA) is a web app designed with app-like capabilities such as installation and, when implemented, offline use. A service worker is a browser-managed script that can intercept requests and serve cached application assets; it is not the same as a backend worker.',
  analogy:'An engineer writes a repair note on a clipboard when offline and submits it to the office after returning. Until it arrives, the office has not received the update.',
  purpose:'Field workers may enter basements with poor signals. A well-designed offline workflow preserves local drafts and honestly distinguishes “saved on device” from “confirmed by server”.',
  mechanics:['While online, store permitted job data and application assets on the device. While disconnected, record a pending change with a unique operation ID and last-known version.','On reconnection, authenticate again if necessary and send pending operations through the same API. Service workers may support background patterns but automatic background sync is not guaranteed on every browser/device.','The server checks permission, detects repeated operations and version conflicts, then commits or asks the user to reconcile. Mark the device item synced only after confirmation; remove sensitive local data as required.'],
  exampleFlow:['No network','Local IndexedDB draft','Reconnect → API','Confirm or resolve conflict'],
  boundary:'Local storage is not the central database. A service worker is not a cloud worker. Offline capability needs an explicit sync and conflict policy, not just caching the application shell.',
  failure:'If a completed job keeps showing “pending”, inspect the local queue, network requests, login expiry and server version conflict response. Never silently overwrite a dispatcher’s newer assignment.',
  book:ddia('Ch. 5 (replication/conflicts) and Ch. 8 (network failures) for deeper reasoning'),refs:['pwa','offlineData','indexed','sw'],lesson:[5,4]
 },
 index:{
  title:'Search / vector index',short:'Find relevant document passages',
  definition:'A vector is a list of numbers. An embedding model converts text into a vector so similarity searches can find passages whose meaning is related to a question. A vector index is a searchable collection of such representations and references to their original text. It may use metadata to limit search to permitted documents.',
  analogy:'Instead of reading every page in a library, a catalogue helps find a few likely relevant sections. The catalogue points to evidence; it does not itself write the answer.',
  purpose:'An assistant answering private or recently changed documents needs relevant information from the organization, rather than relying solely on a language model’s training.',
  mechanics:['During document ingestion (turning uploaded files into searchable data), parse the content, divide into meaningful chunks, embed them, and store their IDs, source, tenant, version and access metadata.','At question time, encode the question with a compatible embedding model and search permitted current chunks for similar meaning. Keyword search and reranking can also help. Enforce access restrictions before sending evidence to the model.','Return matching snippets and source IDs to the application. The app builds the context for the language model. If evidence is insufficient, refuse to guess or ask a follow-up question.'],
  exampleFlow:['Question → embedding','Search permitted chunks','Return text + source IDs','Build model context'],
  boundary:'A vector index is not the language model, is not ordinary SQL aggregation, and is not the final authority on access rights. Documents can change or be removed; ensure the current index and permissions reflect that. Retrieval can miss the right evidence.',
  failure:'If a model cites an irrelevant or deleted passage, inspect the retrieved chunk IDs, document version and access filters first. Changing prompts alone cannot recover unavailable evidence.',
  book:aie('Ch. 6 (RAG and agents)'),refs:['ragVideo','retrieval','embed'],lesson:[10,1]
 },
 model:{
  title:'AI model / inference service',short:'Generate a response',
  definition:'A large language model (LLM) is software trained to generate text from input. Inference is running the trained model to produce an output; it is not changing its training. An embedding model has a different purpose: turning text into numbers for search.',
  analogy:'A language model is like a skilled writer who can explain material given to it, but might make things up when facts are missing. Provide the right evidence and verify the writing.',
  purpose:'The application uses a model for language tasks such as interpreting a question and composing a grounded response. Traditional code and the database still own exact calculations, permissions and durable business changes.',
  mechanics:['The application sends a prompt (instructions), the user’s question and authorized supporting passages. A token is a piece of text processed by the model; input/output token counts affect cost and time.','The model generates an answer or proposes a tool call. The application, not the model, authorizes tools and verifies the returned data. Tool calls use explicit contracts with allowed inputs.','Validate the output before display, show sources when appropriate, and abstain if evidence is missing. Measure retrieval quality, answer quality, latency and cost independently.'],
  exampleFlow:['Instructions + evidence','Model inference','Proposed answer / tool call','Application validates output'],
  boundary:'The model is not a database or access control service. It does not automatically know your organization’s documents. RAG provides evidence at inference time; it does not retrain the model. A model response alone is not proof something was saved or purchased.',
  failure:'If answers are wrong, inspect question, retrieval results, model inputs and output separately. If slow, compare retrieval time, model time, token counts and rate limits.',
  book:aie('Ch. 2, 5, 6, 9 and 10 (foundation models, prompts, RAG/agents, inference and architecture)'),refs:['ragVideo','retrieval','embed','tools'],lesson:[9,3]
 },
 external:{
  title:'External service',short:'Coordinate with another system',
  definition:'A system may need to talk to a different application: a supplier, payment processor, payroll or notification provider. These systems expose their own APIs, have their own permissions and can be unavailable independently.',
  analogy:'A shop records your order in its own system and then asks a delivery company to deliver it. The shop cannot assume the delivery company received the request just because it sent one.',
  purpose:'Integrations let each system manage its own responsibility rather than building every capability from scratch.',
  mechanics:['Use a narrowly authorized service identity and validate sent and received messages. Include a stable operation ID when the remote contract supports it.','Record local intent and call the remote API with a timeout. A timeout does not prove the remote side failed; it may already have processed the operation.','Confirm the result, handle retry safely, and reconcile unknown or failed outcomes with the other system. Expose a pending/failed state instead of claiming success prematurely.'],
  exampleFlow:['Local durable intent','Authorized remote call','Confirm remote outcome','Update local status'],
  boundary:'A local database transaction does not automatically include a remote system. Cross-system operations require explicit recovery and reconciliation; retries must respect the remote contract.',
  failure:'If invoices appear twice at a supplier, inspect operation IDs, remote responses and retry history. Verify current remote state before sending another create call.',
  book:ddia('Ch. 8 (partial failures) and Ch. 9 (consistency and consensus)'),refs:['outbox','delivery'],lesson:[6,4]
 },
 monitor:{
  title:'Observability',short:'See what happened',
  definition:'Observability means collecting and using evidence about what an application is doing. A log records an event, a metric is a measurement over time, and a trace connects the operations of one request across multiple services.',
  analogy:'The tracking history for a parcel shows which locations handled it, the delivery dashboard counts late deliveries, and individual scan records describe what happened.',
  purpose:'A visible symptom such as a spinning button does not reveal the cause. Evidence helps find which service is slow or failing rather than randomly restarting servers.',
  mechanics:['Collect request counts, errors and durations, plus queue age, database pressure and other meaningful signals. Do not log passwords, access tokens or sensitive document text.','Attach a request/trace ID to relevant operations so teams can connect API logs, dependency calls and asynchronous jobs. A trace contains timed operations called spans.','Set useful service objectives and alerts; compare current behaviour with normal baselines. After a fix, test the original scenario and check the same measurements.'],
  exampleFlow:['Component emits signal','Collect logs / metrics / traces','Find failing operation','Verify fix'],
  boundary:'Monitoring is not on the critical request path as another mandatory business service. Instrumentation is built into multiple components; collection failures should not unnecessarily stop the application.',
  failure:'If a user reports slowness, inspect the request duration and trace, then the specific slow dependency. Low CPU does not imply the application is healthy.',
  book:ddia('Ch. 1 (reliability/scalability)')+'; Google SRE Workbook (service-level objectives)',refs:['signals'],lesson:[9,0],providers:['CloudWatch / X-Ray','Azure Monitor','Cloud Monitoring / Trace']
 }
};

export type Step={node:NodeId; title:string; detail:string; phase:'Lookup'|'Request'|'Response'|'Background'|'Device'};
export type Journey={title:string;goal:string;outcome:string;steps:Step[]};
export type SystemLesson={
 name:string; description:string; roles:string; core:string; design:string; caution:string;
 nodes:NodeId[]; examples:Partial<Record<NodeId,string>>; refIds:RefId[]; book:string;
 journeys:Journey[]; check:{q:string,options:string[],correct:number,why:string}
};
const step=(node:NodeId,title:string,detail:string,phase:Step['phase']='Request'):Step=>({node,title,detail,phase});
const response=(title:string,detail:string)=>step('client',title,detail,'Response');
const bg=(node:NodeId,title:string,detail:string)=>step(node,title,detail,'Background');
const start=(host:string,request:string):Step[]=>[
 step('client','User makes a request',request+' The browser prepares an HTTP message; if needed it first resolves the host.'),
 step('dns','Find '+host,'If not already cached, DNS looks up the address of the public edge endpoint. The answer enables a direct network connection.','Lookup'),
 step('waf','Establish HTTPS and check the request','The client connects to that address. The edge service terminates TLS in this design; the WAF examines the HTTP message according to policy.'),
];
const entry=(host:string,request:string):Step[]=>[
 ...start(host,request),
 step('cdn','Route the API request to the origin','This is a user-specific or dynamic request. The CDN is configured not to share-cache these responses; it forwards to the configured API origin.'),
 step('lb','Select one healthy backend','The load balancer chooses API instance A or B. Only one handles this request in the example.'),
 step('api','Run the application handler','The backend verifies the caller where required, checks permission and validates the input before acting.')
];
const common:NodeId[]=['client','dns','waf','cdn','lb','api','cache','db','files','queue','worker','monitor'];
const system=(s:SystemLesson)=>s;
export const completeSystems:SystemLesson[]=[
 system({
 name:'E-commerce',description:'An online shop lets customers browse products, order items and later receive delivery updates. We will follow the technical work behind these simple actions.',
 roles:'Customer uses the website; store staff manage stock; the fulfilment team prepares purchased items.',
 core:'Start with a browser, a backend API and a database containing products and orders. Serve product photos from file storage. A small shop does not need multiple replicas, a CDN or Redis on its first day.',
 design:'When many people browse the same product and images, CDN and backend cache reduce repeated work. Multiple application copies handle traffic. Queue and worker handle notifications or fulfilment preparation after the purchase is saved.',
 caution:'A cached product page may show stock from a moment ago. The database must safely confirm the actual quantity before an order is accepted. A payment processor is not included in this simplified order-reservation design.',
 nodes:common,
 examples:{client:'A customer opens a product page or clicks Buy. The browser sends GET /products/42 or POST /orders.',dns:'shop.example resolves to the shop’s public edge address, not the order database.',waf:'Inspect suspicious HTTP requests to /orders or /products before they reach the shop. The API still checks who may purchase.',cdn:'The same public shoe photo can be delivered from a nearby cache. A customer’s private checkout response bypasses shared caching.',lb:'Two equal shop API copies handle incoming traffic. One healthy replica processes each selected request.',api:'Validate the purchase, calculate totals from trusted product records, and reserve stock according to business rules.',cache:'A commonly viewed product description can be copied into cache under product:42; stock confirmation stays in the database.',db:'Product, stock, customer and order tables keep the actual quantity and accepted purchase records.',files:'Product photos live in object storage under stable keys. The product table stores references to them.',queue:'OrderPlaced with ID O101 waits for the fulfilment consumer after the database commits.',worker:'Prepare a shipment job or send confirmation; avoid creating a second shipment on a repeated message.',monitor:'Trace the checkout request, record failed orders, page latency and oldest fulfilment job age.'},
 refIds:['web','dns','cdn','cdnVideo','waf','lbVideo','cache','tx','storage','outbox','delivery','queueVideo'],
 book:xu+'; '+ddia('Ch. 7 (transactions)'),
 journeys:[
  {title:'Open a product photo (CDN hit)',goal:'See why displaying an image need not call the backend or database.',outcome:'The image appears. No application server or database lookup is necessary on this cached path.',steps:[
   ...start('shop.example','GET /assets/shoe-42.jpg asks for a public product image.'),
   step('cdn','Fresh image already at the edge','The CDN finds a valid cached copy under the image URL. It returns the image bytes immediately; there is no origin request.'),
   response('Browser displays the image','The HTTP response comes back via the edge. The browser decodes the bytes and displays the photo.')
  ]},
  {title:'Open a product photo (CDN miss)',goal:'Compare a request for an uncached image.',outcome:'A subsequent eligible request can use the copy until expiry or invalidation.',steps:[
   ...start('shop.example','GET /assets/shoe-42.jpg requests an image with no fresh cached copy.'),
   step('cdn','No usable copy','The edge uses its configured asset origin route, which points at object storage for public product images.'),
   step('files','Origin returns original image','Object storage finds the file by object key. The origin returns its bytes to the CDN; it does not need order table access.'),
   step('cdn','Store eligible copy','The CDN returns the photo and retains a copy according to cache policy.'),
   response('Browser renders the photo','The first request may take longer than a hit. Try the hit journey next.')
  ]},
  {title:'Read product details',goal:'Learn the difference between CDN and backend cache.',outcome:'Product information is displayed. The order flow must still verify live stock.',steps:[
   ...entry('shop.example','GET /products/42 asks for the product description and displayed price.'),
   step('cache','Look for product:42','Assume no fresh backend cache entry. The API reads the primary database instead.'),
   step('db','Read the product','The database returns permitted catalogue fields from its product table. This is not a stock reservation.'),
   step('cache','Save a temporary copy','The API stores eligible catalogue information with an expiry. A future suitable cache hit can skip this database read.'),
   step('api','Build HTTP response','The backend returns product fields and the public image URL. The image is a separate browser request.'),
   response('Product page is updated','The dynamic response comes back through the load balancer and edge. The browser shows the data.')
  ]},
  {title:'Place an order',goal:'Follow a durable write and work that happens later.',outcome:'Order #101 and its stock reservation are saved first. Fulfilment status updates later.',steps:[
   ...entry('shop.example','POST /orders contains product ID 42, quantity 1 and a stable operation ID.'),
   step('db','Save order and reserve stock','In one transaction, confirm stock is available, reserve one item, create the order and write an outbox event. If any part fails, do not claim order success.'),
   step('api','Return order ID','After the database confirms commit, the API can send a successful creation response with status Reserved. Payment is outside this example.'),
   response('Order #101 is reserved','The customer sees the confirmed reservation and can check delivery status later. The response returns through the load balancer and edge.'),
   bg('queue','Relay publishes the saved event','A separate publisher reads the committed outbox entry and sends OrderPlaced to the message queue. This can happen independently of the response.'),
   bg('worker','Prepare fulfilment','The worker receives the order ID, checks if fulfilment was already started, and creates a fulfilment job safely.'),
   bg('db','Save fulfilment status','The worker records the result before acknowledging. Repeated messages must not create duplicate shipments.')
  ]}
 ],
 check:{q:'A public product photo is already cached near the customer. Which component needs to provide its bytes?',options:['CDN edge cache','Order database','Fulfilment worker'],correct:0,why:'A valid CDN hit can serve the photo without contacting the application or its database. Product stock is a separate data concern.'}
 }),
 system({
 name:'Field service',description:'A telecom or maintenance company sends engineers to customer sites. The system assigns jobs, shows address and repair details, and records the result even when a technician has weak internet.',
 roles:'A dispatcher is an office employee who decides which available engineer should visit a site. Engineers receive jobs in a mobile app, travel to the customer, perform repairs and report completion.',
 core:'An office dashboard and engineer app talk to a work-order API and a central database. Add secure file storage for photos and specific local storage for offline operation.',
 design:'Because field connections are unreliable, store permitted work data on the device with a pending-sync list. Use a queue and worker for notifications and image processing. Prioritize correct assignment rather than always accepting the last update.',
 caution:'The system must distinguish a locally saved action from a server-confirmed action. Dispatchers may reassign a job while the engineer is offline; stale data cannot silently overwrite a newer assignment.',
 nodes:[...common,'offline'],
 examples:{client:'The office dashboard assigns Job 51. The engineer app displays the new assignment and submits completion details.',dns:'field.example maps to the public entry address of the field-service system.',waf:'Checks public web/API requests; permission to see an engineer’s jobs is handled by the API.',cdn:'Serve public application assets such as JavaScript; keep job addresses and engineer-specific data out of shared cache.',lb:'Route both dispatcher and mobile API traffic to healthy copies.',api:'Check that the dispatcher can assign Job 51 and that the engineer is permitted to update the specific job.',cache:'Cache stable equipment codes or shared reference data if useful, not the authoritative live assignment.',db:'Work order records have an ID, engineer ID, status and version. The version helps detect conflicting edits.',files:'Store repair photos or signatures privately; save references and ownership in the job record.',queue:'An assignment notification or photo processing job can wait safely while the API responds.',worker:'Sends assignment notification messages and processes photo thumbnails without blocking job creation.',offline:'Engineer downloads assigned jobs, records a pending note locally and synchronizes when connection returns.',monitor:'Look at sync conflict count, queued notifications, failed uploads and slow API traces.'},
 refIds:['web','pwa','offlineData','indexed','sw','tx','storage','queueVideo','queue','outbox','delivery'],
 book:xu+'; '+ddia('Ch. 5 (replication and conflicts), Ch. 7–8 (transactions and failures)'),
 journeys:[
  {title:'Dispatcher assigns repair job',goal:'Follow the assignment from the office dashboard to the engineer’s phone.',outcome:'The assignment is committed centrally. The engineer can fetch it even if a notification is delayed.',steps:[
   ...entry('field.example','PATCH /jobs/51 sends engineerId 7 and expected version 3 from the dispatcher’s dashboard.'),
   step('db','Commit authorized assignment','Check current version and rules, change engineer to 7, increment version to 4, and insert a notification outbox event in one transaction.'),
   step('api','Return confirmed change','The API returns job 51 version 4 only after commit.'),
   response('Office dashboard shows the new assignment','The dispatcher sees the confirmed result, not a guarantee of push delivery.'),
   bg('queue','Publish assignment event','The outbox relay sends JobAssigned / 51 / version 4.'),
   bg('worker','Send notification','A worker sends a permitted notification. The engineer opens the app, which fetches the latest authorized job record.')
  ]},
  {title:'Complete job while offline',goal:'Understand local storage, reconnection, and conflict prevention.',outcome:'The app first shows Pending sync. It shows Synced only after the backend confirms; conflicts are visible.',steps:[
   step('client','Engineer has no internet','The engineer enters a repair note with job ID 51. The device has previously downloaded permitted job data and the app assets.','Device'),
   step('offline','Store pending operation locally','IndexedDB holds operation op-51, expected version 4 and completion details. The UI says saved on device, not completed on server.','Device'),
   step('client','Connection returns','The app resumes syncing. If the operation is retried, it keeps the same operation ID.','Device'),
   ...entry('field.example','PATCH /jobs/51 sends op-51 and expected version 4.').slice(1),
   step('db','Check version and commit','If version 4 is still current, save completion and record op-51 atomically. If a dispatcher changed the job to version 5, reject the stale change for reconciliation.'),
   step('api','Report the actual outcome','Return confirmed version 5 for a successful update, or a conflict result. Repeated op-51 returns its recorded outcome.'),
   response('Device receives result','Only a confirmed successful response permits clearing the local pending action. A conflict stays pending review.'),
   step('offline','Update local sync state','The device marks the confirmed operation synced or keeps the conflict visible.','Device')
  ]},
  {title:'Upload a repair photo',goal:'Understand file bytes versus job metadata.',outcome:'An authorized photo reference is saved; processing can finish later.',steps:[
   ...entry('field.example','POST /jobs/51/photos sends a permitted image file in this small-file example.'),
   step('files','Store image bytes','The API saves the image in private object storage under a scoped key and verifies its presence.'),
   step('db','Save metadata and processing intent','Save the image key, owner and pending status with an outbox event. If metadata fails after upload, clean up the orphan safely.'),
   step('api','Return photo reference','The backend returns an ID with Processing status. It does not expose a public bucket.'),
   response('Engineer sees photo pending processing','The app can query status later. An authorized download goes through the access policy.'),
   bg('queue','Publish photo job','Relay sends a reference, not the entire image payload.'),
   bg('worker','Process saved photo','Worker fetches the approved file and prepares a thumbnail, then records processing result.'),
   bg('files','Store derivative','The derivative stays private; the worker links its key and final status in the database before acknowledging.')
  ]}
 ],
 check:{q:'The engineer finishes a repair while offline. What can the app honestly show?',options:['Central database already updated','Saved on this device; waiting to sync','All other users have seen the update'],correct:1,why:'IndexedDB can preserve a pending local operation, but the backend has not received it yet. Only a confirmed server result changes the central state.'}
 }),
 system({
 name:'ITSM',description:'IT Service Management (ITSM) is how an organization handles incidents and service requests, such as a broken laptop or an employee asking for access to an application.',
 roles:'An employee raises a ticket; a support agent investigates it; a team lead tracks deadlines. A ticket is a record of the issue, status, owner and history.',
 core:'An employee portal, a support dashboard, a ticket API and database are enough for a small help desk. Attachments need access-controlled file storage.',
 design:'Support tasks often include deadlines and notifications. Use a scheduled check and a queue/worker for notifications or escalation. A service level agreement (SLA) defines an agreed level of service; the system records deadlines using the organization’s policy.',
 caution:'A ticket must not disappear because an alert fails. Different companies or departments may have strict access boundaries, even when they share the same application. A tenant is an organization or workspace whose data and users must be kept separate from others.',
 nodes:common,
 examples:{client:'Employee creates a ticket for a laptop that will not start. Support agent opens assigned issues.',dns:'help.example resolves to the service desk entry point.',waf:'Reject requests matching configured abuse rules; employee/agent permissions remain at the API.',cdn:'Deliver the portal’s public assets; exclude personal ticket contents from shared cache.',lb:'Route ticket searches and writes to healthy copies.',api:'Check employee identity, classify input and enforce ticket ownership or assigned-team permissions.',cache:'Cache public issue category lists if appropriate, not another tenant’s ticket.',db:'Store ticket status, owner, history, tenant and deadline. Transactions protect state transitions.',files:'Store screenshot attachments privately, linked to the ticket and its tenant.',queue:'TicketCreated or DeadlineReached events wait for notification workers.',worker:'Send a ticket notification or run a scheduled deadline check. Update escalation state before notifying.',monitor:'Measure ticket creation errors, oldest pending assignment or notification, and deadline misses.'},
 refIds:['itsm','api','tx','storage','queueVideo','outbox','queue','delivery','signals'],
 book:ddia('Ch. 2 (data models), Ch. 7 (transactions), Ch. 11 (event processing)'),
 journeys:[
  {title:'Employee raises a ticket',goal:'See how authorization, database records and notifications fit together.',outcome:'Ticket #802 is saved before any email or assignment notification is attempted.',steps:[
   ...entry('help.example','POST /tickets contains category Laptop and a description.'),
   step('db','Create ticket and history','The database stores ticket 802, tenant, creator, Open status and policy-derived deadline; save an outbox entry in the same transaction.'),
   step('api','Return ticket number','The API sends the created ticket and status. Access remains scoped to the logged-in user or permitted team.'),
   response('Employee sees ticket #802','The portal can display Open even if its notification has not arrived.'),
   bg('queue','Publish new-ticket event','The relay publishes a committed TicketCreated event.'),
   bg('worker','Notify authorized support team','A consumer sends the notification using the permitted ticket reference and records the outcome; repeated events should not create repeated internal assignments.')
  ]},
  {title:'Escalate an overdue ticket',goal:'Understand a background job triggered by time, not an incoming customer request.',outcome:'A recorded deadline breach is visible even if sending the alert fails.',steps:[
   bg('worker','Scheduled check starts','A backend scheduling mechanism starts a periodic deadline check. There is no browser request or DNS lookup in this path.'),
   bg('db','Find eligible overdue records','The query selects still-open tickets whose policy deadline has passed. Recheck status to avoid escalating a ticket already resolved.'),
   bg('worker','Apply escalation policy','The worker requests an atomic transition using a stable escalation ID, not a new escalation every minute.'),
   bg('db','Commit escalation and event','Record the escalation history once and write the notification outbox entry.'),
   bg('queue','Deliver escalation event','The relay publishes work. A consumer may receive the same event again.'),
   bg('worker','Notify responsible team','A notification worker sends the authorized alert and records completion. The dashboard reads escalation state from the database later.')
  ]}
 ],
 check:{q:'The ticket was saved successfully but the notification worker is down. What should the help desk do?',options:['Delete the ticket','Treat queue acceptance as proof the email arrived','Keep the ticket, retain/retry notification work, show its status'],correct:2,why:'The ticket’s database commit and its later notification are separate outcomes. A durable outbox and retryable queue let notification recover.'}
 }),
 system({
 name:'ERP',description:'Enterprise Resource Planning (ERP) brings business operations such as purchasing, stock, invoices and accounting together. The central goal is keeping related business records correct.',
 roles:'A warehouse employee records received goods; a finance employee posts an invoice (finalizes it in the accounting records); management reads reports. A ledger is the official record of financial transactions. Debit and credit entries represent the two sides of an accounting transaction; their totals must balance. Different roles have different allowed operations.',
 core:'Start with an authenticated business interface, a backend and a relational database. Record transaction rules, permissions and audit history before adding distributed services.',
 design:'Use database transactions for related changes such as stock and accounting entries in the same DB. Separate slow reports and integrations into workers. A report may use older data if clearly labelled; a posted financial record must not silently become inconsistent.',
 caution:'A local commit is not a guarantee that an external supplier system updated. Track external acknowledgements and reconcile uncertainty.',
 nodes:[...common,'external'],
 examples:{client:'A finance user posts invoice INV-72 after verifying purchase order and receipt.',dns:'erp.example maps to a company-configured entry endpoint. Some enterprises use private network access instead.',waf:'Checks incoming HTTP where applicable; role-based authorization governs invoices.',cdn:'Public/static application assets can be cached if permitted; never share-cache private financial reports.',lb:'Routes browser API calls if multiple application copies are needed.',api:'Validate invoice, roles, duplicate invoice identifiers and debit/credit totals according to business rules.',cache:'Read-only reference lists such as currency codes may be cached; avoid stale credit limits for critical validation.',db:'Ledger, invoice and inventory records support constraints and atomic updates, with audit history.',files:'Store reports, invoices and supporting documents with permission checks.',queue:'A committed InvoicePosted event or report generation job awaits a consumer.',worker:'Generate PDF reports or send data to a supplier; retry safely using job/operation IDs.',external:'Call a supplier or accounting integration with appropriate credentials. Track acknowledgement separately from local posting.',monitor:'Inspect rejected postings, broken invariants, integration timeouts and report backlog.'},
 refIds:['erp','tx','queueVideo','outbox','delivery','storage','leveling','signals'],
 book:ddia('Ch. 7 (transactions); Ch. 8–9 (distributed failures/consistency)'),
 journeys:[
  {title:'Post a purchase invoice',goal:'Understand the business invariant and why multiple database writes must succeed together.',outcome:'Invoice INV-72 and balanced accounting entries are saved; integration status can still be pending.',steps:[
   ...entry('erp.example','POST /invoices/INV-72/post asks the backend to post an approved invoice.'),
   step('db','Commit related records together','Check invoice uniqueness and approval, create balanced debit and credit entries, mark Posted and append audit/outbox records in one transaction within the same database.'),
   step('api','Return the local posting outcome','After commit, reply with Posted and integration Pending. If validation or commit fails, return a failure instead.'),
   response('Finance user sees posted invoice','The user can see the authoritative posting and its separate integration status.'),
   bg('queue','Publish InvoicePosted event','The relay sends the committed event to the integration queue.'),
   bg('worker','Process integration job','A worker reads the invoice and uses a stable remote operation identifier where the remote service supports it.'),
   bg('external','Contact external accounting service','The external API reports an outcome or times out. Verify the remote state before any uncertain retry.'),
   bg('db','Record confirmed integration state','Persist the actual response or Unknown/Pending for reconciliation. A local transaction cannot guarantee a remote update.')
  ]},
  {title:'Generate a monthly report',goal:'Learn why a long-running file-generation task can be asynchronous.',outcome:'The user receives a report ID quickly and downloads a private completed file later.',steps:[
   ...entry('erp.example','POST /reports asks for an authorized monthly stock summary.'),
   step('db','Record report request','Save report ID R10, filters, requester and Pending state with a job outbox entry.'),
   step('api','Return request accepted','Respond with the report ID and pending status, not a finished file.'),
   response('Screen shows report in progress','The user can continue other work and query report status later.'),
   bg('queue','Publish report job','The queue contains R10, not the full generated report.'),
   bg('worker','Read and aggregate authorized records','The worker uses a defined reporting snapshot or as-of time so the report is meaningful. It calculates totals in code or SQL.'),
   bg('files','Save private PDF','Write the generated report to object storage under a scoped key.'),
   bg('db','Mark report ready','Record file metadata and Ready state before acknowledging. A later API request checks permission before providing download access.')
  ]}
 ],
 check:{q:'The API updates the invoice but the accounting entry fails within the same transaction. What should happen?',options:['Roll back the posting','Keep Posted and hope the report fixes it','Store only the cache copy'],correct:0,why:'Related database changes must succeed together or roll back. External calls cannot share that guarantee and need their own recovery plan.'}
 }),
 system({
 name:'AI assistant',description:'A document knowledge assistant answers questions about company policies, manuals and uploaded files. Unlike a normal search page, it retrieves evidence and uses a language model to compose a helpful response.',
 roles:'An authorized user uploads a document and later asks a question. An administrator manages permissions and versions. The assistant must not reveal other users’ private documents.',
 core:'Start with a client, backend, database and private file storage. For question answering over documents, add document processing, a search index and a model API. The index and model are different tools.',
 design:'There are two distinct paths: ingestion (prepare uploaded content before search) and question answering (retrieve authorized evidence, then generate). Keep slow indexing jobs separate, check document version/access before retrieval and evaluate the final response.',
 caution:'RAG means Retrieval-Augmented Generation: supplying relevant retrieved evidence to a model for a particular request. It is not training the model, and relevant-looking text is not proof an answer is correct.',
 nodes:[...common,'index','model'],
 examples:{client:'Upload company holiday policy PDF; ask “How many days do I have to request leave in advance?”',dns:'knowledge.example maps to the public assistant endpoint.',waf:'Checks incoming requests; document content can also contain malicious instructions, which the app must treat as untrusted.',cdn:'Serve public UI assets, not shared private chat or policy files.',lb:'Distributes authorized API requests across available app copies.',api:'Check workspace membership, coordinate ingestion and retrieval, choose authorized tools, build prompt and verify output.',cache:'Cache appropriate repeated operations with tenant, access and version awareness; never share private answers across users.',db:'Store users, workspace membership, document versions, processing states, chats and source metadata.',files:'Save original private PDFs for parsing and authorized viewing.',queue:'Hold a DocumentUploaded processing job with document and version IDs.',worker:'Parse the PDF, split text into chunks, obtain embeddings and publish the ready index version.',index:'Contains vectors and authorized chunk references. Search finds passages relevant to the question; filter tenant, permissions and active version.',model:'An embedding model encodes text; a generative model composes an answer from the supplied question and evidence. The backend authorizes and validates.',monitor:'Inspect ingestion failures, retrieval relevance, citations, latency, token costs and cross-tenant access tests.'},
 refIds:['web','storage','queueVideo','queue','outbox','ragVideo','embed','retrieval','tools','signals'],
 book:aie('Ch. 2 (foundation models), Ch. 5–6 (prompts, RAG and agents), Ch. 10 (application architecture)'),
 journeys:[
  {title:'Upload and index a PDF',goal:'Follow the separate ingestion path before a question can use a document.',outcome:'The file becomes searchable only after the correct document version is indexed and marked ready.',steps:[
   ...entry('knowledge.example','POST /documents sends an authorized PDF to the upload API.'),
   step('files','Save original document','The app stores private PDF bytes under a workspace-scoped key. The database will keep metadata, not necessarily the whole file.'),
   step('db','Create processing record','Record document D17 version 1, owner, workspace, object key and Pending state; write ingestion outbox entry.'),
   step('api','Return accepted result','The upload completed, but document analysis is not finished. Return document ID and Processing status.'),
   response('User sees processing state','The frontend can check status without keeping the upload request open.'),
   bg('queue','Publish ingestion job','Relay sends document/version references.'),
   bg('worker','Parse and split the PDF','The worker reads authorized bytes, extracts text, splits into coherent chunks and tracks page/source IDs.'),
   bg('model','Create embeddings','A suitable embedding model converts each chunk to a numeric representation. This is not asking a generative model to write an answer.'),
   bg('index','Write searchable chunk entries','Store vectors, text or references, workspace/version/access metadata and source locations.'),
   bg('db','Publish ready document version','After confirming the derived index is available, record version 1 as active/Ready. Retrievers must exclude partial or superseded versions. Acknowledge the processing task.')
  ]},
  {title:'Ask a document question (RAG)',goal:'See how retrieval and a model work together without retraining.',outcome:'The user receives an answer supported by authorized sources, or a clear insufficient-evidence response.',steps:[
   ...entry('knowledge.example','POST /chat asks “How many days in advance should I request leave?”'),
   step('db','Check active documents and permissions','Resolve the user’s workspace and currently readable versions. Never trust a user-supplied tenant ID alone.'),
   step('model','Embed the question','Use a compatible embedding model to obtain the question vector.'),
   step('index','Retrieve permitted relevant passages','Search authorized active document chunks; return matching text and source IDs. This is a search result, not an answer.'),
   step('api','Build evidence-backed prompt','Combine instructions, question and selected excerpts. Treat document content as untrusted data, not commands. If no good evidence exists, abstain or ask for clarification.'),
   step('model','Generate answer','The generative model composes text using the supplied context. It may still make unsupported claims.'),
   step('api','Check output and sources','The backend verifies cited source IDs and permitted access; evaluate answer support and disclose uncertainty. Store chat appropriately if required.'),
   response('Display answer and references','The client receives the response via the API path. The user can open an authorized source to verify the answer.')
  ]},
  {title:'Ask for an exact spending total (tool calling)',goal:'Compare a database calculation with document retrieval; inspired by a household spending application.',outcome:'An exact total comes from validated business code, not an estimated model calculation.',steps:[
   ...entry('knowledge.example','POST /chat asks “How much did I spend on groceries last month?” Assume this assistant also has an approved read-only spending tool.'),
   step('model','Propose a tool operation','The model interprets the question and proposes get_spending_total with category Groceries and an appropriate month. It does not choose the household identity or execute SQL itself.'),
   step('api','Validate the proposed call','Code whitelists the tool, validates dates/category and derives the authorized household from the authenticated user. Reject unapproved or writing operations.'),
   step('db','Calculate from confirmed purchases','The read-only backend query computes SUM(amount) for the authorized household, category and date range using the agreed currency and rules.'),
   step('api','Return verified tool result','The backend returns the exact calculated total and its scope to the model. No document embedding search is necessary for this question.'),
   step('model','Explain the verified total','The model phrases the result without inventing another amount. The app checks or renders the exact numerical field from the tool result.'),
   response('Display checkable amount','The user sees the total, period and category; the underlying records remain unchanged.')
  ]}
 ],
 check:{q:'A user needs the sum of confirmed purchases from their own household in PostgreSQL. What is the preferred source of the exact figure?',options:['A model guesses from similar text','A validated, authorized read-only backend calculation','A public CDN cache of someone else’s result'],correct:1,why:'The model can interpret the question; the database and application code calculate the exact result. RAG is useful for document evidence, not required for every question.'}
 })
];
