# EcoBeavs

> A data-driven sustainability dashboard for Oregon State University built with Vue 3, Vite, Tailwind&nbsp;CSS, and AWS serverless services.

![Vue](https://img.shields.io/badge/Vue-3.x-42b883?logo=vue.js&logoColor=white) ![Vite](https://img.shields.io/badge/Vite-4.x-646cff?logo=vite&logoColor=white) ![AWS Lambda](https://img.shields.io/badge/AWS_Lambda-PROD-FF9900?logo=aws%20lambda&logoColor=white)

---

## Table of Contents

1.  [Project Overview](#project-overview)
2.  [Repository Layout](#repository-layout)
3.  [Front-End](#front-end)
4.  [Serverless Backend](#serverless-backend)
    1. [Current Lambda Proxy](#current-lambda-proxy)
    2. [API Gateway Road-map (v1.1)](#api-gateway-road-map-v11)
5.  [Local Development](#local-development)
6.  [Deployment](#deployment)
7.  [Environment Variables](#environment-variables)
8.  [Contributing](#contributing)
9.  [License](#license)

---

## Project Overview

**EcoBeavs** surfaces real-time and historical data about Oregon State University’s environmental impact—carbon emissions, renewable generation, air quality, watershed flow, Beaver Bus routes, and more. The single-page app (SPA) is built with **Vue 3** + **Vite** and served as a static site. All external data calls are proxied through an **AWS Lambda** function to avoid exposing API keys in the browser and to consolidate CORS/caching logic.

## Repository Layout

```text
/                  Root (this README)
├─ sustain-osu/    Front-end source (Vue 3 + Vite)
│   ├─ src/        Components, composables, assets
│   └─ ...
├─ gtfs/           Raw Beaver Bus GTFS files & transform scripts
├─ extract-cts.js  One-off script to convert CTS shapefiles → GeoJSON
└─ index.js        Experimental CLI utilities (not part of prod)
```

## Front-End

| Stack                 | Purpose                                      |
| --------------------- | -------------------------------------------- |
| Vue 3 Composition API | Reactive UI components                       |
| Vite + Rollup         | Lightning-fast dev server & production build |
| Tailwind CSS          | Utility-first styling + dark-mode switch     |
| Chart.js 4            | Sparklines & time-series charts              |
| Leaflet 1.9           | Interactive maps for campus & bus routes     |

`vite.config.js` loads **dotenv** so that `VITE_*` variables are available both at build-time and in the browser.

## Serverless Backend

### Current Lambda Proxy

The project includes a single AWS Lambda function (Node 18 runtime) deployed in `us-west-2`. It acts as a thin proxy to multiple third-party APIs:

- NOAA & NWS weather endpoints
- Climatiq carbon intensity
- EPA Air Now air-quality feed
- OSU Beaver Bus API (requires shared `VITE_BBUS_KEY`)

Why a proxy?

1. **Secrecy:** API keys live in Lambda **environment variables**, never in the client.
2. **CORS:** One place to set permissive `Access-Control-Allow-Origin`.
3. **Caching:** Short-lived responses (60 s) are cached in AWS Lambda ephemeral storage to reduce vendor calls.
4. **Rate limiting:** A simple token-bucket guards against browser spamming.

Lambda is invoked through its default function URL for now (`https://ABC123.lambda-url.us-west-2.on.aws`).

### API Gateway Road-map (v1.1)

Version 1.1 will introduce **Amazon API Gateway** in front of the Lambda. Benefits:

| Benefit                   | Details                                             |
| ------------------------- | --------------------------------------------------- |
| Custom domain             | `api.ecobeavs.org` served via API Gateway + ACM TLS |
| Stage-level caching       | 5 min cache to slash downstream latency/cost        |
| Usage plans & rate limits | Hard-limit anonymous traffic (e.g. 100 req/min)     |
| OAuth/OIDC auth (future)  | Plug in Cognito without touching Lambda             |
| Access logs & metrics     | Out-of-box CloudWatch dashboards                    |

Migration steps (tracked in `/docs/roadmap.md`):

1. Create HTTP API via AWS CDK with CORS = `*`.
2. Add Lambda integration + 5 min cache.
3. Issue ACM cert and map custom domain.
4. Update front-end `.env` with `VITE_API_URL`.

## Local Development

```bash
# 1  Clone & install
git clone https://github.com/SlackE101/EcoBeavs.git
cd EcoBeavs/sustain-osu
npm install

# 2  Copy env template
cp .env.example .env
#   edit VITE_BBUS_KEY=<your key>

# 3  Start dev server (http://localhost:5173)
npm run dev
```

_Lambda emulation_: If you want to query live data during dev, ensure `VITE_API_URL` in `.env` points to the Lambda URL.

## Deployment

| Target              | Status          | Notes                                                              |
| ------------------- | --------------- | ------------------------------------------------------------------ |
| **Vercel**          | ✅ Prod         | Root dir = `sustain-osu`, Build = `npm run build`, Output = `dist` |
| Railway             | 🟡 Prototype    | Works as static site service; was replaced by Vercel               |
| AWS S3 + CloudFront | ⏳ Back-up plan |

Lambda is deployed separately via **AWS SAM** (`/infra/template.yaml`). A GitHub Actions workflow (`.github/workflows/deploy.yml`) builds, tests, and publishes every push to `main`.

## Environment Variables

| Variable        | Scope          | Description                                  |
| --------------- | -------------- | -------------------------------------------- |
| `VITE_BBUS_KEY` | client + build | Beaver Bus API key (public but rate-limited) |
| `WEATHER_KEY`   | Lambda env     | NOAA/NWS token                               |
| `AIRNOW_KEY`    | Lambda env     | EPA AirNow API key                           |

Example `.env.example` (front-end):

```bash
VITE_API_URL=https://ABC123.lambda-url.us-west-2.on.aws
VITE_BBUS_KEY=demo-123
```

## Contributing

1. Fork → feature branch → PR
2. `npm run lint` must pass.
3. Write tests for new composables or utilities (Vitest).

Road-map discussions live in GitHub Issues.

## License

MIT © 2025 Skyler Slack
