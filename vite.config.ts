/// <reference types="vitest/config" />
import { defineConfig, loadEnv, type HtmlTagDescriptor, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import {
  PAGES,
  absoluteUrl,
  buildLocalBusinessJsonLd,
  buildRobotsTxt,
  buildSitemapXml,
  normalizeSiteUrl,
  serializeJsonLd,
} from './src/seo.ts'
import { BRAND } from './src/data/site.ts'

// Adds Open Graph / Twitter tags, the canonical link and LocalBusiness JSON-LD
// to index.html, and emits robots.txt and sitemap.xml at build time.
// Set VITE_SITE_URL (e.g. https://www.example.com) to get absolute URLs,
// the canonical link and the sitemap.
function seoPlugin(siteUrl: string | undefined): Plugin {
  const home = PAGES.home
  const ogImage = siteUrl ? `${siteUrl}/og-image.jpg` : '/og-image.jpg'
  const meta = (attrs: Record<string, string>): HtmlTagDescriptor => ({
    tag: 'meta',
    attrs,
    injectTo: 'head',
  })

  return {
    name: 'raerae-seo',
    transformIndexHtml() {
      const tags: HtmlTagDescriptor[] = [
        meta({ property: 'og:type', content: 'website' }),
        meta({ property: 'og:locale', content: 'zh_TW' }),
        meta({ property: 'og:site_name', content: `${BRAND.name} ${BRAND.englishName}` }),
        meta({ property: 'og:title', content: home.title }),
        meta({ property: 'og:description', content: home.description }),
        meta({ property: 'og:image', content: ogImage }),
        meta({ property: 'og:image:width', content: '1200' }),
        meta({ property: 'og:image:height', content: '630' }),
        meta({ property: 'og:image:alt', content: `${BRAND.name} 形象橫幅` }),
        meta({ name: 'twitter:card', content: 'summary_large_image' }),
        {
          tag: 'script',
          attrs: { type: 'application/ld+json' },
          children: serializeJsonLd(buildLocalBusinessJsonLd(siteUrl)),
          injectTo: 'head',
        },
      ]
      if (siteUrl) {
        const url = absoluteUrl(siteUrl, home.path)
        tags.push(meta({ property: 'og:url', content: url }), {
          tag: 'link',
          attrs: { rel: 'canonical', href: url },
          injectTo: 'head',
        })
      }
      return tags
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: buildRobotsTxt(siteUrl) })
      if (siteUrl) {
        this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: buildSitemapXml(siteUrl) })
      }
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  const siteUrl = normalizeSiteUrl(env.VITE_SITE_URL)

  return {
    plugins: [react(), seoPlugin(siteUrl)],
    test: {
      environment: 'jsdom',
      setupFiles: ['./src/test/setup.ts'],
      css: false,
      coverage: {
        provider: 'v8',
        include: ['src/**/*.{ts,tsx}'],
        exclude: ['src/main.tsx', 'src/test/**', 'src/**/*.d.ts'],
      },
    },
  }
})
