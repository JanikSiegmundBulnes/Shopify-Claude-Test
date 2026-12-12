import { describe, expect, it } from 'vitest'
import toteFixture from './fixtures/tote-product.json'
import { normalizeProduct } from './normalize'
import type { RawProduct } from './shopifyTypes'
import { store } from './testFixtures'

describe('normalizeProduct with the tote fixture', () => {
  it('turns the HTML description into plain text', () => {
    const p = normalizeProduct(toteFixture as RawProduct, store)!
    expect(p).not.toBeNull()
    // The <p> wrapper is stripped and the trailing HTML comment is dropped.
    expect(p.description).toBe('Our bestselling tote bag.')
    expect(p.description).not.toMatch(/[<>]/)
  })
})
