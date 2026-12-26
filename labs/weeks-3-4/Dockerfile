FROM python:3.12-slim AS builder
WORKDIR /build
RUN pip wheel --no-cache-dir --wheel-dir /wheels "psycopg[binary]==3.2.9"

FROM python:3.12-slim
ARG APP_VERSION=v1
ENV APP_VERSION=$APP_VERSION PYTHONUNBUFFERED=1
WORKDIR /app
COPY --from=builder /wheels /wheels
RUN pip install --no-cache-dir --no-index --find-links=/wheels "psycopg[binary]==3.2.9" && rm -rf /wheels \
    && useradd --system --uid 10001 atlas
COPY app.py .
USER 10001
EXPOSE 8000
CMD ["python", "app.py"]
