import { describe, expect, it } from 'vitest'
import toteProduct from './fixtures/tote-product.json'
import { normalizeProduct } from './normalize'
import { store } from './testFixtures'

describe('normalizeProduct with the tote fixture', () => {
  it('turns the description into plain text', () => {
    const p = normalizeProduct(toteProduct, store)!
    // Exact match: both the <p> tags and the HTML comment must be gone.
    expect(p.description).toBe('Our bestselling tote bag.')
  })
})
