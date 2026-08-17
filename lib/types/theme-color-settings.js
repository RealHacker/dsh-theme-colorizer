/**
 * Color theme settings shared by the Host schema and the browser scope.
 * The plugin owns one settings namespace (`theme-colorizer`) that stores the
 * selected color theme id; the client half applies the corresponding
 * `--dsw-alias-*` token overrides on top of the active base palette.
 */
import z from '@deepseek-ai/schemastery';
/** Settings namespace owned by this plugin. */
export const COLOR_THEME_NAMESPACE = 'theme-colorizer';
/** Available color theme ids. */
export const COLOR_THEME_IDS = [
    'ocean-blue',
    'forest-green',
    'sunset-orange',
    'royal-purple',
    'monochrome',
];
/** Default color theme when nothing is stored. */
export const DEFAULT_COLOR_THEME = 'ocean-blue';
/** Durable color-theme schema; also the wire envelope the browser scope validates against. */
export const ColorThemeSettingsSchema = z.object({
    theme: z.union([...COLOR_THEME_IDS]).default(DEFAULT_COLOR_THEME),
});
/**
 * Narrow one wire or registry value to a known color theme id.
 * @param value - value crossing the settings or registry boundary.
 * @returns whether the value is a built-in color theme id.
 */
export function isColorThemeId(value) {
    return COLOR_THEME_IDS.some(id => id === value);
}
//# sourceMappingURL=theme-color-settings.js.map