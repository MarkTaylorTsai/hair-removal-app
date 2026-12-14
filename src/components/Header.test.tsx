import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import Header from './Header'

const renderHeader = (path = '/') =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Header />
    </MemoryRouter>,
  )

describe('Header', () => {
  it('opens and closes the mobile menu', async () => {
    const user = userEvent.setup()
    renderHeader()
    const toggle = screen.getByRole('button', { name: '開啟選單' })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')

    await user.click(toggle)
    expect(screen.getByRole('button', { name: '關閉選單' })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
    expect(document.getElementById('main-nav')).toHaveClass('show')

    await user.keyboard('{Escape}')
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
  })

  it('closes the menu after choosing a page', async () => {
    const user = userEvent.setup()
    renderHeader()
    await user.click(screen.getByRole('button', { name: '開啟選單' }))
    await user.click(screen.getByRole('link', { name: '服務價目' }))
    expect(document.getElementById('main-nav')).not.toHaveClass('show')
  })

  it('marks the current page link', () => {
    renderHeader('/contact')
    expect(screen.getByRole('link', { name: '聯絡預約' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('link', { name: '首頁' })).not.toHaveAttribute('aria-current')
  })
})
