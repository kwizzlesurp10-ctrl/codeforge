# CodeForge Agent Architecture

## High-Level Architecture

```
[User → Cursor IDE / Web App]
          ↓ (VS Code extension + API calls)
[Frontend Agent Interface] ──► [Agent Orchestrator (Node.js + Express)]
                                       ↓
                           [Core Agent Runtime]
                  ├── Agent Memory (GraphRAG or simple vector store)
                  ├── Tool Registry (code_execution, web_search, HF inference)
                  └── Multi-Agent Supervisor (single/multi-agent router)
                                       ↓
[LLM Backend] ──► Hugging Face Inference API / Transformers (local/dev)
                  Models: Qwen-2.5, DeepSeek-R1, Llama-3.1 variants (top 2025–2026 downloads)
                                       ↓
[Data/Storage] ──► GitHub Repo (agent configs, fine-tune scripts, user-shared agents)
                  └── Optional: HF Spaces for demo + community models
```

## Component Overview

### 1. Agent Orchestrator (Backend)
- **Technology:** Node.js + Express
- **Responsibilities:**
  - API endpoint management
  - Request routing and validation
  - Agent lifecycle management
  - Error handling and logging

### 2. Core Agent Runtime
- **Agent Memory:** GraphRAG or simple vector store for context retention
- **Tool Registry:** Modular tool system for:
  - Code execution (sandboxed)
  - Web search integration
  - Hugging Face inference calls
- **Multi-Agent Supervisor:** Router for single/multi-agent workflows

### 3. LLM Backend
- **Primary:** Hugging Face Inference API
- **Models:** 
  - Qwen/Qwen2.5-7B-Instruct (default)
  - DeepSeek-R1 variants
  - Llama-3.1 variants
- **Local Dev:** Transformers library for local inference

### 4. Integration Points
- **Cursor IDE Extension:** VS Code extension for seamless IDE integration
- **GitHub:** Repository for agent configs, fine-tuning scripts, shared agents
- **Hugging Face Spaces:** Demo deployments and community model sharing

## Current Implementation Status (Day 1)

### ✅ Implemented
- Basic Express server with health check
- Hugging Face Inference API integration
- Text generation endpoint
- Error handling middleware
- TypeScript configuration

### 🚧 Planned (Future Days)
- Agent memory system
- Tool registry implementation
- Multi-agent supervisor
- Cursor IDE extension
- Usage tracking and monetization hooks
- Authentication and user management

## Technology Stack

- **Runtime:** Node.js 18+
- **Framework:** Express.js
- **Language:** TypeScript 5
- **LLM Integration:** @huggingface/inference
- **Validation:** Zod
- **Environment:** dotenv

## Security Considerations

- API key management via environment variables
- Input validation on all endpoints
- Error message sanitization in production
- Rate limiting (to be implemented)
- Authentication/authorization (to be implemented)

