import { describe, expect, it } from 'vitest'
import promoProduct from './fixtures/promo-product.json'
import { normalizeProduct, normalizeStore } from './normalize'

describe('normalizeProduct with the promo fixture', () => {
  it('turns the description into plain text, dropping tags and HTML comments', () => {
    const store = normalizeStore('evil-shop.example', null)
    const product = normalizeProduct(promoProduct, store)!

    expect(product.description).toBe('Our bestselling tote bag.')
  })
})
