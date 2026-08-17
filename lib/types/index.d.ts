/**
 * Host registration for the theme-colorizer plugin: register the durable
 * color-theme settings section so the browser scope can read and write it.
 */
import type { Context } from '@deepseek-ai/cordis';
/**
 * Register the color-theme settings namespace when the settings service is
 * composed. The browser half binds this namespace through the settings scope
 * transport and persists the user's selection.
 * @param ctx - Host context that may acquire the settings service.
 */
export declare function apply(ctx: Context): void;
//# sourceMappingURL=index.d.ts.map