// Compatibility entry for clients that load index.js directly.
const manifestUrl = new URL('./manifest.json', import.meta.url);
const response = await fetch(manifestUrl, { cache: 'no-cache' });
if (!response.ok) throw new Error('Could not load the RPG Tracker manifest.');
const { js } = await response.json();
const entryUrl = new URL(js, manifestUrl);
if (entryUrl.pathname === new URL(import.meta.url).pathname) {
    throw new Error('RPG Tracker loaded an outdated manifest. Refresh the page to load the updated extension.');
}
export default (await import(entryUrl.href)).default;
