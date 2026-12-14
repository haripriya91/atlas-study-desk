# Atlas v2
React/TypeScript + FastAPI local development. Week 1 has five lessons, 16 concept explanations and diagrams, five debugging labs and quizzes, and a weekly interview. Other modules are planned. No RAG yet.

Frontend: `npm install` then `npm run dev`. Open the URL Vite prints.
Backend (optional for reading): `cd backend`, `python3 -m venv .venv`, `source .venv/bin/activate`, `pip install -r requirements.txt`, `cp .env.example .env`, edit .env locally, then `uvicorn main:app --port 8000`. Never commit .env. AI evaluation and transcription send submitted answers/audio to OpenAI and incur API charges. Local-only; do not publicly deploy this unauthenticated API. Add authentication, rate limits, server-owned rubrics and usage budgets before deployment. AI grades are advisory. Notes/progress use localStorage; audio is temporary. Export notes before clearing browser storage. Previous HTML prototype data is not migrated. Resource links include verified search results and known documentation URLs not individually checked. Diagrams are conceptual linear flows, not complete cloud topology. No full browser testing performed.

## v2.1 visual restoration
Restores the approved v1 hero, header, infrastructure SVG, provider selector, module tabs, resource library, notebook layout and calendar in React. Retains v2 lessons and FastAPI endpoints. Notes and progress use existing v2 browser keys. Architecture maps remain representative shared infrastructure layouts. Full npm build and browser testing are not verified in the authoring environment.
