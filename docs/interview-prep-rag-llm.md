# Interview Prep: RAG, Vector DB, LLM Config

## 1) RAG Architecture (Short Answers)
- **What is RAG?** Retrieval-Augmented Generation adds external context retrieval before generation to improve factuality.
- **Why not pure LLM?** Static model knowledge can be stale; RAG injects up-to-date domain data.
- **Pipeline:** query -> embed -> retrieve -> rerank/filter -> prompt with context -> generate -> cite.
- **Naive vs advanced:** naive is single retrieval + direct prompt; advanced adds reranking, query rewriting, and validation.
- **Quality metrics:** retrieval precision/recall@k, groundedness, faithfulness, latency, cost, user success rate.
- **Failure modes:** bad chunking, poor embeddings, prompt leakage, conflicting chunks, missing citations.

## 2) Vector Databases
- **What is vector DB?** Storage/index optimized for nearest-neighbor search over embeddings.
- **Why not relational only?** Relational DBs are not designed for fast high-dimensional similarity search.
- **Indexes:** Flat (accurate, slow), IVF (faster, lower recall), HNSW (strong balance for production ANN).
- **Embedding drift handling:** dual-index migration, backfill re-embedding, shadow evaluation before cutover.
- **Hybrid search:** combine vector score with keyword filters/metadata constraints.

## 3) Model Parameters
- **Temperature:** creativity vs determinism (low for factual Q&A, higher for ideation).
- **Top-P/Top-K:** sampling controls diversity; use conservative settings in enterprise Q&A.
- **Max tokens:** limits output length, cost, and latency.
- **Determinism:** fixed prompts, low temperature, stable context ordering, response schema validation.

## 4) Context Management
- **Context window:** max tokens model can process at once.
- **Large context risk:** higher cost/latency and "lost in the middle" effects.
- **Mitigations:** chunking, retrieval-first architecture, hierarchical summaries, position-aware prompt formatting.

## 5) Model Selection
- **Decision factors:** quality, cost, latency, compliance, hosting model, ecosystem tooling.
- **Proprietary vs open-source:** managed quality/speed vs deployment control/cost customization.
- **Small fine-tuned model vs large model:** choose small for narrow repetitive tasks with strict budgets.
