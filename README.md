# DS AI Assistant

A Storybook addon that adds an AI-powered panel to a design system. Ask questions about your components directly from Storybook — the assistant answers using your own documentation via RAG.

## How it works

1. A Node.js/Express server reads your component docs (`src/docs/components.md`), indexes them with LlamaIndex, and exposes a `/api/ask` endpoint.
2. A custom Storybook panel sends questions to the server and displays the answers.
3. The server uses Groq as the LLM and HuggingFace embeddings (local) — no paid API required.

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Add your Groq API key

Create a `.env` file in the project root:

```
GROQ_API_KEY=your_key_here
```

Get a free key at [console.groq.com](https://console.groq.com).

### 3. Start the AI server

The server is deployed on Render at:

```
https://storybook-ai-assistant-panel.onrender.com
```

To run it locally instead:

```bash
node src/addon/server.js
```

The local server runs on `http://localhost:3101` and builds the index from `src/docs/components.md` on startup.

### 4. Start Storybook

In a separate terminal:

```bash
npm run storybook
```

Storybook runs on `http://localhost:6006`. Open any story and find the **🤖 AI Assistant** tab in the addons panel at the bottom.

## Finding the AI Assistant panel

The assistant lives in Storybook's **addons panel**, alongside tabs like *Controls*, *Actions* and *Accessibility*.

1. Open Storybook (locally at `http://localhost:6006`, or the deployed GitHub Pages build).
2. In the left sidebar, select a **story** (e.g. *Button → Primary*). The panel only appears on story pages, not on *Docs* pages.
3. Look at the addons panel below the canvas and click the **🤖 AI Assistant** tab.
4. Type a question, or click one of the suggested prompts, and press **Enter** (**Shift + Enter** adds a new line).

Can't see it?

- **Addons panel hidden** — press **⌥ A** (Alt + A on Windows/Linux) to toggle it, or use the **⋯** menu next to the Storybook logo → *Show addons panel*.
- **Panel on the right instead of the bottom** — press **⌥ D** (Alt + D) to switch its orientation; the tab is still there.
- **Tab not listed** — it may be collapsed into the overflow; widen the panel or scroll the tab bar.
- **"Could not reach the server"** — the AI server isn't running or the Render instance is waking up from sleep. Wait a few seconds and try again, or start the server locally (see step 3).

The assistant uses the current story's `componentName` parameter to know which component you're looking at, so make sure each stories file sets it:

```ts
const meta = {
  title: "Example/Button",
  component: Button,
  parameters: {
    componentName: "Button",
  },
};
```

## Requirements

- Node.js 20 or higher
- A free Groq API key

## Project structure

```
src/
  addon/
    server.js          # Express server with RAG pipeline
    panelUI/
      Panel.jsx        # Storybook panel UI
      panel.styles.js  # Panel styles
  docs/
    components.md      # Component documentation (used for RAG)
  stories/             # Storybook stories and components
.storybook/
  main.ts              # Storybook config
  manager.tsx          # Registers the AI Assistant addon panel
```

## Adding documentation

Edit `src/docs/components.md` to document your components. The AI assistant only answers based on this file — keep it detailed and accurate for best results. Restart the server after making changes.
