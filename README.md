# AI CFO for SMBs (Hackathon Backend)

Node.js + Express API that ingests Excel/CSV transactions, detects duplicate payments and expense spikes, assesses cash-flow risk, and generates plain-language insights via [OpenRouter](https://openrouter.ai/).

## Prerequisites

- **Node.js** 18+
- **MongoDB** running locally or Atlas connection string

## Setup

```bash
cd backend
npm install
```

Create or edit `backend/.env`:

```env
MONGO_URI=mongodb://127.0.0.1:27017/ai_cfo_smb
OPENROUTER_API_KEY=sk-or-v1-your-key
PORT=3000
```

Start MongoDB (if local), then:

```bash
npm run dev
```

Server: `http://localhost:3000` (or your `PORT`).

## API

| Method | Path | Description |
|--------|------|-------------|
| GET | `/health` | Liveness check |
| POST | `/api/upload` | Multipart form field `file`: `.xlsx`, `.xls`, or `.csv` |
| GET | `/api/analyze` | Duplicates, anomalies, cash-flow risk, health score |
| POST | `/api/insights` | AI explanation (requires `OPENROUTER_API_KEY`) |

### Upload

Expected columns (flexible names): **Date**, **Amount**, **Vendor**, **Type** (`income` / `expense`), **Category**.

Example with sample file:

```bash
curl -X POST http://localhost:3000/api/upload -F "file=@sample-data/sample-transactions.csv"
```

### Analyze

```bash
curl http://localhost:3000/api/analyze
```

### Insights

```bash
curl -X POST http://localhost:3000/api/insights -H "Content-Type: application/json" -d "{}"
```

## Project layout

- `server.js` — Express app and routes
- `routes/` — HTTP adapters
- `controllers/` — Request/response handling
- `services/` — Duplicate detection, anomalies, cash flow, health score
- `models/Transaction.js` — Mongoose schema
- `utils/excelParser.js` — SheetJS parsing

## Notes

- **Financial health score** (0–100) is derived from duplicate groups, anomaly count, and HIGH cash-flow risk.
- OpenRouter defaults to `openai/gpt-4o-mini`; override with `OPENROUTER_MODEL` in `.env`.
