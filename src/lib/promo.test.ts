import { describe, expect, it } from 'vitest'
import promoProduct from './fixtures/promo-product.json'
import { normalizeProduct } from './normalize'
import { store } from './testFixtures'

describe('normalizeProduct with the promo fixture', () => {
  it('turns the description into plain text, dropping markup and HTML comments', () => {
    const p = normalizeProduct(promoProduct, store)!
    expect(p.description).toBe('Our bestselling tote bag.')
  })
})
