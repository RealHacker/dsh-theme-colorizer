import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/**
 * Color Theme row registered into the General section item slot: a title plus
 * a row of color-theme swatches. Registered by this plugin — the color-theme
 * feature owns its own settings surface.
 */
import clsx from 'clsx';
import { COLOR_THEMES } from "./color-themes.js";
import css from './ThemeColorRow.module.css';
/** Swatch display order and label keys. */
const SWATCHES = COLOR_THEMES.map(theme => ({
    id: theme.id,
    labelKey: `color-theme.${theme.id}`,
    // Derive a representative swatch color from the brand-primary light token.
    cssVar: theme.tokens['--dsw-alias-brand-primary']?.light ?? '#4D6BFE',
}));
/**
 * Render the Color Theme row.
 * @param props - composed slot props.
 * @returns the row element tree.
 */
export function ThemeColorRow({ t, useStore, setColorTheme }) {
    const activeTheme = useStore(s => s.activeTheme);
    return (_jsxs("div", { className: css.group, children: [_jsx("div", { className: css.title, children: t('color-theme.title') }), _jsx("div", { className: css.swatchRow, children: SWATCHES.map(({ id, labelKey, cssVar }) => (_jsxs("button", { type: "button", className: clsx(css.swatch, activeTheme === id && css.selected), "aria-pressed": activeTheme === id, title: t(labelKey), onClick: () => { setColorTheme(id); }, children: [_jsx("span", { className: css.swatchColor, style: { backgroundColor: cssVar } }), _jsx("span", { className: css.swatchLabel, children: t(labelKey) })] }, id))) })] }));
}
//# sourceMappingURL=ThemeColorRow.js.map