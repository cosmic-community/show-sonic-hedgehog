# Show Sonic Hedgehog
![App Preview](https://imgix.cosmicjs.com/648f7140-eef0-11f1-97b9-f5c2b3a34b21-autopilot-photo-1462331940025-496dfbfc7564-1796285167178.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

An action-packed fan site that plays out speed battles scene by scene, in the style of a comic book. It is powered by [Cosmic](https://www.cosmicjs.com).

## Features
- A hero section for the featured battle, plus a grid of all battles
- A scene-by-scene battle viewer with a progress indicator and keyboard navigation
- A characters gallery with detail pages and battle history
- A comic-book and arcade design with speed lines and a blue, red and yellow palette
- Draft preview support, with all Cosmic requests made on the server
- A fully responsive layout written in strict TypeScript

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6b1122bbdb1273cebbd869f3&clone_repository=6b112436db1273cebbd86b26)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for: Show me Sonic The Hedgehog And Mario fighting  and Sonic turns super  then Mario uses the super star then they have the brawl to the death and Sonic does a large energy ball and throws it at Mario and Mario evaporates  and Sonic says “good fight buddy,you will be missed.”"

### Code Generation Prompt

> A fun, action-packed fan website for "Show Sonic Hedgehog" that presents speed battles scene by scene. Pages: 1) Homepage with a bold hero section featuring the featured battle and its cover image, plus a grid of all battles. 2) Battle detail page that plays out the battle scene by scene in order (like a story/comic viewer with next/previous navigation and a progress indicator), showing each scene's title, description, and images. 3) Characters page listing all characters with their details, and character detail pages. Use existing content types (battles, scenes, characters) from the bucket. Design: bright, energetic, comic-book/arcade aesthetic with fast motion feel (speed lines, bold typography, blue/red/yellow palette), fully responsive, smooth transitions. Use only images stored in the CMS; do not add official SEGA or Nintendo logos or artwork.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies
- [Next.js 16](https://nextjs.org) (App Router)
- React 19 and TypeScript
- Tailwind CSS
- [Cosmic](https://www.cosmicjs.com) and the [Cosmic docs](https://www.cosmicjs.com/docs)

## Getting Started

### Prerequisites
- [Bun](https://bun.sh)
- A Cosmic bucket containing the `characters`, `battles` and `scenes` object types

### Installation
```bash
bun install
bun run dev
```
Set `COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY` and `COSMIC_WRITE_KEY` in your environment, then open http://localhost:3000.

## Cosmic SDK Examples
```typescript
const { cosmic, previewToken } = await getCosmic()
const query = cosmic.objects
  .find({ type: 'scenes', 'metadata.battle': battleId })
  .props(['id', 'slug', 'title', 'metadata'])
  .depth(1)
const { objects } = previewToken ? await query.status('any') : await query
```

## Cosmic CMS Integration
- **Battles**: `arena`, `summary`, `combatants` (characters), `winner` (character), `cover_image`
- **Scenes**: `battle`, `scene_number`, `scene_type`, `characters_in_scene`, `action`, `dialogue`, `scene_image`
- **Characters**: `franchise`, `signature_color`, `power_up_form`, `signature_move`, `bio`, `portrait`

Scenes are queried by battle ID and sorted by `scene_number`, so the story always plays out in order.

## Deployment Options
- **Vercel**: Import the repository and add the Cosmic environment variables in the project settings.
- **Netlify**: Use the Next.js runtime and set the same environment variables.
<!-- README_END -->