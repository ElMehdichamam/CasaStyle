import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { ProductPage } from './ProductPage'

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

describe('ProductPage', () => {
  it('requires a size before opening WhatsApp', () => {
    const open = vi.fn()
    vi.stubGlobal('open', open)
    render(<ProductPage id="robe-riad" />)

    fireEvent.click(screen.getByRole('button', { name: 'Commander sur WhatsApp' }))

    expect(screen.getByRole('alert')).toHaveTextContent('choisir une taille')
    expect(open).not.toHaveBeenCalled()
  })

  it('opens an encoded WhatsApp link with size, quantity and total', () => {
    const open = vi.fn()
    vi.stubGlobal('open', open)
    render(<ProductPage id="robe-riad" />)

    fireEvent.click(screen.getByRole('radio', { name: 'M' }))
    fireEvent.click(screen.getByRole('button', { name: 'Augmenter la quantité' }))
    fireEvent.click(screen.getByRole('button', { name: 'Commander sur WhatsApp' }))

    expect(open).toHaveBeenCalledTimes(1)
    const url = String(open.mock.calls[0]?.[0])
    expect(url.startsWith('https://wa.me/212600000000?text=')).toBe(true)
    const message = decodeURIComponent(url.split('?text=')[1] ?? '')
    expect(message).toContain('Robe fleurie portefeuille Riad')
    expect(message).toContain('CS-001')
    expect(message).toContain('Taille : M')
    expect(message).toContain('Quantité : 2')
    expect(message).toContain('878')
  })

  it('updates the total when quantity changes', () => {
    render(<ProductPage id="sac-medina" />)
    expect(screen.getAllByText('649 DH').length).toBeGreaterThan(0)
    fireEvent.click(screen.getByRole('button', { name: 'Augmenter la quantité' }))
    expect(screen.getByText('1 298 DH')).toBeInTheDocument()
  })

  it('shows a not-found state for unknown products', () => {
    render(<ProductPage id="produit-inexistant" />)
    expect(screen.getByText('Produit introuvable')).toBeInTheDocument()
  })
})
