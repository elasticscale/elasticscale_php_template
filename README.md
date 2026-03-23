# Node.js + MongoDB Docker Setup for AWS ECS Fargate

This repository is now a Node.js template for building stateless services that run locally with Docker/DevContainers and are ready for ECS Fargate.

It includes:

- Local development with Docker Compose
- MongoDB + Redis
- LocalStack for AWS emulation
- DevContainer support for VS Code

## Getting Started

### 1. Install Docker

- [Docker Desktop for Mac](https://www.docker.com/products/docker-desktop/)
- [Docker Desktop for Windows](https://www.docker.com/products/docker-desktop/)

### 2. Configure environment

```bash
cp nodejs/.env.example nodejs/.env
```

### 3. Start the stack

```bash
docker compose up -d --build
```

This starts:

- Node app (`app`)
- MongoDB (`mongo`)
- Mongo Express (`mongo-express`) at [http://localhost:8080](http://localhost:8080)
- Redis (`redis`)
- LocalStack (`localstack`)

### 4. Install dependencies

```bash
docker compose exec app npm install
```

### 5. Create an S3 bucket in LocalStack

```bash
docker compose exec app awslocal s3api create-bucket --bucket localbucket --region us-east-1
```

### 6. Access the app

- App: [http://localhost](http://localhost)
- Healthcheck: [http://localhost/healthcheck](http://localhost/healthcheck)
- Runtime status: [http://localhost/status](http://localhost/status)

## DevContainer

The DevContainer setup is preserved and still points to the `app` service in `docker-compose.yml`. Reopen in container to get a preconfigured Node + AWS CLI + Terraform dev shell.

## Stateless Guidance (Fargate)

- Write logs to stdout/stderr only.
- Keep no persistent app state in container filesystem.
- Store data in MongoDB, sessions/cache in Redis, files in S3.
- Keep configuration in environment variables.
- Keep `/healthcheck` fast and dependency-light.