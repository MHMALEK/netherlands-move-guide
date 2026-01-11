# Guide: Adding New Languages and Countries

This guide explains how to add new language and country combinations to your Netherlands Move Guide application.

## Overview

The application supports multiple locales through URL-based routing:
- `/ir` - Iranian/Persian (fa, IR)
- `/global` - Global/English (en, no country)
- `/fr` - French (fr, FR)
- Add more by following this guide

## Step 1: Add Locale Configuration

Edit `src/contexts/LocaleContext.jsx` and add your new locale to `LOCALE_CONFIG`:

```javascript
const LOCALE_CONFIG = {
  ir: { language: 'fa', country: 'IR', name: 'Iranian', direction: 'rtl' },
  global: { language: 'en', country: null, name: 'Global', direction: 'ltr' },
  fr: { language: 'fr', country: 'FR', name: 'France', direction: 'ltr' },
  // Add your new locale here:
  de: { language: 'de', country: 'DE', name: 'Germany', direction: 'ltr' },
  es: { language: 'es', country: 'ES', name: 'Spain', direction: 'ltr' },
}
```

**Parameters:**
- `language`: ISO 639-1 language code (e.g., 'en', 'fa', 'fr', 'de', 'es')
- `country`: ISO 3166-1 alpha-2 country code (e.g., 'IR', 'FR', 'DE') or `null` for global
- `name`: Display name for the locale
- `direction`: Text direction - 'ltr' (left-to-right) or 'rtl' (right-to-left)

## Step 2: Add Translations

Edit `src/utils/translations.js` and add translations for your new language:

```javascript
const translations = {
  fa: { /* existing Persian translations */ },
  en: { /* existing English translations */ },
  fr: { /* existing French translations */ },
  // Add your new language:
  de: {
    loading: 'Laden...',
    noChecklist: 'Keine Checkliste gefunden. Bitte erstellen Sie Checklistenelemente in Sanity Studio.',
    timeline: 'Zeitplan',
    timelineSubtitle: 'Verfolgen Sie Ihren Fortschritt auf der Einwanderungsreise',
    tasksToDo: 'Aufgaben zu erledigen',
    more: 'Mehr',
    less: 'Weniger',
    moreInfo: 'Weitere Informationen',
    ifYouDontDoThis: 'Was passiert, wenn Sie dies nicht tun:',
    tipForImmigrants: 'Spezieller Tipp für Einwanderer',
    back: 'Zurück',
    postNotFound: 'Beitrag nicht gefunden',
    backToHome: 'Zurück zur Startseite',
    country: 'Land',
    title: 'Leben in den Niederlanden',
    subtitle: 'Ihr Schritt-für-Schritt-Leitfaden zum Umzug und Beginn eines neuen Lebens',
    todoList: 'Aufgabenliste',
    overallProgress: 'Gesamtfortschritt',
    allTasksCompleted: '✅ Alle Aufgaben abgeschlossen',
    completed: 'abgeschlossen',
    importantTopics: 'Wichtige Themen',
    details: 'Details:',
    usefulLinks: 'Nützliche Links:',
    readMore: 'Mehr lesen',
    readLess: 'Weniger lesen',
  },
}
```

## Step 3: Create Locale in Sanity Studio

1. Open Sanity Studio
2. Go to **Locale** document type
3. Create a new locale document:
   - **Name**: Display name (e.g., "German", "Spanish")
   - **Language Tag**: ISO code (e.g., "de", "es")
   - **Text Direction**: LTR or RTL
   - **Default Locale**: Check if this should be the default

## Step 4: Create Country in Sanity Studio (if needed)

If your locale is country-specific:

1. Go to **Country** document type
2. Create a new country:
   - **Country Name**: Full name (e.g., "Germany")
   - **Country Code**: ISO code (e.g., "DE")
   - **Flag Emoji**: Optional flag emoji (e.g., "🇩🇪")

