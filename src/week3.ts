import type {Lesson,QuizQuestion,PracticalStep} from './content';
import {getStudyResources,syllabus} from './syllabus';
const section=(title:string,body:string,points:string[],flow:string[]=[],code?:string)=>({title,body,points,flow,code});
const quiz=(q:string,options:string[],correct:number,why:string):QuizQuestion=>({q,options,correct,why});
const step=(title:string,expected:string,code?:string):PracticalStep=>({title,expected,code});
const lesson=(day:number,intro:string,sections:Lesson['sections'],practice:Lesson['practice'],lab:Lesson['lab'],checks:QuizQuestion[]):Lesson=>({title:syllabus[2][day].title,intro,sections,practice,lab,quiz:checks[0],checks:checks.slice(1),resources:getStudyResources(2,day)});
export const week3Lessons:Lesson[]=[
lesson(0,'Your field-service API works on your laptop. On another developer’s computer it crashes because the Python version differs. How do you ship the same running environment reliably — and keep the customer records when you replace the API?',[
section('From source code to a running container','A container packages an application process and its dependencies in an isolated environment. An image is the packaged template; a container is an instance of that image.',[
'The Dockerfile is a recipe. A base image supplies an initial filesystem; build instructions create reusable image layers. The build context is the set of files available to the build. Use .dockerignore to exclude secrets and unnecessary files.',
'Docker Engine builds and manages images and containers using a container runtime. One image can start many independent containers. Stopping a container stops its process; starting it again is different from creating a new container.',
'An image is not a virtual machine. A VM boots a guest OS on virtual hardware; Linux containers on the same host share its kernel. Docker Desktop may use a Linux VM underneath. Isolation is not a substitute for authorization or a security boundary equivalent to every VM.'
],['Source + Dockerfile','Build image','Run container','Process listens']),
section('Make builds repeatable','A deployment should identify the exact artifact that was tested, not reinstall dependencies differently on each server.',[
'Pin dependency versions and use a known base image. A tag is a movable name; an image digest identifies image content. Pinning a digest gives a stronger identity, but you still need updates and security review.',
'Build layers can be reused when earlier inputs are unchanged. Copy dependency definitions before frequently changing source to improve caching.',
'A multi-stage build uses a builder stage for compiling or installing dependencies and a smaller runtime stage to run the result. It can reduce attack surface without guaranteeing security.',
'Advanced: namespaces isolate views of resources such as process IDs and networking; cgroups account for and limit resource usage. Image signing verifies provenance under a trusted key/policy, not that code is bug-free.'
],['Builder stage','Copy built artifacts','Runtime image']),
section('Ports and configuration','The API listens on port 8000 inside the container. A browser on your host uses a published host port.',[
'Mapping 127.0.0.1:18080:8000 forwards host port 18080 to container port 8000. EXPOSE documents an intended port; it does not publish it.',
'Inside the container the API binds to 0.0.0.0 so traffic reaching its network interface is accepted. Binding only to localhost inside it will usually prevent other containers reaching it.',
'Environment variables can select runtime settings such as DB_HOST. Never bake real API keys into the image; use runtime secret handling. CPU and memory limits constrain usage but memory exhaustion can terminate a process.'
],['Browser :18080','Published port','Container API :8000']),
section('The database must outlive a replaceable process','A container has a writable layer. Removing that container removes its private writable data; durable business records belong in separate storage.',[
'A named Docker volume is managed independently from the container. Mount it at the database’s actual data directory. With the PostgreSQL 16 image in our lab this is /var/lib/postgresql/data.',
'A bind mount maps a host path into the container; useful for local source editing, but permissions and host paths matter. Named volumes are usually easier for local database data.',
'Persistence is not backup or high availability. A local volume can be lost with its host. Back up, test restoration, and choose storage appropriate to the required failure boundary.'
],['Database process','Mounted volume','New database container uses same volume'])
],{intro:'Use the isolated sample in labs/weeks-3-4. Docker Desktop or Docker Engine with Compose is required; no cloud account. Run from the repository root unless told otherwise.',steps:[
step('Build and start a stateless API','The response contains the application version; the host port is local-only.', 'cd labs/weeks-3-4\ndocker build -t atlas-lab-api:1 .\ndocker run --rm -d --name atlas-week3-api -p 127.0.0.1:18080:8000 atlas-lab-api:1\ncurl http://127.0.0.1:18080/healthz\ndocker stop atlas-week3-api'),
step('Compare image and instance','The image remains after the temporary container stops. Inspect rather than deleting your existing projects.','docker image ls atlas-lab-api\ndocker ps -a --filter name=atlas-week3-api'),
step('Replace a container attached to a demo volume','The second container reads the text written by the first. Only the dedicated volume is used.','docker volume create atlas-week3-demo\ndocker run --rm -v atlas-week3-demo:/data alpine:3.22 sh -c "echo saved > /data/example"\ndocker run --rm -v atlas-week3-demo:/data alpine:3.22 cat /data/example')
]},{question:'Orders disappear after replacing a database container. Investigate.',evidence:'The old container wrote to its private filesystem. The replacement has an empty data directory. No mounted volume is recorded.',hint:'Compare the mounted data directory with the actual database data path. Replacing a running process is not the same as moving durable data.',answer:'Inspect the old container if it still exists (docker inspect and mounts); check the actual data directory and backups before touching it. A container writable layer is not durable across removal. Recover from the surviving old storage or a verified backup where available; do not promise recovery if neither exists. Configure a named volume or managed database, verify its mount path, then create a test record and recreate a disposable container to confirm it persists.',criteria:['writable layer vs external volume','inspect mount and data directory','recover from surviving data or backup','verify replacement with test record']},[
quiz('Which object can start several identical API containers?',['An image','A volume','A host port'],0,'The image is the reusable artifact; each container has its own running process and writable layer.'),
quiz('Why does restarting a new container with the same image not restore previously saved rows?',['Images automatically hold all runtime writes','The original writable layer is separate from the image','Port mappings delete SQL records'],1,'Persist data separately and mount the same storage.'),
quiz('Does EXPOSE 8000 publish port 8000 to your laptop?',['Yes','Only if a database runs','No, use port publishing when required'],2,'EXPOSE is metadata; -p maps host traffic.'),
quiz('What improves artifact identity during release?',['Always use latest','Record the image digest','Store secrets in the image'],1,'A digest identifies the image content; tags can move.')
]),
lesson(1,'Your React frontend calls an API; that API must talk to PostgreSQL. You can run them separately, but you need a predictable network, database storage, configuration and a way to start them together.',[
section('Compose describes a small multi-container system','Docker Compose reads a YAML file declaring services, networks and volumes. A service is a desired container configuration, not necessarily one running container.',[
'Use an API service and a db service. The API can be rebuilt separately; the database volume remains attached to the database service.',
'Compose creates a project-scoped default network when none is specified. Containers on it can reach each other using service names. They need no published host port for that internal traffic.',
'Compose is convenient for local software development and single-host deployments; it is not a multi-node orchestrator by itself.'
],['Browser','API service :8000','Compose DNS: db','PostgreSQL :5432']),
section('Localhost changes meaning','Inside the API container, localhost is its own network namespace, not the database container and not necessarily your physical host.',[
'Use db:5432 from the API on the shared Compose network. From your laptop, a host-published address would be different. The lab deliberately keeps PostgreSQL private.',
'The regular Docker default bridge and a user-defined bridge differ: user-defined networks offer automatic name resolution; Compose uses a project network with service DNS.',
'Host networking shares the host networking namespace on supported configurations; it reduces network isolation and changes port-publishing behavior. It is not the default solution to container DNS problems.',
'Do not rely on fixed container IPs: they may change upon recreation. Separate networks can limit which services communicate.'
],['Resolve db','Connect to db:5432','Authenticate','SQL response']),
section('Startup is not readiness','A process may have started while PostgreSQL is still initializing. The API should handle temporary connection failure.',[
'Compose depends_on with a service_healthy condition can wait for a configured health check at startup. It does not guarantee permanent availability.',
'A health check runs a command; restart policy reacts to the container exit behavior, not every unhealthy state automatically. Application retries should be bounded with backoff.',
'Use docker compose ps and logs to compare states and timestamps. First examine error text: name resolution, refusal and authentication failure require different fixes.'
],['Start database','Health check passes','Start API','API readiness check']),
section('Registries and releases','A registry stores and distributes image artifacts. A repository groups images; tags name versions in the repository.',[
'Docker Hub is one registry; ECR, Azure Container Registry and Artifact Registry are cloud options. Pull downloads an image, push uploads it. Use private repositories and least-privilege access.',
'Build once, test that image, then promote the same digest. Avoid deploying mutable latest tags unintentionally.',
'Advanced: scan dependencies/images, use minimal images, non-root application users and consider rootless Docker (daemon and containers run without root privileges). Scanning cannot find every vulnerability.'
])
],{intro:'Start only the sample Compose project, not the Atlas application or your other databases. Run these commands from labs/weeks-3-4.',steps:[
step('Launch both services','The db health check becomes healthy; the API readiness returns JSON with ready=true.','docker compose -p atlas-weeks34 up -d --build\ndocker compose -p atlas-weeks34 ps\ncurl http://127.0.0.1:18080/readyz'),
step('Inspect name resolution and logs','db resolves inside the API container. Credentials and data stay inside the local lab.','docker compose -p atlas-weeks34 exec api python -c "import socket; print(socket.getaddrinfo(\'db\',5432))"\ndocker compose -p atlas-weeks34 logs --tail=20 api db'),
step('Observe a deliberately wrong host without changing the app','The temporary container attempts its own loopback; a refused or timed-out connection is expected.','docker compose -p atlas-weeks34 run --rm -e DB_HOST=localhost api python -c "import app; print(app.database_ready())"'),
step('Stop and retain data','Containers stop; the named volume is deliberately retained for Week 4.','docker compose -p atlas-weeks34 down')
]},{question:'API container cannot connect to localhost:5432.',evidence:'Compose service db is healthy. API logs show connection refused at localhost:5432. Both services use the project default network.',hint:'Draw two separate loopback interfaces. Which hostname should the API use in the shared network?',answer:'The API is connecting to itself. Use DB_HOST=db and port 5432, verify both services share a network, then resolve db from the API and test its readiness. If DNS succeeds but the connection fails, inspect the DB listener, logs, check and credentials. Do not publish the database on the internet or use host networking merely to hide the original mistake.',criteria:['localhost refers to API container','service name db and internal port 5432','verify network/DNS/readiness','distinguish refusal from authentication']},[
quiz('How should an API on the Compose network address a service called db?',['localhost:5432','db:5432','The user browser IP'],1,'Compose DNS resolves service names on its project network.'),
quiz('What does a health check help you determine?',['Whether the process is usable according to the test','Whether every request will succeed forever','Whether the image is encrypted'],0,'A probe tests a specific condition at a point in time.'),
quiz('Which artifact reference is content-addressed?',['latest tag','Container name','Image digest'],2,'A digest identifies image content.'),
quiz('Should Compose publish PostgreSQL publicly for the API to connect?',['No, internal service networking suffices','Yes, DNS requires public ports','Yes, all containers need a public IP'],0,'Services can communicate internally without publishing database ports.')
]),
lesson(2,'Two API containers on one laptop do not protect you if that laptop fails. Kubernetes manages desired application state across a cluster of machines, while regions and availability zones describe infrastructure failure boundaries.',[
section('The cluster is a control system','A Kubernetes cluster has a control plane that manages desired state and nodes that run workloads.',[
'The API server is the management interface. Controllers compare intended and observed state. The scheduler chooses a node for unscheduled pods based on resources and placement rules. The kubelet on each node works with a container runtime to run pods.',
'A node is a machine (physical or virtual). A pod is the smallest scheduling unit: one or more tightly coupled containers sharing networking and potentially mounted volumes. Containers in one pod share localhost; different pods have separate IPs.',
'A namespace scopes many resource names and helps organize access and quotas. It does not by itself guarantee network isolation.'
],['kubectl submits desired state','API server','Controller creates Pod','Scheduler chooses node','Kubelet starts containers']),
section('Deployment, ReplicaSet and Service','A Deployment declares a desired number of interchangeable replicas and a pod template. It manages ReplicaSets, which keep the requested number of pods running.',[
'If a pod disappears, a controller creates a replacement. Pods have changing IPs, so clients use a stable Service name and address instead.',
'A Service selects matching pods using labels (typically) and routes traffic to eligible endpoints. It is not the business service code. ClusterIP provides an internal endpoint; a LoadBalancer Service may provision an external balancer when supported by the environment.',
'Ingress describes HTTP(S) routing to Services with an installed controller. Gateway API is a newer, more expressive set of routing resources, also requiring implementation support.'
],['Client','Service','Selected ready API Pod']),
section('Configuration and health','An identical image can run in local, staging and production environments with different configuration.',[
'ConfigMap holds non-secret configuration; Secret stores sensitive values. Kubernetes Secret data is typically base64-encoded in API representations, not automatically secure encryption. Restrict access and configure encryption at rest or external secret management.',
'Readiness determines whether a pod is eligible for service traffic; liveness can restart an unhealthy container; startup probes allow initialization before other probes run.',
'Use readiness for the ability to serve. Do not make liveness fail just because a shared database is momentarily unreachable; that can restart every replica.'
],['Container starts','Startup succeeds','Readiness passes','Service can route']),
section('Where failure can happen','A region is a geographical cloud area; an availability zone is a provider-defined isolated infrastructure location within a region. Exact guarantees depend on provider.',[
'Two pods on one node are not node-failure tolerant. Use topology spread or anti-affinity across nodes and zones where supported; ensure remaining capacity and eligible nodes can host replicas.',
'A StatefulSet helps with stable pod identities and storage relationships for stateful workloads; a PersistentVolumeClaim requests storage. Neither turns a standalone database into a replicated database.',
'Cluster autoscaler adjusts node capacity when appropriate; pod scaling changes the number of pods. Neither immediately solves all scheduling failures.'
])
],{intro:'Optional real Kubernetes lab. Install Minikube, kubectl and a supported driver first. A local single-node cluster demonstrates reconciliation, not multi-AZ availability. Use a dedicated profile.',steps:[
step('Create the isolated local cluster and load the Day 1 image','A new local context named atlas-study is created. If your context differs, check kubectl config get-contexts before proceeding.','minikube start -p atlas-study\nminikube -p atlas-study image load atlas-lab-api:1\nkubectl --context atlas-study apply -f k8s.yaml'),
step('Check desired and actual state','Two ready API pods and one ClusterIP service should appear after rollout.','kubectl --context atlas-study -n atlas-lab rollout status deployment/atlas-api\nkubectl --context atlas-study -n atlas-lab get deploy,rs,pods,svc -o wide'),
step('Replace one pod','Copy an actual pod name from the previous command and substitute it below. Watch a new pod appear. Do not delete the deployment.','kubectl --context atlas-study -n atlas-lab delete pod <pod-name>\nkubectl --context atlas-study -n atlas-lab get pods -w')
]},{question:'Two replicas stop serving after one node fails.',evidence:'Before failure both pods were scheduled on node A. Node B was unavailable for this workload due to missing capacity. The Service has no ready endpoints.',hint:'Count replicas and independent failure domains separately.',answer:'The replica count did not guarantee placement diversity. Inspect node health, pod placement, events and readiness. Restore node capacity or schedule replacement pods on healthy nodes. Add topology spread or appropriate anti-affinity rules and enough capacity across failure domains; test node loss while observing Service endpoints. Also evaluate database/storage dependencies.',criteria:['both replicas shared failure boundary','inspect pods/events/endpoints','placement constraints and spare capacity','verify service during node failure']},[
quiz('Which component chooses a node for an unscheduled pod?',['Scheduler','Service','Registry'],0,'The scheduler selects an eligible node; the kubelet runs the pod.'),
quiz('What provides a stable endpoint for changing API pods?',['Image tag','Service','Pod IP hardcoded in frontend'],1,'Services abstract the changing pod endpoints.'),
quiz('A pod exists but should not receive traffic yet. Which probe controls eligibility?',['Liveness','DNS','Readiness'],2,'Readiness changes eligibility for service traffic.'),
quiz('Do two replicas on one node survive every node failure?',['No','Yes','Only if tags differ'],0,'They share the same node failure boundary.')
]),
lesson(3,'A new API version adds a job-assignment filter. How can you release it without sending traffic to containers that have not finished starting? Learn to observe what Kubernetes is actually doing.',[
section('Deployment is declarative, not a series of SSH commands','Change the Deployment template to a new image. A rolling update creates new pods and retires old pods according to update settings and readiness.',[
'maxSurge controls extra pods during rollout; maxUnavailable controls permitted unavailable replicas. A slow or broken readiness probe can stall the rollout.',
'Use versioned image tags or immutable digests; record the previous working revision. kubectl rollout status watches progress; rollback can restore a Deployment revision but does not reverse database schema changes.',
'Service labels must match pod labels. Use EndpointSlices and readiness to verify actual routing.'
],['CI builds/tests image','Registry or local image cache','Deployment template changes','New ready pods','Old pods retire']),
section('Resource requests and limits','A request informs scheduling; a limit constrains runtime resource consumption according to resource type.',[
'CPU is compressible: exceeding a CPU limit commonly causes throttling. Memory overuse may trigger an OOM kill. A memory request is not a cap.',
'Choose values from measured load and headroom. Resource limits do not fix memory leaks. Inspect CPU, memory, latency and error rate together.',
'Advanced: HPA adjusts replica count based on metrics (requires the relevant metrics system). CPU utilization-based HPA uses resource requests. Node scaling is a separate concern.'
]),
section('Observe a broken rollout','Start from status and events, then inspect the affected process. Do not immediately restart everything.',[
'kubectl get shows resource state; describe includes events, probes and scheduling explanations; logs shows application output; logs --previous can inspect the last terminated container instance.',
'ImagePullBackOff suggests image fetch is failing; Pending may indicate scheduling constraints; Running does not mean Ready.',
'Probe failures can be caused by an incorrect path, port, timeout or actual dependency issue. Compare application logs to the configured probe; test the target from an appropriate network.'
],['Observe rollout','Inspect events','Check previous logs','Fix smallest cause','Verify ready endpoints']),
section('Release controls','A CI pipeline should install pinned dependencies, run tests, build an image, scan it and publish a traceable version.',[
'Inject configuration at runtime using ConfigMaps and secrets, not image build arguments for sensitive values. Use restricted service accounts and image policies.',
'Advanced: a service mesh can add service-to-service traffic controls, identity and telemetry; admission policy can reject disallowed resource configurations. Both add complexity. Use them only when requirements justify them.'
])
],{intro:'Continue Day 3 from labs/weeks-3-4. Keep commands scoped to atlas-study and atlas-lab. If no cluster is available, read the manifest and reason through each expected outcome.',steps:[
step('Build and load a second image; update the API deployment','Rollout completes after new ready pods replace old ones.','docker build --build-arg APP_VERSION=v2 -t atlas-lab-api:2 .\nminikube -p atlas-study image load atlas-lab-api:2\nkubectl --context atlas-study -n atlas-lab set image deployment/atlas-api api=atlas-lab-api:2\nkubectl --context atlas-study -n atlas-lab rollout status deployment/atlas-api'),
step('Inspect a bad image version safely in the lab','New pods fail while the rolling-update settings retain available old pods where possible. Exact reason can be ErrImageNeverPull because the manifest uses Never.','kubectl --context atlas-study -n atlas-lab set image deployment/atlas-api api=atlas-lab-api:missing\nkubectl --context atlas-study -n atlas-lab get pods\nkubectl --context atlas-study -n atlas-lab describe deployment atlas-api'),
step('Rollback and verify','The Deployment returns to the preceding working revision. Check ready pods and Service endpoints.','kubectl --context atlas-study -n atlas-lab rollout undo deployment/atlas-api\nkubectl --context atlas-study -n atlas-lab rollout status deployment/atlas-api\nkubectl --context atlas-study -n atlas-lab get endpointslices')
]},{question:'The release stalls even though the new API container is Running. Why?',evidence:'Old replicas are ready. New pods are Running 0/1 Ready. Event: readiness probe failed HTTP 404. Deployment config probes /health; application exposes /readyz.',hint:'A process being alive and being eligible for traffic are separate tests.',answer:'The new probe targets a nonexistent endpoint. Compare the pod template and application routes, correct the readiness path to /readyz (after confirming its semantics), observe rollout status and eligible endpoints, then test requests through the Service. If the change cannot be fixed promptly, roll back to the known good revision and confirm capacity. Do not remove readiness checks to force traffic.',criteria:['Running vs Ready','readiness probe URL mismatch','correct config or rollback','verify rollout and endpoints']},[
quiz('What does a memory limit help constrain?',['Maximum container memory before enforcement','Number of database rows','Minimum node count'],0,'Memory enforcement can lead to process termination; it is not reservation.'),
quiz('New pod is Running but readiness is failing. Should it receive normal Service traffic?',['Yes','Normally no','Only if the image is new'],1,'A non-ready endpoint is normally not eligible for regular Service traffic.'),
quiz('Which command inspects a previous terminated container log?',['kubectl get namespaces','docker push','kubectl logs --previous'],2,'Previous logs can reveal why a container restarted.'),
quiz('Does rolling back the image automatically reverse an incompatible database migration?',['No','Always','Only with HPA'],0,'The data/schema lifecycle is independent; plan compatibility and recovery.')
]),
lesson(4,'For a small portfolio AI application, managed containers may be much easier than operating Kubernetes. System design includes deciding what not to build. Today you compare platform choices and diagnose common failures.',[
section('Select the smallest viable hosting model','Start with traffic, latency, team skills, deployment frequency, availability target, data sensitivity and cost ceiling. Then choose a platform.',[
'VM: control over OS and processes; you own patching, monitoring and service management. Compose can simplify a small single-host stack but cannot remove the single-host failure boundary.',
'Managed container services (AWS ECS/Fargate, Azure Container Apps, Google Cloud Run) can reduce infrastructure operations for suitable workloads; execution, networking, billing and scaling models differ. Do not assume identical features or free usage.',
'Managed Kubernetes (EKS, AKS, GKE) reduces control-plane operations but leaves substantial workload, networking, policy and cost decisions. Use it when orchestration needs and team capacity justify it.',
'Dev uses isolated test data; staging resembles production enough to validate changes; prod uses secured configuration, monitoring and backups. Never share real production secrets with local labs.'
]),
section('Recognize failures by evidence','A restart is a symptom, not a root cause. Diagnose which boundary failed.',[
'CrashLoopBackOff: repeated container exits with increasing restart delay. Read previous logs and termination reason. A missing required config, invalid command or app crash may cause it.',
'OOMKilled: process/container was killed due to memory pressure or limit enforcement. Inspect usage, allocation and limits before increasing memory. CPU throttling often produces slow requests rather than OOM.',
'Image pull errors: inspect tag, registry access, network and credentials. If service returns 503, inspect endpoints and readiness, then upstream logs.',
'Pod/host replacement requires durable data elsewhere; check volume claims, mounts, access and recovery. Horizontal replicas help only if shared dependencies and capacity can handle added load.'
],['Symptom','Observe status/events','Identify failing boundary','Targeted fix','Verify']),
section('Design for a failure boundary','Match recovery design to the requirement. A single-zone service may be acceptable for learning; production may need independent failure domains.',[
'Spread replicas across zones and ensure the data layer has the required availability strategy. A PodDisruptionBudget limits eligible voluntary disruptions, not arbitrary hardware failures.',
'Rollback releases with compatible data changes. Secure the supply chain with trusted base images, locked dependencies, scans, signed artifacts and restricted deployment permissions; no one tool guarantees integrity.',
'Cost includes idle compute, storage, network transfer, managed services and people operating the stack. Compare real usage and provider pricing before committing.'
])
],{intro:'Design exercise and local diagnosis. No new cloud resources needed. Use the same sample from previous days.',steps:[
step('Review a real local status','Record the current API replicas, images and readiness. Choose one potential failure and predict which observation changes.','kubectl --context atlas-study -n atlas-lab get pods -o wide\nkubectl --context atlas-study -n atlas-lab get events --sort-by=.metadata.creationTimestamp'),
step('Compare three hosting choices','In your notebook, draw a small personal AI API on a VM, managed containers and Kubernetes. Include database, secrets, monitoring, recovery, cost drivers and independent failure domains.'),
step('Stop lab infrastructure when done','Stops only the dedicated local profile. Keep the Compose database volume for the next week. No cloud account is created.','minikube stop -p atlas-study')
]},{question:'An AI document API is restarted repeatedly after a release. Pick a fix and a realistic platform.',evidence:'Pod events show OOMKilled. Memory limit is 256 MiB; document parsing peaks at about 420 MiB in a controlled test. Two replicas share a node. Worker retry loops increase load. Expected traffic is low.',hint:'A memory kill and unreliable job retries are different issues; decide if orchestrator complexity is justified.',answer:'Confirm peak memory and termination evidence, bound document size/concurrency, move long parsing to a job worker if needed and make retries bounded/idempotent. Set requests and limits from measurement and validate under load; increase capacity only where justified. For low-volume workloads, compare a managed container/worker plus managed PostgreSQL/storage against Kubernetes and a VM. Plan data persistence, health checks, logs and rollback. Replicas need independent placement if node failure tolerance is required.',criteria:['OOM evidence and controlled memory/concurrency','bounded retry or background work','hosting trade-off based on requirements','persistence and independent failure boundary','test load and rollback']},[
quiz('What is CrashLoopBackOff?',['A database indexing method','A retry/backoff state after repeated container failures','A successful deployment'],1,'Inspect the cause of the exits rather than treating the backoff itself as the cause.'),
quiz('What is the best first platform for every small API?',['Kubernetes','Always a VM','It depends on needs; prefer the smallest viable option'],2,'Choose based on workload, availability, cost and team capacity.'),
quiz('Can a PodDisruptionBudget prevent every hardware failure?',['No','Yes','Only with PostgreSQL'],0,'It constrains selected voluntary disruptions, not all failure causes.'),
quiz('A database pod is recreated. What must be protected separately?',['Its image tag only','Persistent data and tested backups','Its previous IP'],1,'Recreating compute does not guarantee data recovery.')
])
];
