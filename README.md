# Glucose Monitor

A lightweight Next.js dashboard that displays a live glucose reading and its trend from a local glucose-data service.

## What it does

- Displays the current glucose value.
- Shows the trend description and trend arrow.
- Displays the timestamp supplied by the data service.
- Refreshes the reading every five seconds using SWR.

## Requirements

- Node.js and npm
- A reachable glucose-data service that exposes the expected JSON response

## Run locally

```bash
npm install
cp .env.example .env.local
# Edit .env.local and set NEXT_PUBLIC_GLUCOSE_API_URL
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Data source configuration

Configure the browser-accessible service URL in `.env.local`:

```dotenv
NEXT_PUBLIC_GLUCOSE_API_URL=http://localhost:5001/glucose
```

Use the actual host and port of your glucose-data service. This variable is embedded into the frontend at build time, so set it in the environment used for the build and rebuild after changing it. The service must allow browser requests from the dashboard origin (CORS).

The response is expected to include these fields:

| Field | Purpose |
| --- | --- |
| `value` | Glucose reading displayed on the dashboard |
| `trend_arrow` | Trend symbol |
| `trend_description` | Human-readable trend |
| `time` | Reading timestamp |

The service must be reachable from the browser. Do not expose private service credentials or sensitive health data in a public repository.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create a production build |
| `npm start` | Start the production server |
| `npm run lint` | Run the configured lint command |

## Project structure

- `app/page.js` — dashboard interface and data polling
- `app/` — Next.js application routes and layout

## Notes

This repository contains the dashboard client. The glucose-data service is a separate dependency and is not included here.
