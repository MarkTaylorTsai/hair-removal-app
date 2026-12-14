import axe from 'axe-core'
import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderRoute } from './test/renderRoute'

// Structural accessibility checks with axe-core. jsdom cannot compute colours,
// so contrast is checked by hand (see src/index.css) rather than here.
const run = async (container: HTMLElement) => {
  const results = await axe.run(container, {
    rules: { 'color-contrast': { enabled: false } },
  })
  return results.violations.map((violation) => `${violation.id}: ${violation.help}`)
}

describe.each([
  ['/', /歡迎來到/],
  ['/services', '除毛活動價目表'],
  ['/contact', '聯絡與預約'],
  ['/missing', '找不到這個頁面'],
] as const)('accessibility of %s', (path, heading) => {
  it('has no axe violations', async () => {
    const { container } = renderRoute(path)
    await screen.findByRole('heading', { level: 1, name: heading })
    expect(await run(container)).toEqual([])
  })
})
