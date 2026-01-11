# Fixing Phase Selection in Sanity Studio

## Problem

When creating checklist items in Sanity Studio, you only see Persian phases in the dropdown, even when working on English content.

## Solution

The phase dropdown has been updated to show both Persian and English phase names. However, the phase IDs are normalized in the API to work with both language versions.

## How It Works

1. **Phase IDs**: Phases have language-specific IDs like `phase-0-fa` (Persian) and `phase-0-en` (English)
2. **Checklist Items**: Reference phases using the base ID like `phase-0` (without language suffix)
3. **API Normalization**: The API automatically normalizes phase IDs when fetching, so `phase-0-fa` and `phase-0-en` both map to `phase-0`

## When Creating Checklist Items

1. **Select Phase**: Choose from the dropdown - you'll see both languages:
   - `Phase 0 - Before Flight / قبل از پرواز`
   - `Phase 1 - Days 1 to 7 / روز 1 تا 7`
   - etc.

2. **The Value**: The value stored is just `phase-0`, `phase-1`, etc. (without language suffix)

3. **Language**: The language field is automatically set by the i18n plugin based on which language you're editing

## Important Notes

- **Phase IDs must be consistent**: When creating phases, use the format `phase-0`, `phase-1`, etc. for the base ID
- **Language suffix is added automatically**: The i18n plugin may add `-fa` or `-en` suffix, but the API handles this
- **Checklist items work with base IDs**: Always use `phase-0`, not `phase-0-fa` or `phase-0-en` in checklist items

## If You Still See Only Persian Phases

1. **Check your language context**: Make sure you're editing in the correct language workspace
2. **Refresh Sanity Studio**: Sometimes the schema needs to reload
3. **Check phase IDs**: Ensure phases have the correct base ID format (`phase-0`, not `phase-0-fa`)

## Future Improvement

For a better experience, we could:
- Make the phase field a reference to Phase documents (instead of a string dropdown)
- This would automatically filter phases by language
- But requires schema changes and migration

For now, the dropdown shows both languages and the API normalizes the IDs correctly.

