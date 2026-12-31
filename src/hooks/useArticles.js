import { useStored } from './useStored'

const load = () => import('../content/articles/index.js').then((module) => module.ARTICLES)

/** The articles, loaded when a page or the search asks for them. In a page from the build they can be `outline`s at first. */
export const useArticles = () => useStored('articles', load)

export const useArticle = (slug) => useStored(`article.${slug}`, async () => (await load()).find((article) => article.slug === slug) ?? null)

/** What the list and the search need of an article, so the build does not put every full text in a page. */
export const outline = ({ slug, title, summary, also, sections }) => ({ slug, title, summary, also, sections: sections.map((section) => ({ title: section.title })) })
