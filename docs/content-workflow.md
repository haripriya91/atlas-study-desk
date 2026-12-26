# Atlas learning content maintenance

The source-mapped course roadmap is in `src/syllabus.ts`, with a human-readable snapshot in `docs/atlas-syllabus.md`. These files list 13 weeks, 65 study sessions and 21 modules (M20 is cross-cutting and appears as seven integrated case studies). Every resource is a public link; no supplied copyrighted PDF or book image belongs in a public repo.

## Publishing a lesson

1. Preserve existing route and completion IDs. Add lesson content in the appropriate data module, keeping the five scheduled day positions.
2. Select the Core learning outcome and a concrete real-world scenario. Define uncommon words the first time they appear. Add sections that explain the problem, component roles, data flow, when the component is optional, trade-offs, and realistic failure modes.
3. Include original, technically accurate diagrams/flows with clear direction and boundaries. A linear flow should not suggest an optional service is always on the request path.
4. Use book references that match the actual edition and chapter. Supplement current product behavior, commands, limitations and provider names with relevant official docs. Keep source IDs and resource titles up to date; verify URL destinations and video listing availability. Do not copy protected book text or illustrations.
5. Provide an actionable lab scenario and answer rationale, including evidence, what to inspect, a fix and how to verify it. Use a short quiz and weekly mock interview rubric. Preserve existing question IDs or migrate stored answers deliberately if the question changes.
6. Mark a lesson `ready` only when teaching text, resources, practice and quiz are present and checked. Preserve `starter` for pre-existing partial content, and `planned` for syllabus/reference-only days. Do not prevent learners from accessing planned reference material.
7. Test the production build, all affected routes, existing saved progress and module notebooks; visually check desktop/mobile and results of any AI evaluation using local environment configuration. Never include API keys in the patch.

## Source and validation status for release 2.6

- The three uploaded book editions and chapter structures were inspected, and selected Week 1 architecture, estimation and URL-shortener sections were consulted. Online resources were researched on 24 December 2026; video listings were located but videos were not watched or technically verified in full. Additional chapters are recommended readings, not an exhaustive fact verification for each concept.
- Week 1 and Week 2 have revised teaching material. Weeks 3 and 4 retain 7 existing starter lessons; 48 remaining days have planned outlines and linked resources.
- The build and DOM route smoke tests passed on a reconstructed v2.5 project. Local browser rendering was unavailable; desktop/mobile visual regression, backend AI evaluations and real cloud labs still require testing.
- Maintain the existing theme, system explorer, notes, tabs and storage keys. Cloud provider pricing and product names change; avoid publishing unverified fixed-price promises or claiming equivalent service features are identical.

## Release 2.7 — Weeks 3 and 4

- All ten scheduled lessons are written as original teaching explanations, scenarios and guided exercises; official versioned PostgreSQL 16 documentation, Docker and Kubernetes documentation supplement the supplied DDIA first-edition chapter map. Older video listings remain optional; full videos have not been independently reviewed.
- The isolated sample project in `labs/weeks-3-4` supports Docker/Compose, a stateless local Kubernetes deployment and PostgreSQL exercises. It is not the Atlas backend. No book PDFs or their figures are redistributed.
- Prior Week 1/2 content, routes and study/notebook storage keys remain intact. Ready labels are hidden; future weeks remain visibly planned.
- Verification: TypeScript/Vite production build and DOM route smoke tests for the 13 weeks, all 20 teaching routes, quizzes, lab tabs, simulations and saved progress passed on the reconstructed v2.6 baseline. Python syntax and YAML parsing checked. Docker, Kubernetes and PostgreSQL runtime tools were not available in the execution environment, so actual lab outcomes, desktop/mobile visual regression and live backend evaluation still require verification.

## Release 2.8 — Weeks 5 and 6

- Ten original lessons cover storage/data engineering, scaling/caching, rate limiting/performance, service boundaries and communication. E-commerce checkout and offline field-service case studies are linked in Design Studio and the corresponding lesson; future case-study plans remain visible.
- The supplied first editions of Xu and DDIA provide chapter-located reading (system design methodology, workload, storage, reliability, transactions, distributed systems, batch and stream). Official docs for S3, load balancing, Redis, HTTP, architecture patterns, data processing, IndexedDB and geospatial queries supplement those concepts. New video listings were located; they have not been independently reviewed in full. No copyrighted book material is redistributed.
- Four conceptual browser simulations (health-aware routing, cache-aside freshness, rate limiting and offline sync) and two original logical case architecture diagrams are interactive. The standalone `labs/weeks-5-6/lab.py` models eight local exercises using Python standard library only; assertions passed for all eight. These are explicitly not live cloud, distributed or payment integration tests.
- Existing completion IDs, notebook keys, route format, media recording and assessment API are retained. Quizzes use reviewed deterministic answer keys and rationales without an AI call; open-ended labs and the two new weekly interviews reuse the existing optional AI evaluation endpoint with reference and criteria. The existing backend and model/API key configuration were not modified. Endpoint interaction was verified with a mock response, not a real paid API call.
- TypeScript/Vite build passed; DOM smoke checks verified all 65 scheduled rows, 30 open lesson routes, ten new lesson views (four quizzes, resources and one assessment each), module labs/interviews, interaction states and existing saved progress. The production build reports a non-blocking chunk-size warning as teaching content grows. Plan lazy-loading lesson data before all 65 lessons ship. Browser visual/mobile regression and live backend/cloud integrations have not been tested.
