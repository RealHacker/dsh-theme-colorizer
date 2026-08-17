//#region lib/types/invariant.js
/**
* Package-owned invariant companion for `dsh-theme-colorizer`.
* @module dsh-theme-colorizer/invariant
*/
const PACKAGE_NAME = "dsh-theme-colorizer";
/** Cordis companion plugin name. */
const name = "theme-colorizer-invariant";
/** Service required before the companion can reserve package ownership. */
const inject = ["invariants"];
/**
* No runtime invariant: the settings scope validates and publishes the durable
* color-theme section.
*/
const install = () => {};
/**
* Register this package's invariant companion.
* @param ctx - Cordis context carrying the invariant service.
* @returns the installed registration's disposer after setup succeeds.
*/
const apply = (ctx) => Promise.resolve(ctx.invariants.register(PACKAGE_NAME, install));
//#endregion
export { apply, inject, name };
