# PRD & UX/UI Analysis: Meta Agente Studio

## 1. Product Overview
**Product Name:** Meta Agente Studio
**Vision:** A professional SaaS platform that empowers marketers, copywriters, and entrepreneurs to structure high-quality AI contexts, generate irresistible offers, and plan editorial content using proprietary frameworks (CEMOR, OMI, ASK).
**Core Value:** Transforms vague ideas into structured, high-performance AI prompts and marketing assets, saving time and ensuring consistency.

## 2. Target Audience (Personas)
*   **The Digital Marketer:** Needs to spin up campaigns quickly. Uses the tool to define the "Avatar" (Persona) once and generate offers and content plans rapidly.
*   **The Copywriter:** Uses the "Context" tab to build robust system prompts for their own AI workflows, ensuring the AI adopts a specific voice and rule set.
*   **The Solopreneur:** Needs guidance. The structured forms act as a consultant, asking the right questions (Pain, Promise, Objective) to extract the business value.

## 3. User Flow & Journey

### 3.1. Onboarding & Authentication
1.  **Landing:** User arrives at a clean, centered Login screen.
2.  **Action:**
    *   *New User:* Selects "Cadastre-se grátis". Enters Name, Phone, Birth Date, Email, Password. System creates account (Supabase) and logs them in.
    *   *Returning User:* Enters Email/Password.
    *   *Recovery:* Request password reset link via email.
3.  **Outcome:** Successful auth redirects to the Dashboard (defaulting to the "Contexto" tab).

### 3.2. Core Workflow (The "Meta" Loop)
The app encourages a linear flow but allows random access:
1.  **Define Context (Tab 1):** User fills out the CEMOR framework (Context, Inputs, Goal, Operations, Review).
    *   *Output:* A "System Prompt" designed to prime an LLM.
    *   *System Action:* Saves to History. Auto-fills shared fields (Persona, Theme) into the Offer and Editorial tabs.
2.  **Create Offer (Tab 2):** User refines the product offer using the OMI framework (Offer, Mechanism, Interaction).
    *   *Input:* Pre-filled from Context + specific Offer details (Price, Format, Guarantee).
    *   *Output:* Sales copy/script.
3.  **Plan Content (Tab 3):** User generates a content map using the ASK framework.
    *   *Input:* Pre-filled Keywords/Persona + Platform selection.
    *   *Output:* A tabular or listed content calendar.
4.  **Review History (Tab 4):** User accesses past sessions to reuse prompts or refine previous generations.

## 4. Design System & UI Specifications

### 4.1. Color Palette
The interface uses a clean, "medical-grade" SaaS aesthetic.
*   **Primary Brand:** `#4D55FF` (Vibrant Blue) - Used for primary buttons, active states, and logo accents.
*   **Secondary/Accents:**
    *   `#93C5FD` (Light Blue) - Loading states, secondary buttons.
    *   `#10B981` (Emerald Green) - Success states, "Preview" mode.
    *   `#EF4444` (Red) - Errors, Logout, Delete.
*   **Neutrals (Slate):**
    *   Background: `Slate-50` (`#F8FAFC`)
    *   Surface (Cards): `White` (`#FFFFFF`)
    *   Text Primary: `Slate-900` (`#0F172A`)
    *   Text Secondary: `Slate-500` (`#64748B`)
    *   Borders: `Slate-200` (`#E2E8F0`)

### 4.2. Typography
*   **Font Family:** Sans-serif (Inter or system default).
*   **Hierarchy:**
    *   *Headings:* Bold/Black weight.
    *   *Labels:* Uppercase, tracked (`tracking-widest`), small size (`text-[10px]`), Bold.
    *   *Body:* Standard readability, `text-slate-700`.
    *   *Monospace:* Used for the Output Editor (`Menlo`, `Monaco`, `JetBrains Mono`).

### 4.3. UI Components
*   **Inputs:** Large touch targets, rounded corners (`rounded-xl` or `rounded-2xl`), subtle borders that ring blue on focus.
*   **Buttons:**
    *   *Primary:* Solid Blue, Uppercase, Tracking, Icon + Text.
    *   *Ghost/Icon:* Slate-400 hover to Slate-800/Blue.
    *   *Pills:* Used for selection (Tabs, Deliverables tags).
*   **Cards:** heavy rounding (`rounded-[2rem]` for main containers), soft shadows (`shadow-sm`, `shadow-xl`).
*   **Tooltips:** Question mark/Info icon that reveals context on hover.

