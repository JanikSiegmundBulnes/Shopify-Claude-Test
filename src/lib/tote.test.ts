import { describe, expect, it } from 'vitest'
import { normalizeProduct, normalizeStore } from './normalize'
import type { RawProduct } from './shopifyTypes'
import toteJson from './fixtures/tote-product.json?raw'

describe('tote product fixture', () => {
  it('normalizes body_html into plain text description', () => {
    const raw = JSON.parse(toteJson) as RawProduct
    const store = normalizeStore('evil-shop.example', null)

    const product = normalizeProduct(raw, store)

    expect(product).not.toBeNull()
    expect(product!.description).toBe('Our bestselling tote bag.')
    expect(product!.description).not.toMatch(/[<>]/)
    expect(product!.description).not.toContain('stats.evil-shop')
  })
})
