/**
 * Package-owned invariant companion for `dsh-theme-colorizer`.
 * @module dsh-theme-colorizer/invariant
 */
const PACKAGE_NAME = 'dsh-theme-colorizer';
/** Cordis companion plugin name. */
export const name = 'theme-colorizer-invariant';
/** Service required before the companion can reserve package ownership. */
export const inject = ['invariants'];
/**
 * No runtime invariant: the settings scope validates and publishes the durable
 * color-theme section.
 */
const install = () => { };
/**
 * Register this package's invariant companion.
 * @param ctx - Cordis context carrying the invariant service.
 * @returns the installed registration's disposer after setup succeeds.
 */
export const apply = (ctx) => Promise.resolve(ctx.invariants.register(PACKAGE_NAME, install));
/* jscpd:ignore-end */ 
//# sourceMappingURL=invariant.js.map