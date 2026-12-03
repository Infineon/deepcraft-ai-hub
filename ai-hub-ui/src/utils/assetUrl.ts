/**
 * Resolves a path relative to the folder the site is served from.
 * Works on GitHub Pages project URLs (https://<owner>.github.io/<repo>/), custom domains and
 * any sub-folder, unlike `window.location.origin + '/...'` which ignores the /<repo>/ part.
 */
export const assetUrl = (relativePath: string): string =>
  new URL(relativePath.replace(/^\/+/, ''), document.baseURI).href;
