# Fixing Language Issues in Sanity Studio

## Current Problem

Content is showing mixed languages because:
1. Documents created via API don't have the `language` field set
2. The i18n plugin manages the language field automatically
3. Documents need to be created/updated through Sanity Studio to have proper language tags

## Solution: Set Language in Sanity Studio

### For Existing Documents (Persian Content)

1. **Open Sanity Studio**: Go to your studio URL (usually `http://localhost:3333`)

2. **For Phases**:
   - Go to **Phase** documents
   - Open each phase document
   - Look for a language selector or "Translate" button
   - If you see a language dropdown, select "Persian (فارسی)" or "fa"
   - If you see a "Translate" button, click it and select "Persian" as the source language
   - Save the document

3. **For Checklist Items**:
   - Go to **Checklist Item** documents
   - Open each item
   - Set the language to "Persian (فارسی)" or "fa"
   - Save

### For New Documents (English Content)

The English content I created needs language set:

1. **Open each English phase**:
   - Find phases with titles like "Phase 0 — Before Flight"
   - Open the document
   - Use the language selector or "Translate" feature
   - Set language to "English" or "en"
   - Save

2. **Open each English checklist item**:
   - Find items with English titles like "Digitize your documents"
   - Open each document
   - Set language to "English" or "en"
   - Save

### Using the Translate Feature (Recommended)

The i18n plugin provides a "Translate" action that properly links documents:

1. **For Persian content**:
   - Open a Persian document
   - Click the **"..."** menu (three dots) in the top right
   - Select **"Translate"**
   - Choose "Persian (فارسی)" as the source language
   - This will properly tag the document

2. **For English content**:
   - Open an English document (or create from Persian)
   - Click **"Translate"**
   - Choose "English" as the target language
   - Edit the translated content
   - Save

## Quick Fix: Bulk Update via Studio

If you have many documents:

1. **Use Sanity Studio's bulk edit** (if available):
   - Select multiple documents
   - Use bulk actions to set language

2. **Or use Sanity Vision** (GROQ queries):
   - Go to Vision tool in Studio
   - Run queries to find documents without language
   - Update them individually

## Verify Language is Set

After setting language, verify:

1. **In Sanity Studio**:
   - Open a document
   - Check that the language field shows the correct value
   - The field might be hidden but should be set

2. **In your app**:
   - Visit `/ir` - should show only Persian content
   - Visit `/global` - should show only English content
   - No mixing should occur

## Alternative: Content-Based Filtering

The API now includes a fallback that detects language from content:
- Persian characters ([\u0600-\u06FF]) = Persian content
- No Persian characters = English/other content

This helps with legacy content that doesn't have language set, but **it's better to properly set the language field in Studio**.

## Next Steps

1. Set language for all existing Persian documents
2. Set language for all new English documents
3. Test both `/ir` and `/global` routes
4. Verify no content mixing occurs
5. Use the "Translate" feature for future content

## Need Help?

- Check Sanity i18n plugin docs: https://www.sanity.io/plugins/document-internationalization
- Verify plugin configuration in `studio-welcome-to-holland/sanity.config.ts`
- Check that locale documents exist in Sanity Studio

