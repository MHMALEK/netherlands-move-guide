# Locale Setup Guide

This guide explains how the multi-locale system works and how to test it with dummy content.

## URL Structure

The app supports locale-based routing:

- `/ir` - Iranian/Persian version (fa language, IR country)
- `/global` - Global/English version (en language, no country filter)
- `/fr` - French version (fr language, FR country)
- `/` - Redirects to `/ir` by default

## How It Works

1. **Locale Context** (`src/contexts/LocaleContext.jsx`)
   - Extracts locale from URL parameter
   - Maps locale codes to language and country
   - Sets document direction (RTL/LTR) automatically

2. **API Calls** (`src/services/api.js`)
   - All API functions accept `language` and optional `country` parameters
   - Filters Sanity content by language and country
   - Falls back gracefully if no content found

3. **Translations** (`src/utils/translations.js`)
   - UI strings are translated for fa, en, and fr
   - Easy to add more languages

## Testing with Dummy Content

### In Sanity Studio

To test the system, create content in Sanity with the following structure:

#### 1. Create Phases

Create `phase` documents with:
- `id`: e.g., "phase-0", "phase-1"
- `title`: Phase title in the target language
- `language`: Set to "fa", "en", or "fr" (or uppercase)
- `order`: Number for ordering
- Other fields as needed

Example for `/ir`:
```
id: phase-0
title: Phase 0 — قبل از پرواز
language: fa
order: 0
```

Example for `/global`:
```
id: phase-0
title: Phase 0 — Before Flight
language: en
order: 0
```

#### 2. Create Checklist Items

Create `checklistItem` documents with:
- `title`: Item title in target language
- `language`: Set to "fa", "en", or "fr"
- `phase`: Reference to phase id (e.g., "phase-0")
- `countries`: (Optional) Array of country references
  - For `/ir`: Add country with code "IR"
  - For `/global`: Leave empty or don't set
  - For `/fr`: Add country with code "FR"
- `order`: Number for ordering within phase

Example for `/ir`:
```
title: مدارک را دیجیتال کن
language: fa
phase: phase-0
countries: [IR country reference]
order: 0
```

Example for `/global`:
```
title: Digitize your documents
language: en
phase: phase-0
countries: [] (empty or not set)
order: 0
```

#### 3. Create Posts (Optional)

Create `post` documents with:
- `slug`: URL-friendly slug
- `title`: Post title in target language
- `language`: Set to "fa", "en", or "fr"
- `countries`: (Optional) Array of country references
- `content`: Post content

### Quick Test Setup

1. **For `/ir` route:**
   - Create at least 1 phase with `language: "fa"` and `id: "phase-0"`
   - Create at least 1 checklistItem with `language: "fa"` and `phase: "phase-0"`
   - Optionally add country reference with code "IR"

2. **For `/global` route:**
   - Create at least 1 phase with `language: "en"` and `id: "phase-0"`
   - Create at least 1 checklistItem with `language: "en"` and `phase: "phase-0"`
   - Don't set countries field (or leave empty)

3. **For `/fr` route:**
   - Create at least 1 phase with `language: "fr"` and `id: "phase-0"`
   - Create at least 1 checklistItem with `language: "fr"` and `phase: "phase-0"`
   - Optionally add country reference with code "FR"

## Adding New Locales

To add a new locale (e.g., German):

1. **Update `src/contexts/LocaleContext.jsx`:**
```javascript
const LOCALE_CONFIG = {
  // ... existing locales
  de: { language: 'de', country: 'DE', name: 'Germany', direction: 'ltr' },
}
```

2. **Add translations in `src/utils/translations.js`:**
```javascript
de: {
  loading: 'Laden...',
  // ... add all translation keys
}
```

3. **Create content in Sanity** with `language: "de"` and country code "DE"

4. **Access via URL:** `/de`

## Notes

- The system automatically sets text direction (RTL for Persian, LTR for others)
- If no content is found for a locale, it will show an empty state with a helpful message
- Country filtering is optional - if not set, content will show for all countries
- The `ImportantTopics` component currently has hardcoded Persian content - this can be moved to Sanity in the future

