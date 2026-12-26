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
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Data source configuration

The current dashboard requests:

```text
http://10.0.0.61:5001/glucose
```

This address is currently hard-coded in `app/page.js`. Update that URL to match the host and port of your glucose-data service before running the dashboard on another network or deploying it.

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
