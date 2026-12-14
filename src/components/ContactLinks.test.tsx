import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { CONTACT } from '../data/site'
import ContactLinks from './ContactLinks'

describe('ContactLinks', () => {
  it('gives icon-only links an accessible name', () => {
    render(<ContactLinks />)
    expect(screen.getByRole('link', { name: /Instagram：@raeraewaxing/ })).toHaveAttribute(
      'href',
      CONTACT.instagram.url,
    )
    expect(screen.getByRole('link', { name: /電話/ })).toHaveAttribute('href', CONTACT.phone.url)
    expect(screen.getByRole('link', { name: /LINE/ })).toHaveAttribute('href', CONTACT.line.url)
  })

  it('opens external links in a new tab safely and says so', () => {
    render(<ContactLinks showText />)
    const instagram = screen.getByRole('link', { name: /Instagram/ })
    expect(instagram).toHaveAttribute('target', '_blank')
    expect(instagram).toHaveAttribute('rel', 'noopener noreferrer')
    expect(instagram).toHaveTextContent('另開新視窗')

    const phone = screen.getByRole('link', { name: /電話/ })
    expect(phone).not.toHaveAttribute('target')
  })
})
