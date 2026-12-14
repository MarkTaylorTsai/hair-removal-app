import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { PRICE_LISTS } from '../data/site'
import PriceTable from './PriceTable'

describe('PriceTable', () => {
  it.each(PRICE_LISTS)('shows every item of $title with its price', (list) => {
    render(<PriceTable list={list} />)
    expect(screen.getByRole('heading', { name: list.title })).toBeInTheDocument()

    const [mainTable, addOnTable] = screen.getAllByRole('table')
    // One header row plus one row per item.
    expect(within(mainTable!).getAllByRole('row')).toHaveLength(list.items.length + 1)
    expect(within(addOnTable!).getAllByRole('row')).toHaveLength(list.addOns.length)

    const first = list.items[0]!
    const row = within(mainTable!).getByRole('row', { name: new RegExp(first.name) })
    expect(row).toHaveTextContent(`NT$${first.price.toLocaleString('en-US')}`)
  })
})
