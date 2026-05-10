# Pixel Hub

> **The mega-merge AI agent platform** — Visual coding (Pixel Layer), chatbot (Chat Layer), and funnel builder (Funnel Layer) in one unified app.

## 🏗️ Architecture

```
┌─────────────────────────────────────────────┐
│  PIXEL LAYER (visual coding view)          │
│  Build HTML pages, drag-drop UI in pixel OS │
├─────────────────────────────────────────────┤
│  NORMAL LAYER (chatbot / agent view)        │
│  Chat, personas, RAG, MCP                    │
├─────────────────────────────────────────────┤
│  FUNNEL LAYER (AI Funnel Builder)           │
│  Clone webpages → drop into funnels          │
├─────────────────────────────────────────────┤
│  BACKEND: LibreChat core                    │
│  DB: Supabase | RAG: Mem0 + Google Drive    │
└─────────────────────────────────────────────┘
```

## ✨ Features

### Chat Layer
- **AI Chat Interface** — OpenAI/Anthropic powered conversations
- **Personas** — Customizable AI personalities with system prompts
- **RAG Memory** — Persistent context via Mem0 across sessions
- **Multi-Agent** — Reddit, Frontend, Whimsy, Reality, Hermes agents

### Pixel Layer
- **Visual HTML/CSS Builder** — Drag-drop grid layout editor
- **Live Preview** — Real-time rendered preview
- **Export to Funnel** — Send designs to funnel builder

### Funnel Layer
- **AI Page Generation** — Gemini-powered landing page builder
- **20+ Templates** — Dan Kennedy, Grant Cardone, NLP, etc.
- **A/B Variants** — Duplicate and test variations

## 🔧 Tech Stack

- **Next.js 14** — App router, Server Components
- **TypeScript** — Full type safety
- **Tailwind CSS** — Utility-first styling
- **Supabase** — PostgreSQL, Auth, Real-time
- **Mem0** — RAG/persistent memory
- **OpenAI / Anthropic** — AI providers

## 🚀 Quick Start

### 1. Clone & Install

```bash
cd pixel-hub
npm install
```

### 2. Configure Environment

```bash
cp .env.local.example .env.local
# Edit .env.local with your API keys
```

### 3. Run Locally

```bash
npm run dev
# Opens at http://localhost:3210
```

### 4. Docker Deploy

```bash
docker-compose up -d
# App runs on port 3210
```

## 🔑 Required Environment Variables

```bash
# Supabase (already configured)
NEXT_PUBLIC_SUPABASE_URL=https://fvrukewnnrgffsrcxbhz.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sbp_xxx  # Get from Supabase dashboard

# Mem0 RAG
MEM0_API_KEY=m0-xxx  # Get from mem0.ai
MEM0_USER_ID=jetsetfly-madtrades-v6

# AI Provider (at least one)
OPENAI_API_KEY=sk-xxx  # Get from platform.openai.com
ANTHROPIC_API_KEY=sk-ant-xxx  # Get from console.anthropic.com
```

## 📁 Project Structure

```
pixel-hub/
├── src/
│   ├── app/
│   │   ├── (chat)/          # Chat layer pages
│   │   │   ├── page.tsx     # Main chat interface
│   │   │   ├── agents/      # Multi-agent management
│   │   │   ├── personas/    # Persona editor
│   │   │   └── settings/    # App settings
│   │   ├── (pixel)/         # Pixel layer pages
│   │   │   └── page.tsx     # Visual HTML builder
│   │   ├── (funnel)/        # Funnel layer pages
│   │   │   └── page.tsx     # AI funnel builder
│   │   └── api/             # API routes
│   │       ├── chat/        # Chat completions
│   │       ├── agents/      # Agent routing
│   │       ├── funnel/      # Funnel generation
│   │       └── rag/          # Mem0 RAG
│   ├── components/          # Shared UI components
│   ├── lib/
│   │   ├── supabase/        # Database client
│   │   ├── mem0/           # RAG memory client
│   │   ├── agents/         # Agent configs & routing
│   │   └── funnel/         # Funnel logic
│   └── styles/
│       └── globals.css      # Global styles
├── docker-compose.yml       # Docker deployment
├── Dockerfile              # Container build
└── .env.local.example      # Environment template
```

## 🧠 RAG Memory

Pixel Hub uses Mem0 for persistent memory across sessions:

- **Conversation Context** — AI remembers past interactions
- **Agent Learning** — Agents improve from experience
- **Cross-Session** — Context persists between sessions

## 🤖 Multi-Agent System

Built from `agency-agents` + `hermes-agent`:

| Agent | Purpose | Status |
|-------|---------|--------|
| Reddit | Community research, sentiment analysis | ✅ Active |
| Frontend | Code generation, UI building | ✅ Active |
| Whimsy | Creative brainstorming, humor | ✅ Active |
| Reality | Fact verification, accuracy | ✅ Active |
| Hermes | Self-improving growth agent | ✅ Active |
| Pixel | Visual office workspace | 🔜 Soon |

## 📊 Database Schema (Supabase)

Tables created automatically or via SQL:

- `personas` — AI persona configurations
- `chat_sessions` — Conversation sessions
- `chat_messages` — Message history
- `funnel_pages` — Generated landing pages
- `agent_configs` — Agent settings

## 🚢 Deployment

### Local Docker

```bash
docker-compose up -d
```

### Vercel

```bash
npm run build
vercel deploy
```

### Manual

```bash
npm run build
npm start
```

## 🔗 Source Repos Merged

1. **madridx** — Main chatbot shell (Manus clone base)
2. **lobehub** — RAG, MCP, multi-agent, voice, artifacts
3. **lobe-ui** — AIGC UI component library
4. **agency-agents** — 4-agent system (Reddit, Frontend, Whimsy, Reality)
5. **hermes-agent** — Growth agent logic
6. **pixel-agents** — Pixel office view / visual layer
7. **ai-funnel-builder-pro** — Funnel templates + AI page builder
8. **react-grid-layout-base-madx** — React grid layout for pixel drag-drop
9. **openbrowser-ai** — Browser automation for funnel cloning

## 📝 License

MIT — Built by Josh King Madrid (JetSetFly)

---

**Stack:** Next.js 14 · TypeScript · Tailwind · Supabase · Mem0 · OpenAI