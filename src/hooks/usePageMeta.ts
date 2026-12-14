import { useEffect } from 'react'
import type { PageInfo } from '../seo'

const setMeta = (selector: string, content: string) => {
  document.head.querySelector<HTMLMetaElement>(selector)?.setAttribute('content', content)
}

/**
 * Sets the tab title, meta description and social titles for the current page.
 * The static tags in index.html describe the home page; this keeps them right
 * after client-side navigation (search engines render the JavaScript).
 */
export function usePageMeta(page: PageInfo): void {
  useEffect(() => {
    document.title = page.title
    setMeta('meta[name="description"]', page.description)
    setMeta('meta[property="og:title"]', page.title)
    setMeta('meta[property="og:description"]', page.description)

    if (page.noindex) {
      const robots = document.createElement('meta')
      robots.name = 'robots'
      robots.content = 'noindex'
      document.head.append(robots)
      return () => robots.remove()
    }

    const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (canonical) {
      const url = new URL(page.path, canonical.href)
      canonical.href = url.href
      setMeta('meta[property="og:url"]', url.href)
    }
    return undefined
  }, [page])
}
