/**
 * Theme Colorizer row slot store: a mirror of the currently selected color
 * theme. The plugin's apply-world change listener is the only writer; the row
 * component reads via props.useStore.
 */
import { defineStore } from '@deepseek-ai/dsh-client-runtime/client';
import { DEFAULT_COLOR_THEME } from "../theme-color-settings.js";
/**
 * Declares the Theme Colorizer row state and write surface.
 * @returns the store handle.
 */
export function createThemeColorizerStore() {
    return defineStore({
        init: () => ({ activeTheme: DEFAULT_COLOR_THEME }),
        actions: {
            sync: (d, activeTheme) => {
                d.activeTheme = activeTheme;
            },
        },
    });
}
//# sourceMappingURL=settings-store.js.map