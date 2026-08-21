import { ThemeColorRow } from "./ThemeColorRow.js";
import { createThemeColorizerStore } from "./settings-store.js";
import { COLOR_THEMES } from "./color-themes.js";
import { en, zh } from "./locales.js";
import { COLOR_THEME_STORAGE_KEY, DEFAULT_COLOR_THEME, isColorThemeId, } from "../theme-color-settings.js";
/** Namespace owning this feature's settings-row copy. */
const SETTINGS_NS = 'settings.theme-colorizer';
/** Required services. `theme` is injected so `ctx.theme` is guaranteed by apply time. */
export const inject = ['slots', 'locale', 'theme'];
/**
 * Client plugin body: read the stored color theme, apply it as an override
 * layer, and register the feature-owned Color Theme preference row into the
 * General section's item slot.
 * @param ctx - client cordis context.
 */
export function apply(ctx) {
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
    /** Read the stored color theme id, falling back to the default. */
    function readStored() {
        try {
            const raw = localStorage.getItem(COLOR_THEME_STORAGE_KEY);
            if (raw !== null && isColorThemeId(raw))
                return raw;
        }
        catch {
            // Storage unavailable (private mode, sandboxed iframe) — keep the default.
        }
        return DEFAULT_COLOR_THEME;
    }
    /** Persist one color theme id; failures are non-fatal. */
    function persist(id) {
        try {
            localStorage.setItem(COLOR_THEME_STORAGE_KEY, id);
        }
        catch {
            // Storage unavailable — the theme still applies for this session.
        }
    }
    // Read the stored preference and apply it (synchronous — no first-paint race).
    let currentTheme = readStored();
    applyTheme(currentTheme);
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
                persist(id);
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
    // Keep other tabs in sync: the storage event fires only in tabs that did
    // not write the value.
    ctx.effect(() => {
        const onStorage = (event) => {
            if (event.key !== COLOR_THEME_STORAGE_KEY)
                return;
            const next = readStored();
            currentTheme = next;
            applyTheme(next);
            bound?.sync(next);
        };
        window.addEventListener('storage', onStorage);
        return () => { window.removeEventListener('storage', onStorage); };
    }, 'theme-colorizer: cross-tab storage listener');
}
//# sourceMappingURL=index.js.map