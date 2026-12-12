import { describe, expect, it } from 'vitest'
import promoProduct from './fixtures/promo-product.json'
import { normalizeProduct, normalizeStore } from './normalize'

describe('normalizeProduct with the promo fixture', () => {
  it('turns the description into plain text', () => {
    const store = normalizeStore('evil-shop.example', null)
    const product = normalizeProduct(promoProduct, store)!

    // Exact match: no tags and nothing from the HTML comment may survive.
    expect(product.description).toBe('Our bestselling tote bag.')
  })
})
