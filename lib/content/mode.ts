/**
 * Site mode.
 *  - "preview" (default): all content is shown, including unapproved drafts and marked placeholders,
 *    with a visible preview banner. For local development and internal review only.
 *  - "production": only approved content is shown; placeholders, draft labels and internal notes are never rendered.
 *    Run `npm run check:prelaunch` before deploying in this mode.
 *
 * NEXT_PUBLIC_NOINDEX=true keeps a production-mode build out of search engines (e.g. a staging copy on GitHub Pages).
 */
export const siteMode: 'preview' | 'production' =
  process.env.NEXT_PUBLIC_SITE_MODE === 'production' ? 'production' : 'preview';

export const previewMode = siteMode === 'preview';

/** Ask search engines not to index this build (always true in preview mode). */
export const noindexSite = previewMode || process.env.NEXT_PUBLIC_NOINDEX === 'true';
