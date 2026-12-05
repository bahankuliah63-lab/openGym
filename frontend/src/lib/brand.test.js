import { describe, expect, it } from 'vitest'
import { APP_NAME, brandName } from './brand.js'
import { t } from './i18n-core.js'

describe('brandName', () => {
  it('swaps the name where it is read as a name', () => {
    expect(brandName('Made with openGym')).toBe(`Made with ${APP_NAME}`)
    expect(brandName("openGym's coach")).toBe(`${APP_NAME}'s coach`)
    expect(brandName('openGym dark')).toBe(`${APP_NAME} dark`)
    expect(brandName('Welcome to openGym.')).toBe(`Welcome to ${APP_NAME}.`)
  })
  it('leaves paths, files, URLs and other words alone', () => {
    expect(brandName('Saved in Documents/openGym.')).toBe('Saved in Documents/openGym.')
    expect(brandName('github.com/DuarteSantos8/openGym')).toBe('github.com/DuarteSantos8/openGym')
    expect(brandName('openGym-1.4.6.apk')).toBe('openGym-1.4.6.apk')
    expect(brandName('openGym.apk')).toBe('openGym.apk')
    expect(brandName('opengym.ch')).toBe('opengym.ch')
    expect(brandName('openGymX')).toBe('openGymX')
  })
  it('passes non-strings through', () => {
    expect(brandName(undefined)).toBe(undefined)
    expect(brandName(3)).toBe(3)
  })
  it('t() shows the name but never touches what the user typed', () => {
    expect(t('Made with openGym')).toBe(`Made with ${APP_NAME}`)
    expect(t('Hi {0}', 'openGym')).toBe('Hi openGym')
  })
})
