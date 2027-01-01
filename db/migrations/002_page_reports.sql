-- "Is something wrong on this page?" What a visitor tells us about a page. Nothing here says who it was: no account,
-- no address, no browser. Rows older than a year are removed when a new one comes in (src/server/pageReportStore.js).

create table page_reports (
  -- Made in the browser. The same form sent twice is one report.
  id text primary key check (id ~ '^[a-f0-9]{32}$'),
  sent_at timestamptz not null default now(),
  page text not null check (length(page) between 1 and 200),
  language text not null check (language in ('en', 'fa')),
  kind text not null check (kind in ('facts', 'link', 'language', 'other')),
  details text not null check (length(details) <= 1000),
  -- Filled in once someone has looked at it.
  handled_at timestamptz
);

create index page_reports_sent_at on page_reports (sent_at);
