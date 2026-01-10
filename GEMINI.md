# Meta Agente Studio

# REGRAS

* Comunique-se com o usuário em português.


**Project Type:** Frontend Application (React 19 + Vite + TypeScript)

## Project Overview

Meta Agente Studio is a professional tool designed to help users create and manage AI agent contexts. It utilizes the **CEMOR** framework (Context, Inputs, Goal, Operations, Review) to structure these agents. The application also provides features for generating marketing offers and editorial maps.

**Key Features:**
*   **CEMOR Framework Generator:** Design AI agent contexts with structured inputs.
*   **Offer Generator:** Create irresistible marketing offers with a structured 8-step process.
*   **Editorial Map Generator:** Plan content strategies across multiple platforms.
*   **AI Integration:** Powered by Google's Gemini API (`gemini-3-flash-preview`) for high-quality text generation.
*   **Backend Services:** Integrates with Supabase for data management (authentication/database) and persistent history.

## Technical Architecture

### Tech Stack & Dependencies
*   **Core:** React 19.2.3, TypeScript ~5.8.2
*   **Build Tool:** Vite 6.2.0
*   **UI Components:** Lucide React 0.562.0 (Icons)
*   **AI SDK:** `@google/genai` 1.34.0
*   **BaaS:** `@supabase/supabase-js` 2.45.4
*   **Styling:** TailwindCSS (via `index.css` - implied by class names in `App.tsx`)

### Configuration
*   **Port:** 3000 (Host: 0.0.0.0)
*   **Env Vars:** `GEMINI_API_KEY` is exposed to the client via `vite.config.ts`.
*   **Supabase:** Credentials are currently **hardcoded** in `lib/supabase.ts` (Note: This is a security pattern to address in future refactors).
*   **Path Aliases:** `@` maps to the project root.

## Development Conventions

### File Structure
*   `components/`: Functional React components (`TabCemor`, `TabOferta`, `TabEditorial`, `TabHistory`, `Login`).
*   `lib/`: Infrastructure code (`supabase.ts`).
*   `services/`: Business logic and external API integrations.
    *   `geminiService.ts`: Encapsulates all interactions with Google Gemini. Enforces `VISUAL_HIERARCHY_RULES`.
*   `types.ts`: Centralized TypeScript definitions (`MetaPrompt`, `CemorFormData`, etc.).
*   `App.tsx`: Main application controller. Handles state, authentication, and routing (tabs).

### Data Flow
1.  **State:** Centralized in `App.tsx` using `useState`.
2.  **Persistence:** Data is synced to Supabase table `meta_prompts`.
3.  **Authentication:** Managed via Supabase Auth (Email/Password or Magic Link).
4.  **AI Generation:** 
    *   Input data collected in specific Tabs.
    *   Passed to `geminiService` functions (`generateCemorPrompt`, `generateOffer`, `generateEditorial`).
    *   Output returned as Markdown text and stored in Supabase.

### Prompt Engineering
*   **Model:** `gemini-3-flash-preview`
*   **System Instructions:** Defined per-function in `geminiService.ts`.
*   **Visual Hierarchy:** Strict rules for output formatting (Headers, Bullets, Emojis) are injected into every prompt.

## Setup Instructions

1.  **Install Dependencies:**
    ```bash
    npm install
    ```

2.  **Environment Configuration:**
    *   Create a `.env.local` file in the root directory.
    *   Add your Gemini API Key:
        ```env
        GEMINI_API_KEY=your_api_key_here
        ```

3.  **Running:**
    *   `npm run dev` - Start development server.
    *   `npm run build` - Production build.
    *   `npm run preview` - Preview build.