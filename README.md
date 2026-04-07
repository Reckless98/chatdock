# ChatDock

ChatDock is a self-hosted chatbot builder for teams that want a clean website widget without buying a bloated support suite. I built it because most chatbot tools keep charging more while trying to become an inbox, CRM, campaign tool, and help desk at the same time.

Tech stack: Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui-style components, Framer Motion, next-themes, Lucide icons, Vitest.

## What it includes

- Landing page with a working rule-based widget fixed in the corner
- Visual flow builder with draggable nodes and live preview
- Bot dashboard with status toggles, quick stats, and analytics links
- Per-bot analytics for conversations, response times, and popular paths
- Widget customizer with shared localStorage-backed state
- Embed generator for script tags, React usage, and API references
- Settings panel for AI backends, webhooks, and handoff routing
- Pricing and docs routes so the product feels complete end to end

## Routes

- `/`
- `/builder`
- `/builder/[botId]`
- `/bots`
- `/bots/[botId]/analytics`
- `/customize`
- `/embed`
- `/settings`
- `/pricing`
- `/docs`

## Data model

- Four sample bots: support, lead capture, FAQ, and onboarding
- Local persistence for flows, widget appearance, and settings
- Rule-based runtime that can later point at OpenAI or a custom API

## Dev setup

1. `npm install`
2. `npm run dev`
3. `npm test`
4. `npm run build`

## Verification

- `npm run lint`
- `npm test`
- `npm run build`

## Project notes

- State lives in localStorage, so the sample product works without a database
- The builder derives flow connections from node config instead of keeping a second edge store
- The landing widget, builder preview, customizer, and embed screen all read the same widget config
- Dynamic route metadata is generated per sample bot
- CI runs install, lint, test, and build on every push and pull request

## License

MIT