## 5. Detailed Page Breakdown (For Recreation)

### 5.1. Login Screen (`Login.tsx`)
*   **Layout:** Centered card on a light gray background.
*   **Elements:**
    *   **Logo:** SVG Logo (Abstract "M" shape) in `#4D55FF`.
    *   **Title:** "META AGENTE STUDIO" (Black, Heavy).
    *   **Subtitle:** "CRIAÇÃO & EDUCAÇÃO INTELIGENTE" (Uppercased, Spaced).
    *   **Form:**
        *   Registration View: Name, Phone, Birth Date, Email, Password.
        *   Login View: Email, Password.
    *   **Visual cues:** Icons inside input fields (left-aligned).

### 5.2. Dashboard Header
*   **Layout:** Sticky top bar (`h-20`).
*   **Left:** Logo Icon + Title (Hidden on mobile).
*   **Center:** Navigation Pills.
    *   Active State: White bg, Blue text, Shadow.
    *   Inactive State: Transparent, Gray text.
    *   Items: "1. Contexto", "2. Oferta", "3. Editorial", Divider, "4. Histórico".
*   **Right:** User Profile (Name + "Membro Ativo" badge) + Logout Button.

### 5.3. The Workspace (Two-Column Grid)
Applicable to Tabs 1, 2, and 3.

#### **Left Column: Input Form**
*   **Header:** Icon (in a colored square) + Title + Subtitle (Italic quote).
*   **Fields:**
    *   *Text Inputs:* Standard.
    *   *Textareas:* Resizable, comfortable height.
    *   *Selects:* Standard dropdowns.
    *   *Tag Groups:* Buttons that toggle on/off (e.g., "Entradas Disponíveis", "Plataformas").
*   **Action Button:** Full width, large height, descriptive text (e.g., "GERAR INFRAESTRUTURA DO AGENTE").

#### **Right Column: Output Editor**
*   **Container:** Resembles a code editor or document viewer.
*   **Toolbar:**
    *   Title ("Prompt do Sistema").
    *   Actions: Copy (Clipboard icon), Preview/Edit Toggle (Eye/Pen icon).
    *   Stats: Word count, Char count, Token count (Pills).
*   **Content Area:**
    *   *Preview Mode:* Markdown rendering (Headers, Lists, Bold).
    *   *Edit Mode:* Monospace textarea for raw text manipulation.

### 5.4. Specific Tab Requirements

#### **Tab 1: CEMOR (Context)**
*   **Unique Inputs:**
    *   Objective (Dropdown: "Economizar tempo", etc.).
    *   Revision (Dropdown: "Semanal", etc.).
    *   Inputs (Multi-select tags: "Texto", "Áudio", "Imagem"...).
*   **Logic:** Output generated here is the "Master Prompt".

#### **Tab 2: Oferta (Offer)**
*   **Unique Inputs:**
    *   Timeframe (Dropdown: 7, 14, 21, 30 days).
    *   Format (Dropdown: Assinatura, etc.).
    *   Deliverables (Multi-select tags: "Mentoria", "E-books", etc.).

#### **Tab 3: Editorial (Content)**
*   **Unique Inputs:**
    *   Tone (Dropdown: Humor, Direto, etc.).
    *   Platforms (Multi-select tags: Instagram, LinkedIn, etc.).

#### **Tab 4: History**
*   **Layout:** List view of cards.
*   **Card Content:** Date/Time, Summary (Theme/Persona), Action buttons (Load, Favorite, Delete).

## 6. UX Micro-interactions
*   **Loading:** When generating, the button shows a spinner and text changes (e.g., "Minerando Ideias...").
*   **Copy Feedback:** Button turns green and says "Copiado" for 2 seconds.
*   **Tag Selection:** Visual toggle (Gray -> Blue background).
*   **Data Flow:** Completing Tab 1 automatically populates fields in Tab 2 and 3 to reduce friction.

## 7. Technical/Data Structure (Supabase)
*   **Table:** `meta_prompts`
    *   `id`: UUID
    *   `user_id`: UUID
    *   `cemor`: JSONB (Stores Tab 1 inputs)
    *   `offer`: JSONB (Stores Tab 2 inputs)
    *   `editorial`: JSONB (Stores Tab 3 inputs)
    *   `cemor_output`: Text
    *   `offer_output`: Text
    *   `editorial_output`: Text
    *   `is_favorite`: Boolean
    *   `timestamp`: BigInt
