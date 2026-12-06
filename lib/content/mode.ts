/**
 * Site mode.
 *  - "preview" (default): all content is shown, including unapproved drafts and marked placeholders,
 *    with a visible preview banner. For local development and staging only.
 *  - "production": only approved content is shown and placeholders are hidden.
 *    Run `npm run check:prelaunch` before deploying in this mode.
 */
export const siteMode: 'preview' | 'production' =
  process.env.NEXT_PUBLIC_SITE_MODE === 'production' ? 'production' : 'preview';

export const previewMode = siteMode === 'preview';
