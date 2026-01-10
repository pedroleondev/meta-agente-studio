# Technology Stack

## Core Technologies
*   **Language:** TypeScript (~5.8.2)
*   **Frontend Framework:** React 19.2.3
*   **Build Tool:** Vite 6.2.0
*   **Styling:** Tailwind CSS (via utility classes) & Lucide React (Icons)
*   **State Management:** React Context / Local State (migrating to Supabase-synced state where applicable)

## Backend & Services (BaaS)
*   **Database & Auth:** Supabase (`@supabase/supabase-js` ^2.45.4)
    *   *Role:* User authentication, persistent storage for prompts/history, and future admin configs.
*   **AI Engine:** Google Gemini API (`@google/genai` ^1.34.0)
    *   *Model:* `gemini-3-flash-preview` (Current standard)

## Infrastructure & Deployment
*   **Environment Management:** `.env` files (Local) vs. Environment Variables (Production/Container).
*   **Critical Requirement (In Progress):** Centralized API Key Management.
    *   Need a unified strategy to handle keys (Gemini/Supabase) across Local/Docker/VPS environments consistently.
    *   **Future Feature:** Admin Interface to rotate/update API keys and system prompts without code redeployment.

## Dev Tools
*   **Linting/Formatting:** (To be defined - likely ESLint/Prettier standard)
*   **Package Manager:** npm
