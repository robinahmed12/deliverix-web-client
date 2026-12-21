# Deliverix Customer Support RAG System: Complete Behind-the-Scenes Architecture & Workflow Guide

## High-Level System Architecture

```mermaid
flowchart TD
    subgraph Client["Frontend: Next.js Client (deliverix-web)"]
        UI["CustomerSupportChatWidget"]
        Renderer["StructuredChatMessage Renderer"]
    end

    subgraph Backend["Backend API: Express + TypeScript (Deliverix)"]
        Router["/api/v1/support/chat"]
        Service["SupportRAGService"]
        CtxService["CustomerContextService"]
        VecStore["PgVectorStore"]
        Sanitizer["sanitizePlainTextStructure"]
    end

    subgraph PostgreSQL["Neon PostgreSQL with pgvector (0.8.6)"]
        DBOrders[("Live Orders & Attempts Table")]
        DBChunks[("support_knowledge_chunks (vector 1536)")]
        HNSW["HNSW Index (vector_cosine_ops)"]
    end

    subgraph AI["External AI Layer: OpenRouter"]
        Embedder["text-embedding-3-small (1536 dims)"]
        LLM["ChatOpenAI (temperature: 0.2)"]
    end

    UI -->|POST /support/chat| Router
    Router --> Service
    
    Service -->|1. Build live customer state| CtxService
    CtxService -->|Prisma relational query| DBOrders
    
    Service -->|2. Query embedding| VecStore
    VecStore -->|Embed user question| Embedder
    Embedder -->|1536-dim float array| VecStore
    VecStore -->|Cosine similarity query <=>| DBChunks
    DBChunks -.->|Accelerated by| HNSW
    DBChunks -->|Top 3 matched policies| VecStore
    
    Service -->|3. Grounded prompt + context + policies| LLM
    LLM -->|Synthesized response| Service
    
    Service -->|4. Post-process plain text| Sanitizer
    Service -->|Response DTO + similarity scores| Router
    Router -->|JSON| UI
    UI -->|Render structured typography| Renderer
```

---

## Step-by-Step Behind-the-Scenes Code Workflow

### Step 1: Vector Table Bootstrap & Indexing (`vector-store.ts`)

Before any queries run, the system guarantees that the PostgreSQL database has the knowledge base embedded and indexed.

1. **PostgreSQL Extension & HNSW Indexing**:
   - The PostgreSQL extension `vector` is enabled:
     ```sql
     CREATE EXTENSION IF NOT EXISTS vector;
     ```
   - The table `support_knowledge_chunks` stores the policy text alongside a 1536-dimensional vector:
     ```sql
     CREATE TABLE support_knowledge_chunks (
       id TEXT PRIMARY KEY,
       category TEXT NOT NULL,
       title TEXT NOT NULL,
       content TEXT NOT NULL,
       keywords TEXT[] NOT NULL DEFAULT '{}',
       embedding vector(1536),
       "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
       "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
     );
     ```
   - An **HNSW index** is attached using `vector_cosine_ops` so similarity searches do not perform sequential table scans:
     ```sql
     CREATE INDEX support_knowledge_chunks_embedding_hnsw_idx 
     ON support_knowledge_chunks USING hnsw (embedding vector_cosine_ops);
     ```

2. **Self-Healing Bootstrap (`ensureKnowledgeBaseVectorized`)**:
   - In `vector-store.ts`, when the server starts or on first query, `prisma.supportKnowledgeChunk.count()` checks if the chunks are in DB.
   - If not yet populated, it passes each policy chunk through `OpenAIEmbeddings` via OpenRouter (`text-embedding-3-small`), converts the 1536 floats into vector format `[0.012, -0.043, ...]`, and executes:
     ```sql
     INSERT INTO support_knowledge_chunks (id, category, title, content, keywords, embedding, "createdAt", "updatedAt")
     VALUES ($1, $2, $3, $4, $5, $6::vector, NOW(), NOW())
     ON CONFLICT (id) DO UPDATE SET ...
     ```

---

### Step 2: Customer Live Context Grounding (`customer-context.service.ts`)

RAG is only as good as the grounding facts. Rather than relying on static prompts, the concierge queries live data:

