/**
 * AI Helper - Now using Ollama (Open-Source AI)
 *
 * This file re-exports from ollamaHelper.ts for backward compatibility.
 * All AI logic has been moved to ollamaHelper.ts which uses:
 * - Ollama (free, open-source AI running locally)
 * - Intelligent template-based fallback if Ollama not available
 *
 * Setup Ollama:
 * 1. Install: https://ollama.ai
 * 2. Pull a model: ollama pull llama2
 * 3. Start: ollama serve
 *
 * No setup needed - works out of the box with intelligent fallback!
 */

export {
  generateAISummary,
  generateAIBullets,
  optimizeEntireResume,
  categorizeSkills,
} from "./ollamaHelper";
