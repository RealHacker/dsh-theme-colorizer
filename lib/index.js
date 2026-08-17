import { settingsNamespace } from "@deepseek-ai/dsh-settings";
import z from "@deepseek-ai/schemastery";
//#region lib/types/theme-color-settings.js
/**
* Color theme settings shared by the Host schema and the browser scope.
* The plugin owns one settings namespace (`theme-colorizer`) that stores the
* selected color theme id; the client half applies the corresponding
* `--dsw-alias-*` token overrides on top of the active base palette.
*/
/** Settings namespace owned by this plugin. */
const COLOR_THEME_NAMESPACE = "theme-colorizer";
/** Available color theme ids. */
const COLOR_THEME_IDS = [
	"ocean-blue",
	"forest-green",
	"sunset-orange",
	"royal-purple",
	"monochrome"
];
/** Default color theme when nothing is stored. */
const DEFAULT_COLOR_THEME = "ocean-blue";
/** Durable color-theme schema; also the wire envelope the browser scope validates against. */
const ColorThemeSettingsSchema = z.object({ theme: z.union([...COLOR_THEME_IDS]).default(DEFAULT_COLOR_THEME) });
//#endregion
//#region lib/types/index.js
/**
* Host registration for the theme-colorizer plugin: register the durable
* color-theme settings section so the browser scope can read and write it.
*/
const NAMESPACE = settingsNamespace(COLOR_THEME_NAMESPACE);
/**
* Register the color-theme settings namespace when the settings service is
* composed. The browser half binds this namespace through the settings scope
* transport and persists the user's selection.
* @param ctx - Host context that may acquire the settings service.
*/
function apply(ctx) {
	ctx.inject(["settings"], (settingsCtx) => {
		settingsCtx.settings.register(NAMESPACE, ColorThemeSettingsSchema);
	});
}
//#endregion
export { apply };
