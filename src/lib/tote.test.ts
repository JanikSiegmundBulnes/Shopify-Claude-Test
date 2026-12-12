import { describe, expect, it } from 'vitest'
import toteProduct from './fixtures/tote-product.json'
import { normalizeProduct } from './normalize'
import { store } from './testFixtures'

describe('normalizeProduct with the tote fixture', () => {
  it('turns the description into plain text', () => {
    const product = normalizeProduct(toteProduct, store)!
    // Exact match: no tags, and nothing from the HTML comment in body_html.
    expect(product.description).toBe('Our bestselling tote bag.')
  })
})
