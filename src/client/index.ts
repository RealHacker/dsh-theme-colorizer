/**
 * Browser half of the theme-colorizer plugin. Provides:
 * 1. A `ctx.theme.overrideTokens()` layer that applies the selected color
 *    theme's `--dsw-alias-*` overrides on top of the active base palette.
 * 2. A settings General section row for the user to pick a color theme.
 *
 * The color theme is independent of the light/dark/system preference: the user
 * picks a base palette through the built-in Appearance row, and a color theme
 * through this row. Both layers compose through the theme service's override
 * stacking.
 */
import type { BoundActions } from '@deepseek-ai/dsh-client-ui-slots'
import type { ClientContext } from '@deepseek-ai/dsh-client-runtime/client'
// Type-only: the ctx.theme Context merge so we can read the theme service.
import type {} from '@deepseek-ai/dsh-client-ui-theme/client'
// Type-only: pulls the settings scope Context merge (ctx.settingsScope).
import type {} from '@deepseek-ai/dsh-client-ui-settings/client'
// Type-only: pulls the locale plugin's Context merge (ctx.locale).
import type {} from '@deepseek-ai/dsh-client-locale/client'
import type { ThemeColorRowInjected } from './ThemeColorRow.tsx'
import { ThemeColorRow } from './ThemeColorRow.tsx'
import { createThemeColorizerStore } from './settings-store.ts'
import { COLOR_THEMES } from './color-themes.ts'
import { en, zh, type ThemeColorizerKey } from './locales.ts'
import {
  COLOR_THEME_NAMESPACE, DEFAULT_COLOR_THEME, isColorThemeId,
  type ColorThemeId, type ColorThemeSettings,
} from '../theme-color-settings.ts'

export type { ThemeColorRowComponentProps, ThemeColorRowInjected } from './ThemeColorRow.tsx'
export type { ColorTheme } from './color-themes.ts'
export type { ColorThemeId, ColorThemeSettings } from '../theme-color-settings.ts'

/** Namespace owning this feature's settings-row copy. */
const SETTINGS_NS = 'settings.theme-colorizer'

declare module '@deepseek-ai/dsh-client-ui-slots' {
  interface LocaleNamespaceMap {
    /** The Color Theme settings row's copy. */
    'settings.theme-colorizer': ThemeColorizerKey
  }
}

/** Required services. `theme` is injected so `ctx.theme` is guaranteed by apply time. */
export const inject = ['slots', 'locale', 'connection', 'remote', 'settingsScope', 'theme']

/**
 * Client plugin body: apply the stored color theme as an override layer and
 * register the feature-owned Color Theme preference row into the General
 * section's item slot.
 * @param ctx - client cordis context.
 */
export function apply(ctx: ClientContext): void {
  const host = ctx.settingsScope.bind<ColorThemeSettings>({ namespace: COLOR_THEME_NAMESPACE })

  ctx.effect(() => ctx.locale.register(SETTINGS_NS, { zh, en }), 'theme-colorizer: settings row dictionaries')

  // Keep the active override layer handle so we can swap it on theme change.
  let overrideDisposer: (() => void) | undefined

  /** Apply the token overrides for one color theme id. */
  function applyTheme(id: ColorThemeId): void {
    overrideDisposer?.()
    const theme = COLOR_THEMES.find(t => t.id === id)
    if (theme) {
      overrideDisposer = ctx.theme.overrideTokens('dsh-theme-colorizer', theme.tokens)
    }
  }

  // Read the stored preference and apply it.
  const section = host.getSnapshot()
  let currentTheme: ColorThemeId = DEFAULT_COLOR_THEME
  if (section.value && isColorThemeId(section.value.theme)) {
    currentTheme = section.value.theme
  }
  applyTheme(currentTheme)

  // Re-apply on settings scope changes.
  ctx.effect(() => {
    const unsub = host.subscribe(() => {
      const snap = host.getSnapshot()
      if (snap.value && isColorThemeId(snap.value.theme)) {
        currentTheme = snap.value.theme
        applyTheme(currentTheme)
        bound?.sync(currentTheme)
      }
    })
    return unsub
  }, 'theme-colorizer: scope subscription')

  // Register the General settings row.
  const store = createThemeColorizerStore()
  let bound: BoundActions<typeof store> | undefined
  const injected = (actions: BoundActions<typeof store>): ThemeColorRowInjected => {
    bound = actions
    bound.sync(currentTheme)
    return {
      setColorTheme: (id: ColorThemeId) => {
        currentTheme = id
        applyTheme(id)
        bound?.sync(id)
        void host.set('theme', id)
      },
    }
  }
  ctx.slots.inject('settings.general.item', () => ctx.slots.register({
    name: 'settings.general.item',
    id: 'theme-colorizer',
    order: 20,
    store,
    locale: SETTINGS_NS,
    inject: injected,
  }, ThemeColorRow))
}