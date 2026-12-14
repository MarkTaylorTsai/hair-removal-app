import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { PAGES } from './seo'
import { renderRoute } from './test/renderRoute'

describe('routes', () => {
  it('renders the home page with header and footer', async () => {
    renderRoute('/')
    expect(await screen.findByRole('heading', { level: 1, name: /歡迎來到/ })).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: '主要導覽' })).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toHaveTextContent('瑞瑞除毛所')
    expect(document.title).toBe(PAGES.home.title)
  })

  it('renders the price lists on /services', async () => {
    renderRoute('/services')
    expect(await screen.findByRole('heading', { level: 1, name: '除毛活動價目表' })).toBeVisible()
    expect(screen.getByRole('heading', { name: '女性除毛價目表' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: '男性除毛價目表' })).toBeInTheDocument()
    expect(document.title).toBe(PAGES.services.title)
  })

  it('renders the contact page', async () => {
    renderRoute('/contact')
    expect(await screen.findByRole('heading', { level: 1, name: '聯絡與預約' })).toBeVisible()
    expect(screen.getByRole('heading', { name: '服務據點' })).toBeInTheDocument()
    expect(document.title).toBe(PAGES.contact.title)
  })

  it('shows a 404 page that search engines skip', async () => {
    renderRoute('/no-such-page')
    expect(await screen.findByRole('heading', { level: 1, name: '找不到這個頁面' })).toBeVisible()
    expect(document.head.querySelector('meta[name="robots"]')).toHaveAttribute('content', 'noindex')
  })
})
