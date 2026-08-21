window.__ModuleLoader__.load({
	id: "dsh-theme-colorizer",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		let react_jsx_runtime = require("react/jsx-runtime");
		let _deepseek_ai_dsh_client_runtime_client = require("@deepseek-ai/dsh-client-runtime/client");
		//#region ../../../node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs
		function r(e) {
			var t, f, n = "";
			if ("string" == typeof e || "number" == typeof e) n += e;
			else if ("object" == typeof e) if (Array.isArray(e)) {
				var o = e.length;
				for (t = 0; t < o; t++) e[t] && (f = r(e[t])) && (n && (n += " "), n += f);
			} else for (f in e) e[f] && (n && (n += " "), n += f);
			return n;
		}
		function clsx() {
			for (var e, t, f = 0, n = "", o = arguments.length; f < o; f++) (e = arguments[f]) && (t = r(e)) && (n && (n += " "), n += t);
			return n;
		}
		//#endregion
		//#region lib/types/client/color-themes.js
		/**
		* Color theme definitions: each theme provides `--dsw-alias-*` token overrides
		* for both light and dark palettes. Tokens are applied via
		* `ctx.theme.overrideTokens()` so the user's light/dark/system preference
		* still controls the base palette.
		*/
		/**
		* All color themes registered by this plugin.
		* Each theme overrides the primary `--dsw-alias-*` semantic tokens.
		* Tokens use the same variable names the built-in base stylesheets consume,
		* so the presenter applies them with zero additional wiring.
		*/
		const COLOR_THEMES = [
			{
				id: "ocean-blue",
				tokens: {
					"--dsw-alias-brand-primary": {
						light: "#1a6fb5",
						dark: "#4da6e8"
					},
					"--dsw-alias-bg-base": {
						light: "#f0f5fa",
						dark: "#0d1b2a"
					},
					"--dsw-alias-bg-layer-1": {
						light: "#e3edf5",
						dark: "#132a42"
					},
					"--dsw-alias-bg-layer-2": {
						light: "#d6e4f0",
						dark: "#1a3658"
					},
					"--dsw-alias-bg-overlay": {
						light: "#ffffff",
						dark: "#1b2838"
					},
					"--dsw-alias-border-l1": {
						light: "#c4d8e8",
						dark: "#1e3a5f"
					},
					"--dsw-alias-border-l2": {
						light: "#a8c4db",
						dark: "#2a4a6f"
					},
					"--dsw-alias-label-primary": {
						light: "#0f2b45",
						dark: "#dce8f2"
					},
					"--dsw-alias-label-secondary": {
						light: "#4a6d8c",
						dark: "#8aaccc"
					},
					"--dsw-alias-state-error-primary": {
						light: "#c0392b",
						dark: "#e74c3c"
					},
					"--dsw-alias-state-success-primary": {
						light: "#27ae60",
						dark: "#2ecc71"
					},
					"--dsw-alias-state-warn-primary": {
						light: "#d4a017",
						dark: "#f1c40f"
					},
					"--dsw-specific-sidebar-fill": {
						light: "#dce8f2",
						dark: "#0f1f33"
					}
				}
			},
			{
				id: "forest-green",
				tokens: {
					"--dsw-alias-brand-primary": {
						light: "#2d7d46",
						dark: "#4caf6e"
					},
					"--dsw-alias-bg-base": {
						light: "#f2f7f0",
						dark: "#0f1a10"
					},
					"--dsw-alias-bg-layer-1": {
						light: "#e5f0e2",
						dark: "#162616"
					},
					"--dsw-alias-bg-layer-2": {
						light: "#d8e8d4",
						dark: "#1e331e"
					},
					"--dsw-alias-bg-overlay": {
						light: "#ffffff",
						dark: "#1a2818"
					},
					"--dsw-alias-border-l1": {
						light: "#c4dcc0",
						dark: "#234528"
					},
					"--dsw-alias-border-l2": {
						light: "#a8cfa4",
						dark: "#2f5a34"
					},
					"--dsw-alias-label-primary": {
						light: "#1a3018",
						dark: "#dce8da"
					},
					"--dsw-alias-label-secondary": {
						light: "#4a6e40",
						dark: "#8cb880"
					},
					"--dsw-alias-state-error-primary": {
						light: "#c0392b",
						dark: "#e74c3c"
					},
					"--dsw-alias-state-success-primary": {
						light: "#27ae60",
						dark: "#2ecc71"
					},
					"--dsw-alias-state-warn-primary": {
						light: "#d4a017",
						dark: "#f1c40f"
					},
					"--dsw-specific-sidebar-fill": {
						light: "#dce8d6",
						dark: "#0f1a12"
					}
				}
			},
			{
				id: "sunset-orange",
				tokens: {
					"--dsw-alias-brand-primary": {
						light: "#d4742c",
						dark: "#f0a050"
					},
					"--dsw-alias-bg-base": {
						light: "#fdf6f0",
						dark: "#1f140c"
					},
					"--dsw-alias-bg-layer-1": {
						light: "#fae9dc",
						dark: "#2a1a10"
					},
					"--dsw-alias-bg-layer-2": {
						light: "#f5dcc8",
						dark: "#362214"
					},
					"--dsw-alias-bg-overlay": {
						light: "#ffffff",
						dark: "#281c14"
					},
					"--dsw-alias-border-l1": {
						light: "#e8c8a8",
						dark: "#3e2a1a"
					},
					"--dsw-alias-border-l2": {
						light: "#dbb48c",
						dark: "#503622"
					},
					"--dsw-alias-label-primary": {
						light: "#3d2010",
						dark: "#f0e0d0"
					},
					"--dsw-alias-label-secondary": {
						light: "#8c5e3c",
						dark: "#c8a080"
					},
					"--dsw-alias-state-error-primary": {
						light: "#c0392b",
						dark: "#e74c3c"
					},
					"--dsw-alias-state-success-primary": {
						light: "#27ae60",
						dark: "#2ecc71"
					},
					"--dsw-alias-state-warn-primary": {
						light: "#d4a017",
						dark: "#f1c40f"
					},
					"--dsw-specific-sidebar-fill": {
						light: "#f5e4d4",
						dark: "#1a1008"
					}
				}
			},
			{
				id: "royal-purple",
				tokens: {
					"--dsw-alias-brand-primary": {
						light: "#6b3fa0",
						dark: "#9b6fd4"
					},
					"--dsw-alias-bg-base": {
						light: "#f6f2fa",
						dark: "#15101f"
					},
					"--dsw-alias-bg-layer-1": {
						light: "#ede3f5",
						dark: "#1e162d"
					},
					"--dsw-alias-bg-layer-2": {
						light: "#e0d4f0",
						dark: "#281e3a"
					},
					"--dsw-alias-bg-overlay": {
						light: "#ffffff",
						dark: "#1f1828"
					},
					"--dsw-alias-border-l1": {
						light: "#d0c0e4",
						dark: "#2e2445"
					},
					"--dsw-alias-border-l2": {
						light: "#bca8d8",
						dark: "#3e3058"
					},
					"--dsw-alias-label-primary": {
						light: "#1f1030",
						dark: "#e0d4f0"
					},
					"--dsw-alias-label-secondary": {
						light: "#6a4c8c",
						dark: "#b098c8"
					},
					"--dsw-alias-state-error-primary": {
						light: "#c0392b",
						dark: "#e74c3c"
					},
					"--dsw-alias-state-success-primary": {
						light: "#27ae60",
						dark: "#2ecc71"
					},
					"--dsw-alias-state-warn-primary": {
						light: "#d4a017",
						dark: "#f1c40f"
					},
					"--dsw-specific-sidebar-fill": {
						light: "#e8dcef",
						dark: "#100c18"
					}
				}
			},
			{
				id: "monochrome",
				tokens: {
					"--dsw-alias-brand-primary": {
						light: "#3a3a3a",
						dark: "#a0a0a0"
					},
					"--dsw-alias-bg-base": {
						light: "#f5f5f5",
						dark: "#121212"
					},
					"--dsw-alias-bg-layer-1": {
						light: "#ebebeb",
						dark: "#1a1a1a"
					},
					"--dsw-alias-bg-layer-2": {
						light: "#e0e0e0",
						dark: "#242424"
					},
					"--dsw-alias-bg-overlay": {
						light: "#ffffff",
						dark: "#1e1e1e"
					},
					"--dsw-alias-border-l1": {
						light: "#d0d0d0",
						dark: "#2a2a2a"
					},
					"--dsw-alias-border-l2": {
						light: "#b8b8b8",
						dark: "#383838"
					},
					"--dsw-alias-label-primary": {
						light: "#1a1a1a",
						dark: "#e8e8e8"
					},
					"--dsw-alias-label-secondary": {
						light: "#5c5c5c",
						dark: "#aaaaaa"
					},
					"--dsw-alias-state-error-primary": {
						light: "#c0392b",
						dark: "#e74c3c"
					},
					"--dsw-alias-state-success-primary": {
						light: "#27ae60",
						dark: "#2ecc71"
					},
					"--dsw-alias-state-warn-primary": {
						light: "#d4a017",
						dark: "#f1c40f"
					},
					"--dsw-specific-sidebar-fill": {
						light: "#e8e8e8",
						dark: "#0e0e0e"
					}
				}
			}
		];
		//#endregion
		//#region \0dsh-css:E:\Deepseek\deepseek-harness\packages\client\dsh-theme-colorizer\src\client\ThemeColorRow.module.css.mjs
		const css = ".dRIl2W_group{padding:0}.dRIl2W_title{color:var(--dsw-alias-label-secondary);margin-bottom:10px;font-size:13px;font-weight:500;line-height:20px}.dRIl2W_swatchRow{flex-wrap:wrap;gap:8px;display:flex}.dRIl2W_swatch{border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);cursor:pointer;border-radius:8px;flex-direction:column;align-items:center;gap:6px;min-width:72px;padding:8px 10px;transition:border-color .15s,background-color .15s;display:flex}.dRIl2W_swatch:hover{border-color:var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-2)}.dRIl2W_swatch.dRIl2W_selected{border-color:var(--dsw-alias-brand-primary);background:var(--dsw-alias-bg-layer-2);box-shadow:0 0 0 1px var(--dsw-alias-brand-primary)}.dRIl2W_swatchColor{border:2px solid var(--dsw-alias-border-l1);border-radius:50%;flex-shrink:0;width:28px;height:28px;display:block}.dRIl2W_swatch.dRIl2W_selected .dRIl2W_swatchColor{border-color:var(--dsw-alias-brand-primary)}.dRIl2W_swatchLabel{color:var(--dsw-alias-label-primary);white-space:nowrap;text-align:center;font-size:11px;line-height:16px}";
		const tagId = "dsh-theme-colorizer/ThemeColorRow.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-theme-colorizer";
			tag.dataset.pluginCss = tagId;
			tag.textContent = css;
			document.head.appendChild(tag);
		}
		var ThemeColorRow_module_css_default = {
			"swatchColor": "dRIl2W_swatchColor",
			"group": "dRIl2W_group",
			"swatchRow": "dRIl2W_swatchRow",
			"swatch": "dRIl2W_swatch",
			"swatchLabel": "dRIl2W_swatchLabel",
			"title": "dRIl2W_title",
			"selected": "dRIl2W_selected"
		};
		//#endregion
		//#region lib/types/client/ThemeColorRow.js
		/**
		* Color Theme row registered into the General section item slot: a title plus
		* a row of color-theme swatches. Registered by this plugin — the color-theme
		* feature owns its own settings surface.
		*/
		/** Swatch display order and label keys. */
		const SWATCHES = COLOR_THEMES.map((theme) => ({
			id: theme.id,
			labelKey: `color-theme.${theme.id}`,
			cssVar: theme.tokens["--dsw-alias-brand-primary"]?.light ?? "#4D6BFE"
		}));
		/**
		* Render the Color Theme row.
		* @param props - composed slot props.
		* @returns the row element tree.
		*/
		function ThemeColorRow({ t, useStore, setColorTheme }) {
			const activeTheme = useStore((s) => s.activeTheme);
			return (0, react_jsx_runtime.jsxs)("div", {
				className: ThemeColorRow_module_css_default.group,
				children: [(0, react_jsx_runtime.jsx)("div", {
					className: ThemeColorRow_module_css_default.title,
					children: t("color-theme.title")
				}), (0, react_jsx_runtime.jsx)("div", {
					className: ThemeColorRow_module_css_default.swatchRow,
					children: SWATCHES.map(({ id, labelKey, cssVar }) => (0, react_jsx_runtime.jsxs)("button", {
						type: "button",
						className: clsx(ThemeColorRow_module_css_default.swatch, activeTheme === id && ThemeColorRow_module_css_default.selected),
						"aria-pressed": activeTheme === id,
						title: t(labelKey),
						onClick: () => {
							setColorTheme(id);
						},
						children: [(0, react_jsx_runtime.jsx)("span", {
							className: ThemeColorRow_module_css_default.swatchColor,
							style: { backgroundColor: cssVar }
						}), (0, react_jsx_runtime.jsx)("span", {
							className: ThemeColorRow_module_css_default.swatchLabel,
							children: t(labelKey)
						})]
					}, id))
				})]
			});
		}
		//#endregion
		//#region lib/types/theme-color-settings.js
		/**
		* Color theme settings: constants and type guard shared by the client halves.
		*
		* Persistence is client-side (`localStorage`), not the DSH user-settings
		* document: the Host API gateway only serves settings namespaces on an
		* explicit allowlist (`WEB_SETTINGS_NAMESPACES` in the apiproxy), and
		* plugin-owned exposure is deferred harness work — a write to an unlisted
		* namespace is refused with `settings-not-exposed`. localStorage keeps the
		* plugin fully self-contained and the choice survives page refreshes.
		*/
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
		/** The localStorage key holding the selected color theme id. */
		const COLOR_THEME_STORAGE_KEY = "dsh-theme-colorizer:theme";
		/**
		* Narrow one storage or registry value to a known color theme id.
		* @param value - value read from storage or crossing a boundary.
		* @returns whether the value is a built-in color theme id.
		*/
		function isColorThemeId(value) {
			return COLOR_THEME_IDS.some((id) => id === value);
		}
		//#endregion
		//#region lib/types/client/settings-store.js
		/**
		* Theme Colorizer row slot store: a mirror of the currently selected color
		* theme. The plugin's apply-world change listener is the only writer; the row
		* component reads via props.useStore.
		*/
		/**
		* Declares the Theme Colorizer row state and write surface.
		* @returns the store handle.
		*/
		function createThemeColorizerStore() {
			return (0, _deepseek_ai_dsh_client_runtime_client.defineStore)({
				init: () => ({ activeTheme: DEFAULT_COLOR_THEME }),
				actions: { sync: (d, activeTheme) => {
					d.activeTheme = activeTheme;
				} }
			});
		}
		//#endregion
		//#region lib/types/client/locales.js
		/** `settings.theme-colorizer` namespace dictionaries (the Color Theme row's copy). */
		/** Simplified Chinese dictionary (the key-set source of truth). */
		const zh = {
			"color-theme.title": "配色主题",
			"color-theme.ocean-blue": "深海蓝",
			"color-theme.forest-green": "森林绿",
			"color-theme.sunset-orange": "日落橙",
			"color-theme.royal-purple": "皇家紫",
			"color-theme.monochrome": "极简灰"
		};
		/** English dictionary, checked complete against the zh key set. */
		const en = {
			"color-theme.title": "Color Theme",
			"color-theme.ocean-blue": "Ocean Blue",
			"color-theme.forest-green": "Forest Green",
			"color-theme.sunset-orange": "Sunset Orange",
			"color-theme.royal-purple": "Royal Purple",
			"color-theme.monochrome": "Monochrome"
		};
		//#endregion
		//#region lib/types/client/index.js
		/** Namespace owning this feature's settings-row copy. */
		const SETTINGS_NS = "settings.theme-colorizer";
		/** Required services. `theme` is injected so `ctx.theme` is guaranteed by apply time. */
		const inject = [
			"slots",
			"locale",
			"theme"
		];
		/**
		* Client plugin body: read the stored color theme, apply it as an override
		* layer, and register the feature-owned Color Theme preference row into the
		* General section's item slot.
		* @param ctx - client cordis context.
		*/
		function apply(ctx) {
			ctx.effect(() => ctx.locale.register(SETTINGS_NS, {
				zh,
				en
			}), "theme-colorizer: settings row dictionaries");
			let overrideDisposer;
			/** Apply the token overrides for one color theme id. */
			function applyTheme(id) {
				overrideDisposer?.();
				const theme = COLOR_THEMES.find((t) => t.id === id);
				if (theme) overrideDisposer = ctx.theme.overrideTokens("dsh-theme-colorizer", theme.tokens);
			}
			/** Read the stored color theme id, falling back to the default. */
			function readStored() {
				try {
					const raw = localStorage.getItem(COLOR_THEME_STORAGE_KEY);
					if (raw !== null && isColorThemeId(raw)) return raw;
				} catch {}
				return DEFAULT_COLOR_THEME;
			}
			/** Persist one color theme id; failures are non-fatal. */
			function persist(id) {
				try {
					localStorage.setItem(COLOR_THEME_STORAGE_KEY, id);
				} catch {}
			}
			let currentTheme = readStored();
			applyTheme(currentTheme);
			const store = createThemeColorizerStore();
			let bound;
			const injected = (actions) => {
				bound = actions;
				bound.sync(currentTheme);
				return { setColorTheme: (id) => {
					currentTheme = id;
					applyTheme(id);
					bound?.sync(id);
					persist(id);
				} };
			};
			ctx.slots.inject("settings.general.item", () => ctx.slots.register({
				name: "settings.general.item",
				id: "theme-colorizer",
				order: 20,
				store,
				locale: SETTINGS_NS,
				inject: injected
			}, ThemeColorRow));
			ctx.effect(() => {
				const onStorage = (event) => {
					if (event.key !== "dsh-theme-colorizer:theme") return;
					const next = readStored();
					currentTheme = next;
					applyTheme(next);
					bound?.sync(next);
				};
				window.addEventListener("storage", onStorage);
				return () => {
					window.removeEventListener("storage", onStorage);
				};
			}, "theme-colorizer: cross-tab storage listener");
		}
		//#endregion
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});

//# sourceMappingURL=client.js.map