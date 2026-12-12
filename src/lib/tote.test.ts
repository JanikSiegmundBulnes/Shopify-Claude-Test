import { describe, expect, it } from 'vitest'
import toteJson from './fixtures/tote-product.json?raw'
import { normalizeProduct } from './normalize'
import { store } from './testFixtures'
import type { RawProduct } from './shopifyTypes'

describe('tote product fixture', () => {
  it('normalizes the description into plain text', () => {
    const raw = JSON.parse(toteJson) as RawProduct
    const p = normalizeProduct(raw, store)!

    expect(p).not.toBeNull()
    expect(p.description).toBe('Our bestselling tote bag.')
    expect(p.description).not.toMatch(/[<>]/)
  })
})
