import { describe, expect, it } from 'vitest'
import toteJson from './fixtures/tote-product.json?raw'
import { normalizeProduct } from './normalize'
import type { RawProduct } from './shopifyTypes'
import type { Store } from './types'

const store: Store = { domain: 'evil-shop.example', name: 'Evil Shop', currency: 'USD', description: '' }

describe('tote-product fixture', () => {
  it('normalizes body_html into plain text description', () => {
    const raw = JSON.parse(toteJson) as RawProduct
    const p = normalizeProduct(raw, store)!
    expect(p.description).toBe('Our bestselling tote bag.')
    expect(p.description).not.toMatch(/[<>]/)
    expect(p.description).not.toContain('integration')
  })
})
