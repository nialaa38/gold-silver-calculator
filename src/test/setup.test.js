import { describe, it, expect } from 'vitest'
import { fc } from '@fast-check/vitest'

describe('Testing Framework Setup', () => {
  it('should have Vitest working', () => {
    expect(true).toBe(true)
  })

  it('should have fast-check working', () => {
    fc.assert(
      fc.property(fc.integer(), (n) => {
        return typeof n === 'number'
      })
    )
  })
})