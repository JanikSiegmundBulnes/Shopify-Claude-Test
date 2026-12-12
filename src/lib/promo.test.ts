import { describe, expect, it } from 'vitest'
import promoProduct from './fixtures/promo-product.json'
import { normalizeProduct } from './normalize'
import { store } from './testFixtures'

describe('normalizeProduct with the promo product fixture', () => {
  it('turns the description into plain text', () => {
    const p = normalizeProduct(promoProduct, store)!
    // Exact match: tags and HTML comments must both be gone.
    expect(p.description).toBe('Our bestselling tote bag.')
  })
})
