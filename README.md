# algo.viz — Algorithm Visualizer (MERN)

Interactive sorting and graph-traversal visualizer built with the MERN stack.

## Project Structure

```
algo-viz/
├── frontend/          # React (CRA)
│   ├── public/
│   └── src/
│       ├── components/
│       │   ├── Header/
│       │   ├── Legend/
│       │   ├── Sidebar/
│       │   └── Visualizer/   # SortVisualizer + GraphVisualizer
│       ├── context/           # VisualizerContext (global state)
│       ├── hooks/             # useVisualizerControls
│       └── utils/             # constants, API service, algorithm logic
│
└── backend/           # Express + MongoDB
    ├── config/        # Mongoose connection
    └── src/
        ├── controllers/
        ├── middleware/
        ├── models/    # Session, Algorithm
        └── routes/
```

## Quick Start

### 1. Backend
```bash
cd backend
cp .env.example .env          # set MONGO_URI
npm install
npm run dev                   # http://localhost:5000
```

### 2. Frontend
```bash
cd frontend
cp .env.example .env
npm install
npm start                     # http://localhost:3000
```

## API Endpoints

| Method | Route | Description |
|--------|-------|-------------|
| GET | /api/algorithms | List all algorithms (seeds DB on first call) |
| GET | /api/algorithms/:key | Get one algorithm by key |
| POST | /api/sessions | Create a new visualization session |
| PATCH | /api/sessions/:id/complete | Mark session done with step count |
| GET | /api/sessions | Fetch recent sessions |
| GET | /api/health | Health check |

## Algorithms Supported

**Sorting:** Bubble · Selection · Insertion · Merge · Quick  
**Graph:** BFS · DFS
