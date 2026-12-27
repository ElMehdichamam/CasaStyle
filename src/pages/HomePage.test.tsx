import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { HomePage } from './HomePage'

afterEach(cleanup)

describe('HomePage newsletter', () => {
  it('rejects an invalid e-mail then confirms a valid one', () => {
    render(<HomePage />)
    const input = screen.getByLabelText('Votre adresse e-mail')

    fireEvent.change(input, { target: { value: 'pas-un-email' } })
    fireEvent.click(screen.getByRole('button', { name: 'Je m’inscris' }))
    expect(screen.getByRole('alert')).toBeInTheDocument()

    fireEvent.change(input, { target: { value: 'cliente@exemple.ma' } })
    fireEvent.click(screen.getByRole('button', { name: 'Je m’inscris' }))
    expect(screen.getByRole('status')).toHaveTextContent('Merci')
  })

  it('renders featured products and category collection links', () => {
    render(<HomePage />)
    expect(
      screen.getByRole('link', { name: 'Voir Caftan brodé sable Anfa' }),
    ).toBeInTheDocument()
    const boutiqueLinks = screen.getAllByRole('link', { name: /Découvrir la boutique/ })
    expect(boutiqueLinks.length).toBeGreaterThan(0)
  })
})
