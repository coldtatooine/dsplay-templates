// the 9 icons of design/weather-icons (flat SVG, no filter), as text, by name ('clear-day', 'rain'...): our own bundled files, never user content
const FILES = import.meta.glob('../assets/weather/*.svg', { query: '?raw', import: 'default', eager: true });

export default Object.keys(FILES).reduce((all, path) => ({ ...all, [path.replace(/^.*\//, '').replace(/\.svg$/, '')]: FILES[path] }), {});
