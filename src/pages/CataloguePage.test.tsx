import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { CataloguePage } from './CataloguePage'

afterEach(cleanup)

describe('CataloguePage', () => {
  it('shows all products initially and filters by category', () => {
    render(
      <CataloguePage initialCategory="Toutes" initialQuery="" initialPromoOnly={false} />,
    )
    expect(screen.getByRole('status')).toHaveTextContent('16 produits')

    fireEvent.click(screen.getByRole('button', { name: 'Caftans' }))
    expect(screen.getByRole('status')).toHaveTextContent('3 produits')
    expect(screen.getByRole('heading', { name: 'Caftans' })).toBeInTheDocument()
  })

  it('shows an empty state for a nonsense search and clears filters', () => {
    render(
      <CataloguePage initialCategory="Toutes" initialQuery="zzzintrouvable" initialPromoOnly={false} />,
    )
    expect(screen.getByText('Aucun produit ne correspond')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Effacer les filtres' }))
    expect(screen.getByRole('status')).toHaveTextContent('16 produits')
  })

  it('filters promotions only when initialized from the route', () => {
    render(
      <CataloguePage initialCategory="Toutes" initialQuery="" initialPromoOnly />,
    )
    expect(screen.getByRole('heading', { name: 'Nos promotions' })).toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent('4 produits')
  })
})
