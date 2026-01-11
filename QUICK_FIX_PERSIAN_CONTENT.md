# Quick Fix: Set Language for Persian Checklist Items

## Problem

The Persian checklist items don't have the `language` field set, so they don't show up in `/ir` route.

## Solution

You need to set the language field in Sanity Studio for each Persian checklist item.

## Steps

1. **Open Sanity Studio** (usually `http://localhost:3333`)

2. **Go to Checklist Item documents**

3. **For each Persian item** (items with Persian text in title):
   - Open the document
   - Look for the language selector (usually at the top, managed by i18n plugin)
   - OR use the "Translate" action:
     - Click the "..." menu (three dots)
     - Select "Translate"
     - Choose "Persian (فارسی)" as the source language
   - Save the document

4. **Alternative: Bulk Update** (if available in your Studio):
   - Select multiple Persian checklist items
   - Use bulk actions to set language to "fa"

## Items That Need Language Set

Based on the query, these Persian items need `language = "fa"`:
- "ثبت در Gemeente (BSN)" - phase-1
- "پول اولیه تأمین شده؟" - phase-0
- "منبع پول اضطراری فعال است؟" - phase-2
- "سیم‌کارت هلندی" - phase-1
- "حساب بانکی NL باز شد" - phase-3
- "بیمه درمانی" - phase-4
- "انتظار شوک فرهنگی را داری" - phase-6
- And any others with Persian text

## After Setting Language

Once you set `language = "fa"` for all Persian items:
- They will appear in `/ir` route
- They will be filtered correctly
- No fallback logic needed

## Note

The language field is managed by the i18n plugin, so you can't set it directly via API. You must use Sanity Studio's interface.

