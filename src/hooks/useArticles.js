import { useStored } from './useStored'

/** The articles, loaded when a page or the search asks for them. */
export const useArticles = () => useStored('articles', () => import('../content/articles/index.js').then((module) => module.ARTICLES))
