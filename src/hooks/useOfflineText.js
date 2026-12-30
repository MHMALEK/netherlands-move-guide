import { useEffect } from 'react'
import { fetchArticleBySlug, fetchArticles, fetchUsefulApps } from '../services/api'
import { loadSteps } from './useSettleInSteps'

const DAY_MS = 24 * 60 * 60 * 1000
const storageKey = (language) => `hometo.offline-text.v1.${language}`

function isFresh(language) {
  try {
    return Date.now() - Number(localStorage.getItem(storageKey(language))) < DAY_MS
  } catch {
    // Storage is blocked, and then there is no offline copy either.
    return true
  }
}

/** Resolves when requests pass through the service worker, which is what stores them. */
async function workerInCharge() {
  await navigator.serviceWorker.ready
  if (navigator.serviceWorker.controller) return
  await new Promise((resolve) => navigator.serviceWorker.addEventListener('controllerchange', resolve, { once: true }))
}

/** The same requests the pages make, so the worker has their answers before someone opens the page offline. */
async function storeText(language) {
  const [plan, apps, articles] = await Promise.all([
    loadSteps(language, null),
    fetchUsefulApps(language, null),
    fetchArticles(language),
  ])
  await Promise.all(articles.map((article) => fetchArticleBySlug(article.slug?.current ?? article.slug, language)))
  return Boolean(plan.steps && Object.keys(apps ?? {}).length)
}

/** Once a day, keeps the plan, the apps and the articles on the phone for when there is no internet. */
export function useOfflineText(language) {
  useEffect(() => {
    if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return
    if (!navigator.onLine || navigator.connection?.saveData || isFresh(language)) return
    workerInCharge()
      .then(() => storeText(language))
      .then((complete) => {
        if (complete) localStorage.setItem(storageKey(language), String(Date.now()))
      })
      .catch(() => {})
  }, [language])
}
