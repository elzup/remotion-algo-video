# CLAUDE.md

## .cursor/rules/

./cursor/rules/\*.md を参照してください。

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Remotion project for creating a 10-minute number display video. Displays 600 unique random numbers (1-10000) in ascending order, one per second.

## Common Development Commands

```bash
# Preview video in browser
npm run dev

# Render final video
npm run build

# Install dependencies
npm install
```

## Project Structure

- `src/Root.tsx` - Remotion composition configuration
- `src/NumberDisplay.tsx` - Main number display component
- `src/index.ts` - Entry point
- `remotion.config.ts` - Remotion configuration
- `tsconfig.json` - TypeScript configuration

## Video Specifications

- **Duration**: 10 minutes (600 seconds)
- **Frame Rate**: 30fps (18,000 total frames)
- **Resolution**: 1920x1080 Full HD
- **Display Logic**: One number per second (30 frames per number)
- **Numbers**: 600 unique sorted random numbers from 1-10000

## Key Implementation Details

### Number Generation

- Uses `Set` to ensure uniqueness
- Generates sparse random numbers in 1-10000 range
- Pre-sorted in ascending order using `Array.sort()`

### Timing Logic

- Frame-based calculation: `Math.floor(frame / fps)` determines current number index
- `useMemo` ensures consistent number set across re-renders

### Component Props

- `totalNumbers: 600` - Total count of numbers to display
- `maxValue: 10000` - Maximum value for random number generation

## VS Code Configuration

The project includes VS Code settings (`.vscode/settings.json`) with custom bracket highlighting and color theme preferences.
