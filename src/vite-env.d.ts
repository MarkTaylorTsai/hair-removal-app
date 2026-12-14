/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Public site URL, e.g. https://www.example.com (used for canonical, Open Graph and sitemap). */
  readonly VITE_SITE_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
