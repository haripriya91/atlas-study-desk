// Original lesson narration. Stage names and node IDs match visual-lessons.ts.
// Explain the problem first, then the mechanism, then why the decision matters.
export type TeachingStage={setup:string;steps:string[];reason:string;nodes:Record<string,string>};
export type TeachingStory={problem:string;outcome:string;journey:string[];stages:Record<string,TeachingStage>};
const t=(setup:string,steps:string[],reason:string,nodes:Record<string,string>):TeachingStage=>({setup,steps,reason,nodes});
export const teachingStories:Record<string,TeachingStory>={
 '0/0':{
 problem:'Imagine you manage a repair company. A customer phones to report a broken electricity meter, an office employee schedules a visit, and a field engineer needs the latest address and instructions on a phone. Without a shared system, everyone keeps separate notes and can easily make contradictory decisions.',
 outcome:'We will build a simple field-service application from those needs. You will see why screens, a backend and a database are different jobs, and when adding file storage, a queue and offline support is worth the complexity.',
 journey:['Report a problem and assign the job','Save one reliable shared record','Read it from another device','Handle photos, notifications and lost connectivity'],
 stages:{
 'The problem':t('Before choosing AWS, Azure or any programming language, understand the people and their work.',[
  'The customer reports a faulty meter and wants to know whether help is coming.',
  'A dispatcher is the office employee who organizes jobs: they choose an available engineer, a date and a location.',
  'The engineer travels to the customer, completes the repair and reports the result. All three must see the same job status.'
 ],'These actions are functional requirements. Speed, availability, access permissions and offline behavior are quality requirements. They explain which architecture we need.',{r:'The customer creates the initial repair request. They should see their own job, not every customer’s jobs.',u:'The dispatcher coordinates the work from the office dashboard. They need a reliable list of jobs and who is assigned.',t:'The field engineer is the technician doing the repair. Their mobile app must show their assignments and let them report completion.'}),
 'Small system':t('Start with the smallest system that lets the dispatcher and engineer share a job. Do not start by buying twenty cloud services.',[
  'The browser displays a form and job list. This is the frontend: the part people see and interact with.',
  'A backend program receives a request through an API (an agreed way for two programs to communicate). It checks who is asking and whether the operation is allowed.',
  'The backend reads or changes a database record. Unlike the browser screen or temporary program memory, durable storage keeps the job when the process restarts.'
 ],'The three pieces can begin on a small deployment. Separating their responsibilities does not mean each must immediately be a separate machine.',{u:'The dispatcher’s browser renders the dashboard and sends requests. It is not the final authority for job data.',a:'This backend API implements job rules. For example, it checks that the dispatcher can assign an engineer before touching the database.',d:'Job 51 is one stored record. Version 3 is a revision number that can help detect conflicting updates.'}),
 'API request':t('The dispatcher selects engineer number 7 and clicks Assign. A click alone only changes the local screen; the shared record must be updated on the server.',[
  'The browser sends an HTTP request to PATCH /jobs/51. PATCH means we intend to modify part of an existing job; 51 identifies the job.',
  'The request contains engineerId 7 and the version that the dispatcher last saw, 3. The server verifies the caller, permission, and valid assignment.',
  'The backend attempts to update the matching record only if its version is still 3. If another dispatcher already changed it, the operation can be rejected rather than silently overwrite the newer decision.'
 ],'The browser is not trusted to enforce business rules. A version check helps prevent two users from accidentally overwriting each other.',{u:'The dashboard converts the Assign click into an API request containing the job ID, engineer ID and expected version.',a:'The job API authenticates the dispatcher, checks the assignment and prepares a conditional database update.',d:'This job record is still version 3 before saving. The server can compare the expected version with the stored version.'}),
 'Commit':t('The backend has validated the assignment. Now it must make sure the change is actually saved, not merely promised.',[
  'A database transaction is a group of changes treated as one unit. The backend updates the assignment and advances the record to version 4.',
  'The database confirms the commit: the transaction has succeeded according to the database’s durability guarantees.',
  'Only after confirmation does the backend return a successful HTTP response. The dispatcher can then display Assigned instead of Saving.'
 ],'If the write fails, do not report success. If a network failure hides the response after a commit, the client may need to check the real state or retry safely.',{u:'The screen waits for confirmation from the backend before showing a confirmed assignment.',a:'The backend controls the transaction and returns a success response after the database confirms it.',d:'Version 4 is the newly committed record, including engineer 7. Readers of this authoritative record can see the new assignment.'}),
 'Second client':t('Imagine the engineer opens their company app five minutes later. They are using a different phone and were never connected to the dispatcher’s browser.',[
  'The mobile app asks the same backend for the jobs belonging to the signed-in engineer.',
  'The backend checks this user’s permission and retrieves assignments from the database.',
  'It sends only the permitted records back. The mobile app renders the address, fault and appointment.'
 ],'Shared durable state is what connects separate users. The backend protects access; the phones do not need to exchange database credentials or talk directly to each other.',{t:'Engineer 7 uses a separate mobile client, which requests their assignments through the API.',a:'The work-order API determines which jobs this engineer is entitled to see and reads those records.',d:'The stored version 4 assignment is the common source of truth for both screens.'}),
 'Files':t('The engineer takes a photo of the repaired meter. A photo may contain millions of bytes, unlike a small job status field.',[
  'The app uploads the photo using an authorized operation. The backend, or a scoped upload URL, places its actual bytes in object storage.',
  'Object storage keeps files under identifiers such as object keys. It is useful for images, PDFs and other large binary data.',
  'The database keeps the file’s identifier, job association, owner and status; the backend checks access before making it available.'
 ],'Separating large files from searchable business records is often simpler to scale and manage. A private photo must not become public just because it has a URL.',{t:'The technician captures a repair photo and uploads it as part of the authorized job workflow.',a:'The backend verifies job ownership and coordinates storing the file and recording its metadata.',d:'The job database links a photo identifier to the job; it need not contain the whole image.',f:'Object storage holds the original photo bytes durably under a private object key.'}),
 'Background':t('The dispatcher expects the Assign button to finish quickly. Sending an email or push notification may depend on another service and can take longer or fail.',[
  'In the same database transaction as the assignment, add an outbox record that says a notification needs to be sent. This prevents forgetting the work when the server crashes after saving.',
  'A separate relay reads that outbox and publishes a message to a queue, which acts like a waiting list for tasks.',
  'A worker program takes the message, attempts delivery and records the result. If delivery fails, use controlled retries and prevent duplicate notifications where possible.'
 ],'The assignment should remain saved even when notification delivery is temporarily unavailable. The outbox and queue separate reliable business state from slow background work.',{d:'The database stores the assignment and the outbox entry together; the relay (not the database itself) publishes the entry.',q:'The queue retains the notification task until a worker can process it. It is not the job’s authoritative record.',w:'The worker is a separate running program that consumes tasks and attempts delivery, with failure and retry handling.'}),
 'Offline':t('The engineer enters a basement without Wi-Fi or mobile data. They still need to record the repair, but cannot currently reach the shared backend.',[
  'The mobile browser stores the pending note locally, for example in IndexedDB: a browser database on that device.',
  'The app marks it as Pending sync rather than Saved to server. It retains a unique operation ID and the version of the job last seen.',
  'When the connection returns, the app sends the pending operation. The backend checks permission and version, applies it once if valid, or reports a conflict.'
 ],'An offline app must distinguish local success from server success. Retries and version checks help avoid duplicate or conflicting work.',{t:'The mobile app allows work to continue without a connection, but displays unsynchronized status honestly.',l:'IndexedDB stores pending client-side data on the device. It is not the shared cloud database and can be lost or cleared.',a:'The API is unavailable while offline. After reconnect, it validates and deduplicates the operation.',d:'The shared version may change while this device is offline. That is why the backend checks conflicts.'}),
 'Architecture':t('We designed the field-service system around a real problem. Now compare other businesses to see why their architecture may differ.',[
  'An online shop serves many public images and product pages. Nearby cached copies can speed them up, while actual purchases still need reliable stock and payment checks.',
  'Field service needs offline work, and an IT service management (ITSM) system needs tickets, approvals and deadlines.',
  'An enterprise AI assistant needs access-controlled document search and model answers based on evidence, rather than only a form and database.'
 ],'Architecture is not a checklist of fashionable tools. Start with requirements, choose the simplest reliable solution and add complexity when evidence justifies it.',{shop:'The shop focuses on public catalogue performance, checkout correctness and traffic spikes.',f:'Field service focuses on assignments, shared job records and offline synchronization.',itsm:'ITSM means IT service management: requests and incidents are tracked, assigned and escalated with deadlines.',ai:'An AI assistant needs to retrieve relevant, permitted source information and generate grounded answers.'})
 }},
 '0/1':{
 problem:'Imagine you are organizing a workshop. You want to print the registration link on a small poster and share it in a message. The original address is long, full of parameters, and difficult to copy or type: https://example.org/events/workshops/register?city=munich&session=december. A URL shortener gives you a compact address such as https://go.example/k4P9 that sends visitors to the original page. These are fictional example addresses.',
 outcome:'We are not compressing the destination webpage or hiding it securely. We are creating a small lookup service. We will learn how to save a short code, find the original address, redirect a visitor and plan for high traffic without corrupting links.',
 journey:['Create a short code for the long link','Save code and original URL in a database','Look up the code when someone opens it','Redirect the browser to the destination'],
 stages:{
 'Goal':t('Think of a short link as the number on a luggage ticket. The number refers to a particular bag; it is not the bag squeezed into a smaller shape.',[
  'A user submits the full registration URL to our shortener.',
  'The shortener creates an unused code, for example k4P9, and remembers which original address belongs to that code.',
  'It gives the user a short address. Later a visitor opens it, the shortener finds the original address and asks the browser to go there.'
 ],'Short links are easier to share, print and type; the service may also support controlled expiry or click counts. They introduce a dependency on the shortener, can conceal an unsafe destination, and are not an authentication mechanism.',{u:'This is the original destination URL. It can contain a long path and query parameters; we retain it rather than modify the destination page.',a:'This is our application, a web service that creates codes and later resolves them. It must keep a persistent mapping, shown in a later stage.',d:'The short URL contains the shortener’s hostname and the generated code. It is a new web address, not the original page or its compressed content.'}),
 'Traffic':t('Suppose 100,000 organizers create links each day, but many more visitors open the links. Creating and opening a link are different operations.',[
  'There are 86,400 seconds in a day. Divide 100,000 by 86,400: around 1.16 link creations per second on average.',
  'Divide 1,000,000 visits by 86,400: around 11.6 redirect lookups per second on average. For a rough five-times peak, plan for about 6 creations and 58 lookups per second.',
  'Traffic is not uniform. An event poster or viral post might create a short burst of requests. Use measurements and realistic estimates before provisioning.'
 ],'A read-heavy service can optimize lookup speed differently from creation. The estimate helps select initial capacity, not predict the exact future.',{w:'These requests create new mappings, so they require validated writes and collision-safe insertions.',a:'The API receives both operations; it should measure writes, lookups, latency and errors separately.',r:'Visitors opening existing short links create read traffic, often much more frequent than creation.'}),
 'Storage':t('Our service has to remember mappings after a restart. Estimate the space before choosing an expensive database cluster.',[
  'Assume an average saved mapping takes roughly 500 bytes including the code, original URL and record overhead.',
  'At 100,000 new mappings per day, that is 50 million bytes, about 50 MB each day.',
  'Multiply by 365 to get roughly 18.25 GB of mapping data per year. Actual storage also depends on indexes, backups, replicas, deletions and URL lengths.'
 ],'This simple back-of-the-envelope estimate lets us evaluate storage needs. It is an assumption, not a measured database size.',{u:'Every successful create produces one new mapping record unless your product deliberately deduplicates links.',d:'The database stores the mapping durably. A code is usually an indexed lookup field.',f:'The yearly number is estimated accumulated data, not a separate physical storage service required by the design.'}),
 'Write':t('The organizer pastes their URL and clicks Shorten. We now move from the high-level idea to a concrete creation request.',[
  'The browser sends POST /links with the original URL in the request body. POST is commonly used to create a new resource.',
  'The backend validates the URL and allowed schemes, checks applicable abuse and access rules, then generates a candidate code.',
  'It inserts code and URL together in a database table with a unique rule on the code. After the insertion succeeds, it returns status 201 Created and the new address.'
 ],'The saved mapping is the contract with the user. Returning the short link before saving could give them an address that never works.',{u:'The frontend collects the original URL and displays the newly created short address.',a:'The backend validates input, generates a code, and coordinates saving the mapping before confirming creation.',d:'A mapping is a record such as code k4P9 → original URL. A unique database constraint ensures two different mappings cannot own the same code.'}),
 'Collision':t('Imagine two organizers submit links at almost the same moment. Both backend requests happen to generate k4P9. This is a collision.',[
  'Each request tries to insert its code into the same database.',
  'A unique constraint makes the database reject the second insertion using the existing code, instead of replacing the first organizer’s link.',
  'The rejected request generates a fresh candidate and tries again within a safe retry limit. If it cannot create a link, report failure.'
 ],'Checking first and inserting later is not sufficient with concurrent requests. The database must enforce uniqueness atomically.',{u:'Request A proposes code k4P9 for its own original URL.',v:'Request B independently proposes the same code for a different URL, creating a collision.',d:'The database’s unique index or constraint prevents two rows from owning k4P9. It decides which insert succeeds.'}),
 'Read':t('A visitor receives the poster’s short link and types it into a browser. This person did not create the link, so they only need to resolve it.',[
  'The browser sends GET /k4P9 to go.example, the shortener’s own host.',
  'The backend extracts k4P9 from the path and looks up the corresponding mapping in the database.',
  'If the mapping exists and is permitted, the backend prepares an HTTP redirect with the saved destination. If missing, expired or disabled, it returns an appropriate error.'
 ],'The shortener performs a lookup; it does not fetch the whole destination page on the visitor’s behalf. This is why the read path can be small and fast.',{u:'The visitor’s browser requests the short code. It is not yet accessing the original registration site.',a:'The backend resolves the code and decides whether the destination is still allowed.',d:'The database lookup uses the code to find the original URL and any expiry or disabled status.'}),
 'Response':t('The shortener has found the registration URL. How does the visitor actually arrive there?',[
  'The shortener sends a 302 Found HTTP response with a Location header identifying the original destination in this example.',
  'A browser knows how to handle a redirect. It makes a new request to that full URL, potentially doing another DNS lookup and connection.',
  'The destination website responds independently. If it is down, the shortener may have redirected successfully but the destination still fails.'
 ],'Choose 302 when a temporary redirect fits the product, or an appropriate permanent redirect when the mapping is intended to be permanent. Redirect caching and editability matter. Shortening does not make the destination website available or secure.',{a:'The shortener returns the destination instructions in an HTTP redirect response, rather than the destination’s page.',u:'The browser reads Location and navigates to the original address with a separate request.',o:'The original host serves its own webpage. Our shortener does not own its data or control its availability.'}),
 'Scale':t('A workshop link becomes popular. Thousands of visitors request the same code, even though its destination rarely changes.',[
  'The backend may keep a temporary copy of frequently read code-to-URL mappings in a cache, so it avoids repeated database work.',
  'If the API itself becomes a bottleneck, run several copies of it and put a load balancer in front to spread requests across available copies.',
  'Keep the database authoritative. Remove stale cached mappings when a link is changed, expires or is disabled; measure the effect on capacity.'
 ],'Add infrastructure when you have a demonstrated need. A cache or extra API copies do not fix every bottleneck, and link correctness is more important than serving a stale unsafe destination.',{u:'The visitor makes the same GET request regardless of how many backend instances exist.',lb:'The load balancer chooses an available API instance. It does not create links or decide their destination.',a:'Each API copy can perform the same lookup; the shared database keeps mappings consistent.',c:'The backend cache holds eligible frequently requested mappings temporarily; expiry and invalidation are necessary.',d:'The durable database is still the authoritative source for link mappings, changes and disabled status.'})
 }},
 '0/2':{
 problem:'You can type a website name easily, but a computer needs more precise information to deliver the request. Imagine sending a parcel to an office building. The building has an address, and many departments inside it. A domain name is the human-friendly name; an IP address is a network destination; a port helps the receiving computer select the network service.',
 outcome:'Follow a browser from https://shop.example/products to an example server address. You will learn why DNS, IP, ports and protocols are separate, what the default HTTPS port means, and how to identify which layer is failing. All addresses are examples.',
 journey:['Join a network','Resolve the website name','Reach an IP address and service port','Diagnose DNS, connection or application errors'],
 stages:{
 'Address':t('Think of the URL https://shop.example/products as instructions: use secure HTTP, contact the shop’s hostname, and ask for the products resource.',[
  'DNS (Domain Name System) looks up shop.example and may return an IPv4 address such as 203.0.113.10. This is a documentation/example IP address, not a live shop.',
  'Multiple network services may listen at the same IP address. A port is a numbered logical endpoint used by a transport protocol to distinguish them. Ports are not physical sockets on the machine.',
  'Why 443? The HTTPS URL scheme has a standardized default port of 443. If no port is written, the browser uses this default. Plain HTTP defaults to 80. For HTTPS over TCP, it connects to TCP port 443; HTTP/3 typically uses QUIC on UDP port 443.',
  'An administrator could configure HTTPS on another port, for example 8443. Then use https://shop.example:8443/products and the server must listen on that port. Encryption comes from TLS, not from the number 443.'
 ],'DNS tells us where to reach a host, the protocol and port tell us which network service to reach, and the URL path identifies the resource after an HTTP connection is established.',{u:'The full URL includes the HTTPS scheme, shop.example hostname and /products path. With no explicit port, HTTPS uses port 443 by convention.',d:'203.0.113.10 is a reserved example IPv4 address. It represents the network destination DNS may return (often a proxy or load balancer, not necessarily the final application machine).',a:'TCP port 443 is the standard default for HTTPS over TCP, so browsers know where to connect without the URL specifying it. HTTPS can use another configured port like 8443; the client must specify it. HTTP/3 usually uses UDP 443.'}),
 'Local network':t('Before the browser can talk to the shop, your laptop has to join your home network. Imagine connecting to your home Wi-Fi.',[
  'DHCP, a protocol for automatic network configuration, can assign the laptop a private IP such as 192.168.1.23 and provide the gateway and DNS address.',
  'For devices on the local link, Ethernet or Wi-Fi uses hardware/link-layer identifiers called MAC addresses. These do not identify global Internet destinations.',
  'For an IP address outside the local network, the laptop sends traffic to its default gateway, often the home router. The router forwards traffic toward other networks.'
 ],'A device can have a local address and still reach public Internet services through its network gateway (often with IPv4 address translation). Connection problems can begin before DNS or HTTP.',{u:'192.168.1.23 is an example private IPv4 address assigned on the home network, not the website address.',r:'192.168.1.1 is the example local router/gateway. It forwards traffic toward other networks; the number is configurable, not compulsory.',net:'The Internet is many interconnected networks. The home router hands packets to upstream networks, which route them toward the destination.'}),
 'DNS lookup':t('You remember shop.example more easily than a numeric IP. The browser needs an address before it can connect, like looking up an office phone number.',[
  'The client first checks whether it already has a usable DNS answer.',
  'If not, it asks a recursive DNS resolver. That resolver may find the answer in its own cache, or consult the DNS hierarchy: root servers, top-level domain servers, and the domain’s authoritative DNS service.',
  'The authoritative service supplies relevant records. A records carry IPv4 addresses and AAAA records carry IPv6 addresses. The resolver returns the result to the client.'
 ],'DNS is a lookup service, not a web server or a pipe that carries the product page. Multiple addresses can be returned. The actual HTTP request is a subsequent operation.',{u:'The browser or operating system asks for the IP address associated with the hostname. It does not send /products to DNS.',dns:'A recursive resolver obtains DNS answers on the client’s behalf. It may reuse a valid cached answer or query other DNS servers.',auth:'The authoritative DNS server provides records for its zone; it is the source for that zone’s information, not necessarily the server running the shop.'}),
 'DNS cache':t('If you visit the same shop again a minute later, asking the entire DNS hierarchy every time would waste work.',[
  'DNS answers include a time to live, or TTL. A resolver can keep a reusable answer while its remaining TTL is valid.',
  'In our example, shop.example resolves to 203.0.113.10 with 60 seconds remaining. After expiry the resolver may need to look up a fresh answer.',
  'A domain may use a CNAME to point to another name, which is then resolved. If the owner changes an address, some clients can still have the previous valid cached result for a while.'
 ],'DNS caching reduces lookups and latency, but changes can take time to appear. During troubleshooting, check which resolver answered and whether its answer is cached.',{u:'The browser reuses a usable address or asks the resolver again; it does not control every resolver’s cache.',dns:'TTL 60 s means this example cached answer has about 60 seconds of validity remaining, not that every browser refreshes at the same time.',auth:'The domain owner can update authoritative records, but this does not immediately erase independent cached answers.'}),
 'Packets':t('Sending an entire product page as one giant message would be difficult across networks. Data is carried in smaller units that routers can forward.',[
  'The sending system divides transport data as appropriate. IP packets contain a header with network addressing information and a payload that may carry a TCP segment or UDP datagram.',
  'A router examines the destination address and forwards the packet to its next hop. Each router makes local forwarding decisions; it does not understand the shop’s business operation.',
  'Packets can be lost, delayed or take different paths. IP itself does not promise reliable or ordered delivery. TCP or QUIC can provide reliability at the transport layer.'
 ],'Do not confuse an IP packet with a complete HTTP request or a TCP sequence number. The layers work together to move data across different networks.',{u:'The browser’s request is passed through transport and IP networking before reaching the first router.',r:'The first router looks at IP addressing and chooses a next hop toward the remote network.',r2:'A router in or near the destination network forwards packets closer to the endpoint.',a:'The endpoint receives packets at the destination IP; the receiving network stack delivers transport data to the appropriate service.'}),
 'Ports':t('On one laptop you can run a frontend, a backend and a database at once. They share the computer but need different listening endpoints so requests reach the correct process.',[
  'In a typical local development setup, Vite may listen on port 5173. Open http://localhost:5173 to load the frontend.',
  'A backend API might be configured on port 8000, while PostgreSQL commonly listens on 5432. Those values are defaults or choices, not rules that every project must follow.',
  'Localhost refers to the current host or network namespace. The frontend calls the API through its configured address or development proxy; the backend connects to the database through the database protocol.'
 ],'A service must be listening on the expected port. A browser cannot assume that 8000 always means API or that a port number alone proves the protocol or security. A frontend should not connect directly to a private database.',{u:'The browser is the client. localhost points back to its own host or network namespace, not to an arbitrary cloud server.',a:'5173 is Vite’s common default for its development server. You may configure it differently.',b:'8000 is an example configured API port (common in some Python development setups). It is not required for all APIs.',d:'5432 is PostgreSQL’s usual port. The application backend connects using a database driver and credentials, not browser HTTP.'}),
 'Diagnosis':t('A customer says the shop will not open. Instead of randomly restarting services, determine how far the request got.',[
  'If the hostname cannot be resolved, investigate DNS configuration, resolver behavior and local connectivity.',
  'If DNS returns an address but the connection is refused, check the exact destination, transport, listener and firewall or forwarding rules. The target may be reachable but nothing is accepting the connection.',
  'If the browser gets HTTP 404, enough of the network and HTTP path worked for some server to respond. Investigate the requested path, routing or resource.'
 ],'Each symptom provides evidence about a different layer. Check the earliest failing step first. A timeout is not the same as a refusal or HTTP error.',{u:'The client is where the error is observed; use the browser network panel or a command-line HTTP client to inspect it.',dns:'The DNS lookup is successful in this diagram, so it is not the first suspect for the refused connection.',a:'Connection refused indicates the targeted connection was rejected, often because no process listens at that address and port; inspect listener and network policy.'})
 }},
 '0/3':{
 problem:'You click Products in an online shop and expect a list to appear. But the Internet does not move information as a single magic action: it needs agreed ways to address data, deliver it, protect it and express what the browser wants.',
 outcome:'Follow one HTTPS request from connection establishment through encryption, HTTP request, database query and response. Understand why TCP, TLS and HTTP are distinct, and learn to diagnose time spent at each layer.',
 journey:['Choose transport and connect','Protect the conversation','Send an HTTP request','Receive the result and measure delay'],
 stages:{
 'Layers':t('Imagine mailing a handwritten order. The order has meaning, but it also needs an envelope, a destination address and a way to travel. Network layers play similar, separately defined roles.',[
  'HTTP describes the request, such as GET /products, and the response. It is what the browser and server application understand.',
  'TCP or QUIC handles transporting the information with its own rules. IP supplies addresses and routing for packets.',
  'Wi-Fi or Ethernet carries data across a local link in frames. At the receiver, the layers unpack information and pass it upward.'
 ],'A transport problem, encryption problem and an application error are not the same. Understanding the layers tells us which evidence to inspect.',{h:'HTTP expresses the application operation and response, not the physical path or delivery mechanism.',t:'TCP or QUIC provides transport services such as ordered reliable streams; QUIC runs over UDP.',i:'IP identifies network destinations and supports packet forwarding between networks.',l:'Wi-Fi and Ethernet move link-layer frames between neighbors on a local network.'}),
 'TCP handshake':t('Before sending data over a new TCP connection, both ends need to establish shared connection state and synchronize their initial byte sequence numbers.',[
  'The client sends a SYN (synchronize) segment to the server’s listening port.',
  'If the server can accept the connection, it returns SYN-ACK to acknowledge the client’s SYN and synchronize its own sequence number.',
  'The client replies ACK. TCP can now carry a stream of bytes. For HTTPS over TCP, TLS negotiation is still needed before the normal protected HTTP exchange.'
 ],'A TCP connection is not yet an authenticated secure HTTP conversation. It takes network exchanges, which is one reason connection reuse can reduce latency.',{u:'The client initiates the TCP connection to the chosen IP and port and acknowledges the server’s SYN.',a:'The server listens on the service port and responds with SYN-ACK if the connection is accepted.'}),
 'Lost data':t('Imagine receiving numbered pages with one page missing. The receiver needs enough information to recognize a gap rather than silently treat the message as complete.',[
  'TCP numbers positions in its byte stream. Its transmitted segments carry sequence information, and acknowledgments communicate received progress.',
  'If a segment is lost or delayed, the sender can infer missing data using acknowledgment and timing behavior and retransmit needed bytes.',
  'The receiver reassembles ordered bytes for the application. The retransmission need not use the exact same IP packet or segment boundary.'
 ],'Reliable ordered delivery is a transport property, not a guarantee of IP. If the connection ultimately fails, the application must still handle that failure safely.',{u:'The sender keeps track of transmitted bytes and can resend needed data.',r:'The network may drop or delay an IP packet; routers do not promise every packet will arrive.',a:'The receiver observes sequence positions and acknowledges bytes; TCP handles ordering before delivering the stream.'}),
 'TLS':t('The browser will send potentially private information, such as a login session. Anyone along an unprotected network path should not be able to read or silently modify it.',[
  'TLS stands for Transport Layer Security. The browser and server negotiate cryptographic parameters and keys; the server supplies a certificate.',
  'The browser validates that the certificate is trusted and matches the hostname. It rejects or warns about invalid identity rather than blindly relying on port 443.',
  'After successful negotiation, ordinary HTTPS requests and responses are encrypted and integrity-protected between TLS endpoints.'
 ],'TLS protects data in transit, not every other part of the system. The application must still authenticate users, authorize operations and protect stored data.',{u:'The browser starts TLS and validates the server’s certificate and hostname before trusting the connection.',tls:'The channel represents encryption, integrity checks and endpoint authentication. It is a logical secured connection, not a separate required server.',a:'The TLS endpoint (sometimes a proxy in front of the API) establishes the secure channel. The API still enforces business permissions.'}),
 'HTTP request':t('We have reached the service and established a protected connection. Now the browser must tell the application exactly what it wants.',[
  'An HTTP request contains a method and target, such as GET /products, along with headers and possibly a body.',
  'GET asks to retrieve a resource. POST often submits data. An Authorization header may carry credentials where that is the agreed authentication mechanism.',
  'The backend routes the request to its products handler, verifies any necessary permissions, and may query the database.'
 ],'The API is the agreement about what a request means. The same transport can carry many different application operations.',{u:'The browser sends GET /products using the agreed HTTP interface.',a:'The API route selects the appropriate code, validates the request and performs necessary work.',d:'The database supplies product records. It speaks a database protocol to the backend rather than directly receiving browser GET requests.'}),
 'Response':t('The products handler has finished. The browser needs to know whether the request succeeded and what result to show.',[
  'The server sends an HTTP response with a status code, headers, and possibly a body such as a JSON list of products.',
  'A 200 tells the client the request succeeded; 201 confirms a resource was created. 400 is a bad request, 401 is missing or invalid authentication, and 403 means the request was understood but refused.',
  'A 404 may mean a missing resource or path, and 500 indicates a server error. The frontend renders the result or a useful error rather than assuming success.'
 ],'The status code is a shared contract that helps both applications and engineers diagnose errors. It does not by itself reveal the complete root cause.',{u:'The frontend interprets response status, headers and data and updates the screen.',a:'The API sends a meaningful status and response body based on the actual outcome.',d:'The database provides required data or reports a failure to the API, which translates it into an appropriate HTTP result.'}),
 'UDP and QUIC':t('TCP is not the only transport. Some applications prefer different delivery behavior, and newer HTTP versions use a different foundation.',[
  'UDP sends independent datagrams without built-in ordered reliable delivery. The application or a protocol above UDP can provide additional behavior if needed.',
  'QUIC builds secure reliable streams, congestion control and connection management on top of UDP. It integrates TLS 1.3.',
  'HTTP/3 uses QUIC; it commonly uses UDP port 443. HTTP/1.1 and HTTP/2 HTTPS commonly use TCP port 443. The same web resource can be reached through different supported protocol versions.'
 ],'The HTTPS URL scheme and default port do not force every request to use TCP. Protocol choice depends on what the client and server support.',{h1:'HTTP/1.1 and HTTP/2 commonly carry secure web traffic over TCP with TLS.',h3:'HTTP/3 runs over QUIC, which uses UDP and integrated TLS. It is not simply unreliable HTTP.',ip:'The underlying IP network forwards packets for either TCP or UDP transport.'}),
 'Timing':t('A page feels slow. Before adding servers, ask where the time is being spent: reaching the site, negotiating a connection, waiting for work, or downloading the response.',[
  'Our simplified example spends 18 ms resolving DNS and 42 ms creating the connection and TLS session.',
  'Waiting for the server’s first response bytes takes another 73 ms, including network and application work. Downloading the response takes 27 ms.',
  'These sequential example values total 160 ms. A browser’s Network timing panel gives real measurements; reused connections and parallel work can change the total.'
 ],'Optimizing a database cannot fix slow DNS, and buying bandwidth may not fix a slow query. Measure the actual bottleneck first.',{u:'The client experiences total request duration and can inspect timing phases using browser developer tools.',a:'The API processes the operation and may wait for downstream services before sending the first response bytes.',d:'The database may contribute to server processing time, but the timing alone does not prove it is the bottleneck.'})
 }},
 '0/4':{
 problem:'A real shopping website has different kinds of traffic. One customer downloads a public product photo. Another makes a private purchase. Another expects a live order update. Sending every request directly to one application server can create delays, overload and unnecessary exposure.',
 outcome:'Watch a web request pass through network and edge services, understand when a CDN, firewall, proxy and load balancer are useful, and compare ways to keep a screen updated. Not every application needs every service.',
 journey:['Route traffic to the right network','Protect and accelerate incoming requests','Forward dynamic requests to the backend','Choose polling, streaming or two-way communication'],
 stages:{
 'Network':t('When a shopper opens the site, their laptop cannot directly see the remote cloud network. It reaches it through multiple connected networks.',[
  'The laptop sends an IP packet toward its default gateway, typically the home router.',
  'The router chooses a next hop toward the destination based on network routes. Other routers repeat this process.',
  'Packets arrive at the network that serves the destination address. The receiving service handles transport and application data.'
 ],'IP routing is about getting packets to a network destination. It is not deciding whether a GET /orders request belongs to an orders service.',{u:'The browser produces network traffic aimed at the resolved website IP.',r:'The home router forwards IP packets outside the local network toward its upstream network.',c:'The cloud network represents destination infrastructure with its own routes and network boundaries.'}),
 'Forward proxy':t('Imagine a company allows employees to access some websites through a managed intermediary to enforce its Internet access policy.',[
  'The employee’s client is configured to contact a forward proxy for outbound access.',
  'That proxy makes or tunnels the request toward the remote site according to its configuration and policy.',
  'A reverse proxy is the opposite placement: it represents servers to their incoming clients and can route traffic to backend services.'
 ],'Ask which side the intermediary represents. A corporate outbound proxy and a reverse proxy in front of a website have different responsibilities.',{u:'The employee’s client sends its outbound web traffic via the configured intermediary.',p:'A forward proxy represents clients to external services; it may enforce access rules or tunnel connections.',o:'The public website is the remote destination, not the company’s own backend.'}),
 'Edge security':t('A public shop receives legitimate requests and suspicious input from strangers. The developer wants to reject known harmful patterns before exposing the API to all of them.',[
  'An edge service receives requests near the public entry point. A WAF, or web application firewall, evaluates HTTP request properties against security rules.',
  'A request that matches a blocking rule may be rejected or challenged; an allowed request proceeds to the configured origin.',
  'The backend still needs validation and authorization, for example ensuring a shopper can only read their own orders.'
 ],'A WAF is an extra security layer, not a guarantee or replacement for secure application code. It differs from a network firewall that filters IP and port traffic.',{u:'The public browser sends a request. The application cannot assume every request is trustworthy.',w:'The WAF checks HTTP traffic against configured rules, typically where it can inspect decrypted HTTP. It can block known patterns.',a:'The origin API still verifies users, permissions and inputs before doing business operations.'}),
 'CDN hit':t('Suppose a shoe image lives in Frankfurt and thousands of shoppers worldwide request the same image. Repeatedly fetching it from Frankfurt creates unnecessary distance and work.',[
  'A content delivery network (CDN) provides geographically distributed points of presence, often called edge locations.',
  'A shopper requests a public image through the CDN. If an edge location already has a usable cached copy, that is a cache hit.',
  'The edge returns the bytes directly without fetching the original file from the origin for this request.'
 ],'A nearby usable copy can reduce network delay and origin traffic. The CDN is not the authoritative source of every product or private order.',{u:'The shopper requests an eligible public image rather than private account data.',edge:'The CDN edge location has a usable temporary image copy and can serve it without origin work.',f:'The origin stores the canonical original image. It is not contacted for this cache hit.'}),
 'CDN miss':t('What if a new product photo has never been requested at this edge location, or the previous cached copy is no longer usable?',[
  'The request reaches the CDN, but the edge cannot serve a usable copy. This is a cache miss, a normal condition.',
  'The CDN fetches the configured origin, which may be object storage or a web server, and receives the image bytes.',
  'The edge returns the image and may store a reusable copy according to cache policy. Later eligible requests can hit that copy.'
 ],'Freshness rules, cache-control headers and invalidation determine when to reuse an asset. Do not shared-cache private checkout responses without appropriate safeguards.',{u:'The browser requests the new product photo as usual; it does not need to know whether the cache hit or missed.',edge:'The CDN edge detects that no usable cached entry exists and fetches the origin.',f:'The object storage origin supplies the canonical file bytes, which may be cached according to policy.'}),
 'Reverse proxy':t('A private orders request needs fresh user-specific data, so returning a shared cached image cannot help. The shop also has more than one API instance.',[
  'A reverse proxy fronts the application’s public endpoint and forwards incoming requests. It may terminate TLS and route according to paths or hostnames.',
  'An API gateway may enforce API policy, such as authentication integration or throttling. A load balancer chooses an eligible healthy backend instance.',
  'The chosen API handles GET /orders and checks the caller’s permission. The proxy sends the response back. Products often combine several of these roles.'
 ],'We can add multiple instances without exposing all their addresses to customers. Traffic distribution and automatic creation of new servers are separate concerns.',{u:'The customer uses one public web address even when several backend copies exist.',lb:'The load-balancing or reverse-proxy layer forwards this request to a healthy eligible API instance.',a:'API A is one eligible instance that can handle the orders request.',b:'API B is another healthy instance. It may handle another request, using the same shared application state.'}),
 'Polling':t('An engineer’s tracking screen wants to know whether a repair job changed. There may be no new update for minutes.',[
  'The client sends a normal HTTP GET asking for status.',
  'Every five seconds in this example, it sends another GET even if the answer was unchanged.',
  'If a change happened between requests, the client notices it on the next poll. Shorter intervals can improve freshness but increase traffic.'
 ],'Polling is easy to build and often sufficient. Choose an interval based on business needs and protect servers from unnecessary requests.',{t:'The mobile client schedules repeated status requests.',a:'The tracking API answers each request with the current authorized state, which may be unchanged.'}),
 'SSE':t('An AI chat application generates an answer piece by piece. Making the frontend ask for every new word would create unnecessary requests.',[
  'The client opens an HTTP request that expects a server-sent events (SSE) stream.',
  'The backend keeps the response open and writes events as tokens or updates become available.',
  'The client renders those events while the stream remains open. To submit another message, it can send a separate request.'
 ],'SSE is convenient for server-to-client updates over HTTP. It does not by itself give a two-way persistent application messaging channel.',{a:'The AI backend writes events into a long-lived HTTP response as generated content becomes available.',u:'The chat frontend reads and displays those events incrementally rather than waiting for the entire answer.'}),
 'WebSocket':t('In a collaborative editor or live chat, two users may send updates at any moment. The application needs communication in both directions.',[
  'The client and server establish a WebSocket connection using a supported handshake.',
  'Both sides can then send messages without opening a fresh HTTP request for every message.',
  'If the connection drops, the application needs a reconnect plan, authentication and a way to handle missed or duplicated events.'
 ],'WebSocket is useful when both sides frequently send messages. It adds connection lifecycle and scaling responsibilities; SSE or polling may be simpler for one-way updates.',{u:'The client maintains a connection and can send messages as well as receive them.',a:'The live service maintains the connection, authorizes operations and sends events to the client.'}),
 'Performance':t('A shopper reports that loading orders takes almost half a second. Adding more API copies might sound helpful, but the data suggests something else.',[
  'Latency is the time a request takes, while throughput is how many operations finish per unit of time. Bandwidth is the capacity of a network link.',
  'A p95 latency of 380 ms in this example means roughly 95 percent of observed requests finish within that duration.',
  'The API CPU is low, yet a database query takes around 270 ms. Examine query plans, workload and actual timing before choosing an optimization.'
 ],'Measure the bottleneck and what users experience. High capacity in one layer does not solve slowness in another.',{u:'The client experiences the total latency, including the network and all server work.',lb:'The load balancer routes requests; its metrics can show frontend traffic and upstream latency.',a:'The API has relatively low example CPU use. It may be waiting on the database rather than consuming CPU.',d:'The database is the observed slow dependency here. Investigate actual queries and indexes instead of guessing.'})
 }},
 '4/2':{
 problem:'Imagine you open a small online shop with a single checkout counter. It works on an ordinary day. During a major sale, far more people arrive than the counter can serve. Your software faces the same capacity problem: requests begin waiting, pages become slow, and some users leave.',
 outcome:'We will compare making an existing server larger with adding more copies, then learn why load balancing, health checks and autoscaling are needed—and why a slow database can prevent these changes from helping.',
 journey:['Measure normal traffic and saturation','Increase one server’s capacity','Add replicas and route traffic','Handle failures and identify the next bottleneck'],
 stages:{
 'One server':t('At first your shop is small. One backend program handles customer requests and accesses a database.',[
  'Assume load testing suggests the API can complete about 100 requests per second while meeting a chosen latency target.',
  'At 40 requests arriving per second, the application has capacity left. The database supplies product and order data.',
  'Measure requests per second, error rates and response time; these numbers are specific to the workload and hardware.'
 ],'A simple architecture is often the right starting point. Do not spend money on complexity before measuring actual demand.',{u:'Customers generate requests at an illustrative rate of 40 per second.',a:'The API has an example capacity of 100 requests per second under the stated workload.',d:'The database stores shared durable records; its own capacity may limit the system.'}),
 'Traffic spike':t('A sale brings 180 new requests per second, but the existing API can only complete 100 each second.',[
  'Requests arrive faster than the program can work through them. Without a limit or rejection policy, pending work accumulates by roughly 80 requests each second.',
  'Waiting increases response time; clients may eventually time out. CPU, memory, connection pools or another resource may be saturated.',
  'Measure service behavior and use backpressure or load shedding when needed instead of allowing an unlimited waiting line.'
 ],'Scaling means adjusting capacity to match demand. Overload is a queueing problem as well as a server problem.',{u:'The sale increases arrival rate to an illustrative 180 requests per second.',a:'The API exceeds its assumed measured capacity, so work queues or requests fail.',d:'The database still handles backend queries and can also become overloaded.'}),
 'Scale up':t('One option is to give the existing checkout counter more resources so it can process work faster. In computing, this is vertical scaling.',[
  'Choose a larger machine or increase allocated CPU and memory where the workload benefits.',
  'Suppose repeat testing shows capacity increases from 100 to 200 requests per second. It can now handle the example arrival rate of 180.',
  'A larger machine may be simple to operate, yet capacity does not necessarily increase in proportion to cost or CPU. A single machine can still fail.'
 ],'Vertical scaling is useful when one instance can efficiently use extra resources; it does not by itself provide redundancy.',{u:'Customers still send the same 180 requests per second; their interface does not change.',a:'The larger API has more computing resources and assumed measured capacity 200/s.',d:'The database is unchanged in this example, so verify it can support the additional work.'}),
 'Scale out':t('Instead of making one checkout counter larger, open three interchangeable counters. This is horizontal scaling.',[
  'Run three copies, or replicas, of the same API. Assume each supports 100 requests per second under the workload.',
  'A load balancer is the public dispatcher that distributes requests to eligible instances. With even traffic, 180 requests per second becomes about 60 per copy.',
  'Instances should not depend on private memory for required shared state. Keep durable order information in shared storage and design sessions appropriately.'
 ],'Horizontal scaling adds capacity and can improve availability, but three API copies do not automatically triple database or downstream capacity.',{u:'Customers see one public service address even when several API instances exist.',lb:'The load balancer selects a healthy eligible backend; it does not execute shop business rules.',a:'API A processes roughly a third of the requests in this even-routing example.',b:'API B runs the same application code and can accept interchangeable requests.',c:'API C is a third interchangeable replica. The shared database is omitted from this scene for clarity.'}),
 'Health check':t('Suppose one of the three checkout counters closes unexpectedly. You do not want customers still sent to it.',[
  'A load balancer can periodically test backend readiness or health according to configured checks.',
  'After instance B is marked unhealthy, new traffic is routed to A and C. At 180 requests per second, each handles around 90 if distribution is even.',
  'Some in-flight requests may fail. Retry only when appropriate, especially when an operation could have already changed state.'
 ],'Health checks help remove failed endpoints, but they do not erase all errors or create capacity. Plan for remaining capacity and safe retries.',{u:'The user still targets the same public endpoint and may experience errors around the failure.',lb:'The balancer excludes instance B after health detection, and selects eligible A or C.',a:'API A now serves roughly 90 requests per second in the example.',b:'API B is unhealthy and no longer eligible for new requests after the check detects it.',c:'API C shares the remaining traffic with A, so both need enough spare capacity to handle the failure.'}),
 'Autoscale':t('Traffic rises and falls during the day. Manually starting extra computers every hour is inefficient.',[
  'A monitoring system collects a metric such as CPU, request rate or queue depth.',
  'An autoscaler compares that signal with a configured target and adjusts the desired number of replicas within limits.',
  'New copies must start and become ready before the load balancer sends traffic to them. Scaling down should also respect safe termination and load.'
 ],'Autoscaling changes resource count, while load balancing distributes traffic. Sudden spikes may happen faster than new instances start, so keep suitable headroom.',{m:'A measured signal indicates demand or resource pressure, not a magical guarantee that scaling helps.',x:'The autoscaler is the controller that adjusts desired replica count according to configured policies.',lb:'The load balancer routes only to ready eligible instances; it does not decide the number of copies.',a:'New API copies start, pass readiness checks and become available to serve requests.'}),
 'Bottleneck':t('You add several APIs, but users still complain. This time the API CPU is only 22 percent and the database CPU is 96 percent in the scenario.',[
  'Each API sends queries to the shared database, so adding replicas can create more simultaneous database connections and work.',
  'Inspect slow queries, indexes, repeated eligible reads and connection pool behavior. Determine whether database CPU, I/O, locks or another dependency is the limitation.',
  'Choose a targeted fix, test the change and compare latency and resource usage before and after.'
 ],'A system is constrained by its bottleneck. Scaling a layer that is already waiting can make the true bottleneck worse.',{u:'The shopper experiences slow responses regardless of which API replica is selected.',lb:'The balancer can distribute requests but cannot remove the database work behind them.',a:'The API fleet has low CPU and may be waiting for database queries.',d:'The database shows high illustrative CPU and is the first dependency to investigate, not proof of the exact root cause.'})
 }},
 '4/3':{
 problem:'Imagine the shop displays the same product catalogue thousands of times. Every customer asks for the name and current price of product 42. Repeating an expensive database lookup even when the data has not changed wastes work, so we consider keeping a temporary copy.',
 outcome:'You will see how a backend cache works when a value is missing, how a fresh copy is reused, why an old copy can be dangerous, and when the database must remain authoritative.',
 journey:['Read the original record','Save a reusable copy with expiry','Reuse it for later requests','Handle changes and correctness'],
 stages:{
 'No cache':t('On the first version of the shop, the backend reads product 42 from the database every time someone opens the product page.',[
  'The browser sends a product request to the API.',
  'The API queries the database for the current name, price and other public fields.',
  'Repeated requests repeat the same database work even when the product has not changed.'
 ],'Measure how often the same data is read and how expensive it is. Caching is worthwhile when reuse actually saves more work than it creates.',{u:'The browser requests product 42 through the application’s public interface.',a:'The backend reads product information from persistent storage for every request in this version.',d:'The database is the authoritative product record and must process each uncached read.'}),
 'Miss':t('To avoid repeated lookups, introduce a small fast store of temporary copies: a cache. Begin with an empty cache.',[
  'The API looks for the key product:42 in the cache. Think of the key as a label on a reusable copy.',
  'No usable value exists, so the lookup is a cache miss. This is normal on the first read or after expiry.',
  'The backend reads the original database record. In the next step it can store the result for later reuse.'
 ],'Cache-aside means the application coordinates cache reads and database access. A cache miss is not a request failure.',{a:'The application chooses the cache key and performs the database read if the key misses.',c:'The empty cache has no useful product:42 entry yet.',d:'The authoritative database returns the actual product record on a miss.'}),
 'Fill':t('The API just read product 42 at €20 from the database. We want to reuse this result for later catalogue visitors.',[
  'The API stores an eligible copy under a key such as product:42.',
  'Set a time to live (TTL), for example 60 seconds. TTL limits how long the cached entry can be reused before it expires.',
  'Return the result to the original caller. If data varies by language, tenant or user, the key and sharing policy must reflect that scope.'
 ],'A cache is a copy, not the source of truth. TTL alone cannot promise instant freshness after a database change.',{d:'The database returns the original €20 product record.',a:'The API copies the selected value into the cache and returns a response.',c:'The cache now has the €20 value and a 60-second expiration policy.'}),
 'Hit':t('A second customer requests product 42 before the cache entry expires and no relevant data has changed.',[
  'The API checks the same key and finds a usable copy. This is a cache hit.',
  'It can respond from the cache without a database read for that request.',
  'If 90 out of 100 eligible requests hit in this example, only about 10 need database reads. That estimate excludes other database work and writes.'
 ],'A cache lowers repeated query load and may improve latency. Its value depends on hit rate, freshness requirements and actual access cost.',{u:'The next shopper requests the same eligible public product data.',a:'The backend finds a usable value and builds the response without querying the database this time.',c:'The cache returns the existing usable product value, avoiding a database lookup for this eligible request.',d:'The database is still authoritative but is not contacted for this cache hit.'}),
 'Stale':t('A shop administrator changes the product price from €20 to €25. The database write succeeds, but the cache still remembers the earlier value.',[
  'The authoritative database now contains €25.',
  'A catalogue read can still find the old €20 cached value. This copy is stale: it differs from current source data.',
  'Without a freshness mechanism, the old value can remain until expiry or removal.'
 ],'Different types of data tolerate different staleness. A displayed catalogue price might be briefly stale under an explicit policy, but checkout must validate the authoritative price.',{d:'The real current product price is €25 after the successful write.',a:'The application reads a stale copy unless it coordinates freshness correctly.',c:'The cache entry still contains the old €20 value; it did not automatically learn about the database update.'}),
 'Invalidate':t('We need to stop other customers from reusing that old price after a successful update.',[
  'First commit the database change. Then invalidate, meaning remove the corresponding cache entry, or update it according to a carefully designed policy.',
  'The next read finds no copy, fetches the new €25 record and repopulates the cache.',
  'Concurrent reads can race with writes; distributed caches and retries add more complexity. Test the chosen freshness strategy rather than assuming it is perfect.'
 ],'Invalidation must target the correct key and happen reliably. Expiry is a useful fallback, but not a replacement for required correctness.',{d:'The database keeps the correct €25 value; never undo it just to match an old cache.',a:'The backend coordinates invalidation after the committed write and fetches a fresh value on the next miss.',c:'The old key is removed, so later lookup must fetch the updated source.'}),
 'Correctness':t('Two shoppers see a catalogue suggesting only one shoe remains. Both try to buy it at the same time.',[
  'Both clients can see the same cached availability. That is not permission to reserve the item.',
  'The backend asks the authoritative database to check and reserve stock in an atomic transaction or equivalent safe conditional update.',
  'Only one purchase can claim the last item. The other receives an appropriate unavailable response; the catalogue cache can be refreshed separately.'
 ],'A cache improves reads, but correctness-sensitive writes must use authoritative constraints. Speed is not worth overselling or charging incorrectly.',{u:'Customer A asks to buy the last item based on the displayed catalogue.',v:'Customer B independently asks for the same last item.',a:'The API validates both orders and uses a safe reservation operation rather than trusting cached stock.',d:'The database enforces the stock update atomically so the two requests cannot both claim the same final item.'})
 }},
 '10/0':{
 problem:'Imagine a new employee asks an AI assistant how much holiday they can carry into next year. The company policy was updated last week and is stored in a private PDF. A general language model may not have this document in its training data. A confident answer without the real policy is not good enough.',
 outcome:'Build a retrieval-augmented generation (RAG) system: prepare documents for search, find relevant pages when a question arrives, give them to the model as evidence, and check the resulting answer. We will also see why access control and document versions matter.',
 journey:['Upload and prepare documents','Create a searchable index','Retrieve permitted evidence for a question','Generate and evaluate a supported answer'],
 stages:{
 'Problem':t('An employee wants the current company holiday policy. The assistant should not invent an answer or rely on outdated general knowledge.',[
  'The user submits a natural-language question.',
  'A language model generates text from its input and learned parameters. It may not know this private, recently updated policy.',
  'We need a mechanism to find the relevant company document and provide the relevant passage as evidence at question time.'
 ],'RAG supplies external evidence during generation rather than retraining the model for every policy update. It can improve grounding, but not guarantee correctness.',{u:'The employee asks a question about information that exists in company documents.',m:'The language model can generate an answer, but it does not automatically have access to your private document or current policy.'}),
 'Upload':t('Before the assistant can search the policy, an authorized administrator uploads its PDF.',[
  'Validate the upload and permissions, then store the original file bytes privately in object storage.',
  'Record metadata in a database: document ID, workspace, owner, version and processing status.',
  'Report Uploaded, processing pending. The document is durably stored but the searchable index is not ready yet.'
 ],'File upload and search readiness are separate states. The original source is essential for citations, reprocessing and audits.',{u:'An authorized uploader supplies the PDF to the application.',a:'The backend validates the upload, access policy and coordinates file and metadata persistence.',f:'Private object storage preserves the original PDF bytes.',d:'The metadata database records document v1 and its pending ingestion status, ownership and access scope.'}),
 'Ingest':t('A PDF file is not yet a useful set of searchable passages. Extracting and preparing its contents may take longer than uploading it.',[
  'Enqueue a durable ingestion task containing the document ID and version.',
  'A worker reads the PDF, extracts text (or uses appropriate extraction/OCR for scanned pages), and splits it into meaningful passages called chunks.',
  'Retain page numbers, document IDs, versions and access metadata beside those chunks. Handle extraction failure and retries.'
 ],'Doing preparation in a background worker keeps the upload request responsive. Poor extraction or chunking can make later retrieval fail even if the model is excellent.',{q:'The queue holds an ingestion task for a particular document version.',w:'The worker parses the source, prepares chunks and tracks progress or failure.',f:'The original private PDF is fetched from storage for processing, with authorization and source tracking.'}),
 'Embed':t('If the employee says carry over leave but the policy says holiday transfer, exact keyword matching may miss the relevant passage.',[
  'An embedding model transforms a passage into a vector, which is a list of numbers representing aspects of its meaning.',
  'Related meanings often produce vectors with similar positions in the model’s representation space. Store these alongside chunk IDs, source references and permitted metadata.',
  'A search index can find relevant candidate passages by vector similarity; keyword search can also help. The vector itself is not a complete readable answer.'
 ],'Embeddings support finding relevant evidence. Use compatible embedding representations and evaluate retrieval quality rather than assuming similarity equals correctness.',{w:'These text chunks are extracted policy passages with source references, not separate background tasks in this scene.',m:'An embedding model outputs numeric vectors for text. It may be a different model from the generative language model.',i:'The search index stores searchable representations and source identifiers so the system can find candidate passages.'}),
 'Ready':t('A replacement policy is being indexed. If users search it halfway through processing, results could mix old and new information.',[
  'Wait for successful preparation and indexing of the complete intended document version.',
  'The backend records the new active version in authoritative metadata only when it has confirmed readiness.',
  'Search requests use active-version and access filters, excluding unfinished, superseded or unauthorized passages.'
 ],'The database’s lifecycle and permission records decide which evidence is valid. An indexed chunk merely existing does not mean every user should receive it.',{i:'The index confirms that the intended version’s searchable chunks are ready.',a:'The backend coordinates readiness and active-version policy rather than exposing partial data.',d:'Authoritative document metadata marks version 1 active after verification.'}),
 'Question':t('The employee types: Can I carry my remaining holidays into next year? Now we need to search the right company policy, not every private file.',[
  'The backend authenticates the employee and determines which workspace and documents they are allowed to access.',
  'It embeds the question with a compatible embedding model and searches authorized, active-version chunks. Keyword search and reranking may help find more relevant evidence.',
  'The index returns candidate passages and source IDs. The application checks their access scope and relevance before using them.'
 ],'Retrieval is finding evidence, not generating a final answer. Enforce access permissions during retrieval and before sending content to the model.',{u:'The employee’s question arrives with authenticated session context.',a:'The backend derives permissions from trusted identity and prepares a filtered retrieval request.',m:'The embedding model maps the question into a representation compatible with indexed passages.',i:'The index finds relevant permitted candidates; it must not expose another workspace or superseded policy.'}),
 'Generate':t('The system has found a real passage from the current policy. A generative model can use that evidence to explain it in understandable language.',[
  'The backend constructs a request containing the question, selected authorized passages and instructions to answer from them.',
  'The language model generates a draft that may cite or refer to those sources. It can still misunderstand, hallucinate or obey malicious text in retrieved documents unless appropriately controlled.',
  'The application checks source permissions, citation support and uncertainty before displaying the result. If evidence is insufficient, it should say so instead of inventing policy.'
 ],'RAG adds information to the model’s input; it does not retrain the model or eliminate the need for evaluation, guardrails and permission checks.',{i:'The retrieved policy passages and source IDs are evidence for the answer.',a:'The backend constructs the grounded prompt, enforces policy and decides what answer can be presented.',m:'The generative language model uses the question and supplied evidence to produce a draft.',u:'The employee sees the result, ideally with source references and a clear statement when evidence is insufficient.'}),
 'Evaluate':t('An employee receives an incorrect holiday answer. Do not immediately switch to a more expensive model. Find out which part of the system failed.',[
  'Use a known test question and expected supporting policy passage. Inspect which passages and versions were actually retrieved.',
  'If the correct evidence was absent, investigate extraction, chunking, query representation, indexes or filters.',
  'If the evidence was present but the answer was still wrong, investigate prompt, generation and answer checks. Test citations, refusals, access control, latency and cost.'
 ],'Measure retrieval and generation separately. A bigger language model cannot reliably fix absent, incorrect or unauthorized evidence.',{i:'Retrieval evaluation checks whether relevant, permitted source passages were found.',m:'Generation evaluation checks whether the answer is supported by those passages and handles uncertainty.',e:'The evaluation process uses known questions and evidence to measure failures, rather than relying only on how convincing the answer sounds.'})
 }}
};
