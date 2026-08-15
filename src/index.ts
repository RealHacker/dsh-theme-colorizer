/**
 * Host registration for the theme-colorizer plugin: register the durable
 * color-theme settings section so the browser scope can read and write it.
 */

import type { Context } from '@deepseek-ai/cordis'
import { settingsNamespace } from '@deepseek-ai/dsh-settings'
import {
  COLOR_THEME_NAMESPACE, ColorThemeSettingsSchema,
} from './theme-color-settings.ts'

const NAMESPACE = settingsNamespace(COLOR_THEME_NAMESPACE)

/**
 * Register the color-theme settings namespace when the settings service is
 * composed. The browser half binds this namespace through the settings scope
 * transport and persists the user's selection.
 * @param ctx - Host context that may acquire the settings service.
 */
export function apply(ctx: Context): void {
  ctx.inject(['settings'], (settingsCtx) => {
    settingsCtx.settings.register(NAMESPACE, ColorThemeSettingsSchema)
  })
}