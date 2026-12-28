/** Public address of a page in each language, from its path without locale */
export function pageUrls(site: string, path: string) {
  const clean = path.split(/[?#]/)[0].replace(/\/$/, '')
  return { en: `${site}${clean}`, es: `${site}/es${clean}` }
}
