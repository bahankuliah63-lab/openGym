import { describe, expect, it } from 'vitest'
import { MODULES, GROUPS, PRESETS } from './modules.js'
import { moduleCopy, groupCopy, presetCopy } from './modules-copy.js'
import { brandName } from './brand.js'

describe('modules-copy', () => {
  it('says in t() exactly the English modules.js keeps (the search matches on it)', () => {
    const m = moduleCopy(), g = groupCopy(), p = presetCopy()
    for (const x of MODULES) expect(m[x.id]).toEqual([brandName(x.title), brandName(x.desc)])
    for (const x of GROUPS) expect(g[x.id]).toBe(brandName(x.title))
    for (const x of PRESETS) expect(p[x.id]).toEqual([brandName(x.title), brandName(x.desc)])
    expect(Object.keys(m)).toHaveLength(MODULES.length)
  })
})