1. When a request hits `processCustomerQuery(userId, input)`:
   - `customerContextService.buildCustomerContext(userId)` queries PostgreSQL for the customer's:
     - Profile (name, email, phone)
     - Saved addresses
     - Active orders (orders in `Pending`, `ReadyForPickup`, `Assigned`, `PickedUp`, `InTransit`, `OutForDelivery`, or `Failed`)
     - Latest delivery attempts and official failure reason codes (`ACCESS_RESTRICTED`, `CUSTOMER_UNAVAILABLE`, etc.)
     - Milestone event history & driver details
     - Privacy filter: Driver live GPS is masked unless the package is physically `InTransit` or `OutForDelivery`.
2. This is formatted into a markdown context block injected directly into the LLM system prompt.

---

### Step 3: Semantic Policy Retrieval with `pgvector` (`vector-store.ts`)

When a customer asks: *"Can I change my delivery address after driver leaves warehouse?"*

1. **Question Embedding**:
   - `pgVectorStore.searchSimilar(query, 3)` calls OpenRouter:
     ```ts
     const queryVector = await this.embeddings.embedQuery(query);
     ```
   - This produces a vector of 1536 floating-point numbers representing the semantic meaning of the question.
2. **Cosine Similarity Search via PostgreSQL Raw Query**:
   - We query PostgreSQL using the cosine distance operator `<=>`:
     ```sql
     SELECT id, category, title, content, keywords,
            (1 - (embedding <=> $1::vector)) AS similarity
     FROM support_knowledge_chunks
     WHERE embedding IS NOT NULL
     ORDER BY embedding <=> $1::vector
     LIMIT 3;
     ```
   - Cosine distance: `0` means identical direction, `2` means opposite.
   - `1 - distance` converts it to cosine similarity (`1.0` = 100% match).
3. **Resilient Fallback**:
   - If the embedding API ever times out or has a network disruption, the `try / catch` automatically falls back to keyword lexical ranking (`retrieveRelevantKnowledge`), ensuring the chat never crashes.

---

### Step 4: Prompt Construction & LLM Generation (`support-rag.service.ts`)

1. **System Prompt Assembly**:
   The prompt combines three distinct sections:
   - **Critical Operating Rules**: Business rules like address locks after pickup (BR-003, ORD-007), cancel permitted only before pickup (ORD-008), and max 3 attempts (ATT-006).
   - **Mandatory Plain-Text Formatting Rules**: Explicitly instructs the LLM not to output `#`, `*`, `**`, or markdown table syntax, and to format with plain titles, colon separators, and `- ` bullet points.
   - **Authoritative Customer Live Context**: Real-time order numbers, statuses, and delivery attempts.
   - **Retrieved Deliverix Policies**: The top policy chunks retrieved by `pgvector`.
2. **Chat History**:
   - Up to the last 8 turns of conversation history are appended to maintain context.
3. **Execution**:
   - Invokes OpenRouter LLM (`@langchain/openai`, `temperature: 0.2`) to prevent hallucination.
   - If offline or unconfigured, falls back to deterministic rule-based grounded synthesis (`synthesizeGroundedFallback`).

---

### Step 5: Plain-Text Sanitization & Suggested Actions

1. **`sanitizePlainTextStructure(raw)`**:
   - Defense-in-depth: If the LLM generates markdown headers (`### Header`), table pipes (`| col |`), or asterisks (`**bold**`), the regex post-processor converts them into clean plain-text titles, strips asterisks, and converts table rows into clean bullet items (`- Order: Status`).
2. **Suggested Actions Engine**:
   - Computes contextual action buttons for the customer based on active order state:
     - `Pending` / `ReadyForPickup` -> `["Track Order", "Cancel Order", "Reschedule Window"]`
     - `InTransit` / `OutForDelivery` -> `["Live Tracking", "Delivery Instructions", "Contact Support"]`
     - `Failed` -> `["Reschedule Retry Attempt", "Check Failure Reason", "Contact Support"]`

---

### Step 6: Frontend Structured Rendering (`customer-support-chat-widget.tsx`)

1. **`StructuredChatMessage` Component**:
   - Lines ending in `:` are styled as bold headers with clean spacing.
   - Lines starting with `- ` or `• ` are rendered with styled primary bullet dots.
   - Verified policy citations are rendered as interactive badges showing the **pgVector cosine match percentage** (e.g. `Delivery Rescheduling (88% match)`).
