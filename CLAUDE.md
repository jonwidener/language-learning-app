# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- **Dev server:** `npm run dev`
- **Build:** `npm run build` (runs `tsc -b && vite build`)
- **Lint:** `npm run lint`
- **Preview production build:** `npm run preview`

No test framework is configured.

## Architecture

Mandarin Chinese learning app built with React 18, TypeScript, Vite, and Tailwind CSS v4. Uses `@` path alias mapping to `./src`.

### Data & Storage

- **Curriculum data** is static TypeScript in `src/data/`. Stages (`src/data/stages.ts`) contain lesson IDs; lessons are in `src/data/lessons/stage{N}/`. Each lesson exports vocabulary, grammar points, and exercise sets. Only Stage 1 (3 lessons) has content so far.
- **Persistence** uses two mechanisms:
  - **Dexie (IndexedDB)** via `src/lib/storage/db.ts` for SRS cards, review history, and lesson scores
  - **localStorage** for user settings (`mandarin-app-settings`), progress (`mandarin-app-progress`), and onboarding state (`mandarin-app-onboarding-complete`)

### SRS System

SM-2 spaced repetition algorithm in `src/lib/srs/sm2.ts`. Review grades are 1 (Again), 3 (Hard), 4 (Good), 5 (Easy) — grade 2 is intentionally skipped. The SRS queue logic is in `src/lib/srs/queue.ts`, and the `useSRS` hook (`src/hooks/useSRS.ts`) provides the React interface.

### State Management

Two React contexts wrap the app (both in `src/context/`):
- `SettingsProvider` — theme (light/dark/system), daily review goal, pinyin display preferences
- `ProgressProvider` — completed lessons, streak tracking, lesson scores

### Exercise Types

Discriminated union in `src/types/exercise.ts` with five types: `multiple-choice`, `tone-identification`, `character-pinyin-match`, `fill-in-blank`, `translation`. Each has a corresponding component in `src/components/exercises/`.

### Routing

React Router v7 with routes defined in `src/App.tsx`. All routes render inside `AppLayout`. Onboarding screen gates the app before routes are mounted.

### Chinese Text Utilities

`src/utils/tone.ts` and `src/utils/pinyin.ts` handle tone number extraction and pinyin parsing. `src/components/chinese/ToneColorizer.tsx` applies per-tone colors to pinyin display.

## Adding New Lessons

1. Create `src/data/lessons/stage{N}/lesson{M}.ts` exporting: lesson metadata, vocabulary array, grammar array, and exercise set
2. Re-export from `src/data/lessons/stage{N}/index.ts`
3. Import and add to aggregated arrays in `src/data/lessons/index.ts`
4. Add the lesson ID to the stage's `lessonIds` array in `src/data/stages.ts`
