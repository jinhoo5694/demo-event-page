# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Next.js 15 landing page for a travel event targeting people in their 20s-30s. The page is a single-page application with multiple sections showcasing travel packages, benefits, customer reviews, FAQs, and a booking form. The project is written in Korean and uses TypeScript with Tailwind CSS.

## Development Commands

```bash
# Install dependencies
npm install

# Development server (runs on http://localhost:3000)
npm run dev

# Production build
npm run build

# Production server (after build)
npm start

# Lint
npm run lint
```

## Architecture

### Project Structure

- `/app` - Next.js App Router with [layout.tsx](app/layout.tsx) and [page.tsx](app/page.tsx)
- `/components` - Reusable UI components (Button, Card, Badge, Input, Modal, etc.)
- `/sections` - Page section components (HeroSection, PackagesSection, BenefitsSection, ReviewsSection, FAQSection, BookingFormSection)
- `/data` - Static data files with TypeScript types (travelPackages.ts, faqs.ts, reviews.ts, types.ts)
- `/hooks` - Custom React hooks (useCountdown.tsx)
- `/public` - Static assets (images, fonts)

### Key Architecture Patterns

**Single-Page Composition**: The main [page.tsx](app/page.tsx) imports and composes all section components in a specific order. Each section is a self-contained component managing its own state.

**Data Layer**: Static data is separated into `/data` directory with TypeScript interfaces in [types.ts](data/types.ts). Key types include:
- `TravelPackage` - Core travel product data structure with region, type, pricing, ratings
- Filter types (`RegionFilter`, `TypeFilter`, `SortOption`) for the packages section
- Data files (`travelPackages.ts`, `faqs.ts`, `reviews.ts`) export arrays of typed data

**State Management**: Uses React hooks (useState, useMemo, useEffect) for local component state. No global state management library. The PackagesSection uses useMemo to optimize filtering/sorting of travel packages.

**Styling System**:
- Tailwind CSS with custom theme in [tailwind.config.ts](tailwind.config.ts)
- Custom color palette: `primary` (teal #009e9e) and `secondary` (orange #ff9800)
- Custom animations defined in theme: `fade-in`, `slide-up`, `scale-in`
- Font: Inter from Google Fonts (Pretendard was planned but not implemented)

**Image Handling**: Next.js Image component with remote patterns configured in [next.config.ts](next.config.ts) for Unsplash, Pravatar, and Placehold.co. WebP format enabled.

**Form Validation**: Client-side validation in BookingFormSection with regex patterns for email and phone numbers. Real-time error messages with auto-clearing on input.

**Component Composition**: Atomic design approach with small reusable components (Button, Badge, Card) composed into larger section components.

## Important Notes

- **Korean Language**: All content, comments, and user-facing text is in Korean. Maintain this when making changes.
- **No Backend**: This is a static frontend demo. Form submissions are simulated with setTimeout. No actual API calls.
- **External Images**: Uses Unsplash for travel images and Pravatar for user avatars. These are placeholder images for demo purposes.
- **Font Configuration**: layout.tsx uses Inter font from Google Fonts, though Tailwind config references Pretendard (which is not actually loaded).
- **SEO**: Metadata configured in [layout.tsx](app/layout.tsx) with Open Graph and Twitter Card tags.
- **Responsive**: Mobile-first design with breakpoints at 768px (tablet) and 1024px (desktop).

## Key Features

- **Countdown Timer**: Custom [useCountdown](hooks/useCountdown.tsx) hook with real-time updates
- **Travel Package Filtering**: Region, type, and price filtering with sorting options
- **Review Carousel**: Auto-sliding carousel with pause on hover and navigation controls
- **FAQ Accordion**: Expandable/collapsible FAQ items with smooth animations
- **Booking Form**: Multi-field form with validation and loading states
- **Animations**: Tailwind-based animations (fadeIn, slideUp, scaleIn) with sequential delays

## Reference Documents

- [PRD.md](PRD.md) - Detailed product requirements in Korean (features, design guidelines, user flow)
- [task.md](task.md) - Development checklist tracking implementation progress
- [README.md](README.md) - Basic setup and project structure documentation
