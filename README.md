# gotribo_ai

Full-stack starter: Next.js client + Express/MongoDB API.

```
client/   Next.js 16 (App Router, JavaScript, Tailwind, src/)
server/   Express 5 + Mongoose (JavaScript, ESM)
```

## Client

```bash
cd client
npm install
npm run dev        # http://localhost:3000
```

## Server

```bash
cd server
npm install
cp .env.example .env   # set MONGO_URI / PORT / CLIENT_ORIGIN
npm run dev            # http://localhost:5000 (node --watch)
```

Environment (`server/.env`):

| Variable              | Default                                |
| --------------------- | -------------------------------------- |
| `PORT`                | `5000`                                 |
| `MONGO_URI`           | `mongodb://127.0.0.1:27017/gotribo_ai` |
| `CLIENT_ORIGIN`       | `http://localhost:3000`                |
| `GROQ_API_KEY`        | (empty, provider skipped)              |
| `GEMINI_API_KEY`      | (empty, provider skipped)              |
| `OPENROUTER_API_KEY`  | (empty, provider skipped)              |

Client env (`client/.env.local`):

| Variable             | Default                 |
| -------------------- | ----------------------- |
| `NEXT_PUBLIC_API_URL`| `http://localhost:5000` |

Health check: `GET /api/health` → `{ status, db, uptime, timestamp }`

## Chat API

`POST /api/chat` with `{ message, history?, sessionId? }` → `{ reply, provider, model, attempts, sessionId }`.

Free models are tried in this order: Groq, Gemini, OpenRouter. When a model
returns 429, uses up its quota, or is gone, the server puts it on cooldown and
tries the next model. If every model is cooling down, the request waits for the
first one to refill and tries again.

`GET /api/chat/models` shows each model and its cooldown time.

## Layout

```
server/
  src/index.js            entry: load env, connect DB, listen
  src/app.js              express app: cors, json, routes, 404, error handler
  src/config/db.js        mongoose connection
  src/routes/chat.js      POST /api/chat, GET /api/chat/models
  src/models/ChatSession.js  saved chat turns
  src/ai/providers.js     provider + free-model list
  src/ai/fallback.js      fallback loop and cooldowns
  src/ai/prompt.js        Tiko system prompt, history cleanup
```
