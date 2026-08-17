/**
 * Color theme settings shared by the Host schema and the browser scope.
 * The plugin owns one settings namespace (`theme-colorizer`) that stores the
 * selected color theme id; the client half applies the corresponding
 * `--dsw-alias-*` token overrides on top of the active base palette.
 */
import z from '@deepseek-ai/schemastery';
/** Settings namespace owned by this plugin. */
export declare const COLOR_THEME_NAMESPACE = "theme-colorizer";
/** Available color theme ids. */
export declare const COLOR_THEME_IDS: readonly ["ocean-blue", "forest-green", "sunset-orange", "royal-purple", "monochrome"];
/** One color theme id. */
export type ColorThemeId = typeof COLOR_THEME_IDS[number];
/** Default color theme when nothing is stored. */
export declare const DEFAULT_COLOR_THEME: ColorThemeId;
/** Durable color-theme section stored in the user-settings document. */
export interface ColorThemeSettings {
    /** Selected color theme id. */
    theme: ColorThemeId;
}
/** Durable color-theme schema; also the wire envelope the browser scope validates against. */
export declare const ColorThemeSettingsSchema: z<ColorThemeSettings>;
/**
 * Narrow one wire or registry value to a known color theme id.
 * @param value - value crossing the settings or registry boundary.
 * @returns whether the value is a built-in color theme id.
 */
export declare function isColorThemeId(value: unknown): value is ColorThemeId;
//# sourceMappingURL=theme-color-settings.d.ts.map