## Step 5: Create Content in Sanity Studio

### Creating Phases

1. Go to **Phase** document type
2. Click **Create new**
3. Fill in the phase details:
   - **Phase ID**: Unique identifier (e.g., "phase-0", "phase-1")
   - **Title**: Phase title in your language
   - **Main Text**: Short overview
   - **Order**: Display order (0, 1, 2, etc.)
   - **Background Color**: Tailwind class (e.g., "bg-yellow-50")
   - **Border Color**: Tailwind class (e.g., "border-yellow-500")
   - **Emoji**: Optional emoji
   - **Description**: Rich text description

4. **IMPORTANT**: The language field is managed by the i18n plugin. To set it:
   - Look for the language selector in the document (usually at the top)
   - Select your language (e.g., "German", "Spanish")
   - Or use the "Translate" action to create a translation

### Creating Checklist Items

1. Go to **Checklist Item** document type
2. Click **Create new**
3. Fill in the item details:
   - **Title**: Item title in your language
   - **Summary**: Brief summary
   - **Phase**: Select the phase (e.g., "phase-0")
   - **Order**: Order within phase
   - **Color**: Color theme
   - **Deadline**: Deadline description
   - **Warning**: What happens if not done
   - **Tip**: Special tip for immigrants
   - **Description**: Rich text description
   - **Countries**: (Optional) Select countries where this applies

4. **IMPORTANT**: Set the language:
   - Use the language selector or "Translate" action
   - Select your language

### Using the Translation Feature

The Sanity i18n plugin provides a "Translate" action:

1. Open an existing document (e.g., a Persian phase)
2. Click the **"..."** menu (three dots)
3. Select **"Translate"**
4. Choose your target language
5. This creates a new document linked to the original
6. Edit the translated content
7. The language field is automatically set

## Step 6: Test Your New Locale

1. Start your development server: `npm run dev`
2. Visit your new locale URL: `http://localhost:5173/de` (for German example)
3. Verify:
   - UI text is in the correct language
   - Content is displayed correctly
   - Text direction is correct (LTR/RTL)
   - Country filtering works (if applicable)

## Troubleshooting

### Content Not Showing

**Problem**: Content doesn't appear for your locale

**Solutions**:
1. Check that the language field is set in Sanity Studio
2. Verify the language code matches (e.g., "de" not "de-DE")
3. Check browser console for errors
4. Verify the locale is added to `LOCALE_CONFIG`

### Mixed Languages

**Problem**: You see content in multiple languages

**Solutions**:
1. Ensure all documents have the language field set
2. Use the "Translate" feature instead of creating new documents manually
3. Check that country filters are set correctly (if using country-specific content)

### Language Field Not Visible

**Problem**: Can't see or edit the language field

**Solutions**:
1. The language field is managed by the i18n plugin and is read-only
2. Use the language selector or "Translate" action instead
3. Check that the i18n plugin is properly configured in `sanity.config.ts`

## Example: Adding German (de)

1. **LocaleContext.jsx**: Already has `de` configured
2. **translations.js**: Add German translations (see Step 2)
3. **Sanity Studio**:
   - Create locale: Name="German", Tag="de", Direction="ltr"
   - Create country: Name="Germany", Code="DE"
   - Create phases with language="de"
   - Create checklist items with language="de" and country="DE"
4. **Test**: Visit `/de`

## Best Practices

1. **Always use the Translate feature** in Sanity Studio to maintain document relationships
2. **Set country filters** for country-specific content (e.g., visa requirements)
3. **Keep phase IDs consistent** across languages (e.g., "phase-0" in all languages)
4. **Test thoroughly** before deploying to production
5. **Document your changes** in this file for future reference

## Current Supported Locales

- **Persian (fa)**: `/ir` - For Iranian immigrants
- **English (en)**: `/global` - Global/International version
- **French (fr)**: `/fr` - For French immigrants

Add more by following the steps above!

