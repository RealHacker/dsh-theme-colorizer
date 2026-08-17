import { ThemeColorRow } from "./ThemeColorRow.js";
import { createThemeColorizerStore } from "./settings-store.js";
import { COLOR_THEMES } from "./color-themes.js";
import { en, zh } from "./locales.js";
import { COLOR_THEME_NAMESPACE, DEFAULT_COLOR_THEME, isColorThemeId, } from "../theme-color-settings.js";
/** Namespace owning this feature's settings-row copy. */
const SETTINGS_NS = 'settings.theme-colorizer';
/** Required services. `theme` is injected so `ctx.theme` is guaranteed by apply time. */
export const inject = ['slots', 'locale', 'connection', 'remote', 'settingsScope', 'theme'];
/**
 * Client plugin body: apply the stored color theme as an override layer and
 * register the feature-owned Color Theme preference row into the General
 * section's item slot.
 * @param ctx - client cordis context.
 */
export function apply(ctx) {
    const host = ctx.settingsScope.bind({ namespace: COLOR_THEME_NAMESPACE });
    ctx.effect(() => ctx.locale.register(SETTINGS_NS, { zh, en }), 'theme-colorizer: settings row dictionaries');
    // Keep the active override layer handle so we can swap it on theme change.
    let overrideDisposer;
    /** Apply the token overrides for one color theme id. */
    function applyTheme(id) {
        overrideDisposer?.();
        const theme = COLOR_THEMES.find(t => t.id === id);
        if (theme) {
            overrideDisposer = ctx.theme.overrideTokens('dsh-theme-colorizer', theme.tokens);
        }
    }
    // Read the stored preference and apply it.
    const section = host.getSnapshot();
    let currentTheme = DEFAULT_COLOR_THEME;
    if (section.value && isColorThemeId(section.value.theme)) {
        currentTheme = section.value.theme;
    }
    applyTheme(currentTheme);
    // Re-apply on settings scope changes.
    ctx.effect(() => {
        const unsub = host.subscribe(() => {
            const snap = host.getSnapshot();
            if (snap.value && isColorThemeId(snap.value.theme)) {
                currentTheme = snap.value.theme;
                applyTheme(currentTheme);
                bound?.sync(currentTheme);
            }
        });
        return unsub;
    }, 'theme-colorizer: scope subscription');
    // Register the General settings row.
    const store = createThemeColorizerStore();
    let bound;
    const injected = (actions) => {
        bound = actions;
        bound.sync(currentTheme);
        return {
            setColorTheme: (id) => {
                currentTheme = id;
                applyTheme(id);
                bound?.sync(id);
                void host.set('theme', id);
            },
        };
    };
    ctx.slots.inject('settings.general.item', () => ctx.slots.register({
        name: 'settings.general.item',
        id: 'theme-colorizer',
        order: 20,
        store,
        locale: SETTINGS_NS,
        inject: injected,
    }, ThemeColorRow));
}
//# sourceMappingURL=index.js.map