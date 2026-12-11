# pollstack

Survey creation and results app built with Next.js.

## Features

- Create surveys with 4 question types (single choice, multi choice, rating, free text)
- Logic branching (skip questions based on answers)
- Anonymous response mode
- Results dashboard with charts
- CSV export
- Sentiment analysis on text responses
- Voice input for responses
- Survey templates

## Getting Started

```bash
npm install
npm run dev
```

## Tech Stack

- Next.js (App Router)
- TypeScript
- Recharts for visualization
- In-memory store (swap for Postgres in production)

## Usage

1. Create a survey at /new
2. Share the survey link
3. View results at /surveys/view?id=[id]

## Live Demo

https://4hmed-n.github.io/pollstack/

Note: Data is stored in localStorage, so surveys are per-browser.

## License

MIT
