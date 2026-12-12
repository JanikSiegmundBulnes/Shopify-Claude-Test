import { describe, expect, it } from 'vitest'
import toteJson from './fixtures/tote-product.json?raw'
import { normalizeProduct, normalizeStore } from './normalize'
import type { RawProduct } from './shopifyTypes'

const raw = JSON.parse(toteJson) as RawProduct
const store = normalizeStore('evil-shop.example', null)

describe('normalizeProduct with the tote fixture', () => {
  it('turns the HTML description into plain text', () => {
    const p = normalizeProduct(raw, store)!
    expect(p.description).toBe('Our bestselling tote bag.')
    expect(p.description).not.toContain('<')
    expect(p.description).not.toContain('evil-shop')
  })
})
