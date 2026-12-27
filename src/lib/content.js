// Edit the files in src/content. A filename becomes its permanent URL.
function entries(files, section) {
  const seen = new Set();
  return Object.entries(files).map(([path, mod]) => {
    const slug = path.split('/').pop().replace(/\.mdx?$/, '');
    if (!/^[a-z0-9-]+$/.test(slug) || seen.has(slug) || !mod.frontmatter.title)
      throw new Error('Check the filename and title in ' + path);
    seen.add(slug);
    return { ...mod.frontmatter, slug, href: '/' + section + '/' + slug + '/', Content: mod.Content };
  }).filter(entry => import.meta.env.MODE === 'review' || !entry.draft);
}

const byYear = (a,b) => b.year - a.year || (a.order ?? 0) - (b.order ?? 0);
export const projects = entries(import.meta.glob('../content/projects/*.{md,mdx}', {eager:true}), 'projects').sort(byYear);
export const misc = entries(import.meta.glob('../content/misc/*.{md,mdx}', {eager:true}), 'misc').sort(byYear);
export const writing = entries(import.meta.glob('../content/blog/*.{md,mdx}', {eager:true}), 'blog')
  .map(item => {
    const date = new Date(item.date).toISOString().slice(0,10);
    if (!['post','note'].includes(item.kind)) throw new Error('Use post or note for ' + item.slug);
    return { ...item, date, year:Number(date.slice(0,4)) };
  }).sort((a,b) => b.date.localeCompare(a.date));
export const years = list => [...new Set(list.map(entry => entry.year))];
export function displayDate(date, long = false) {
  return new Date(date).toLocaleDateString('en-US', {
    day:'numeric', month:long ? 'long' : 'short', year:long ? 'numeric' : undefined, timeZone:'UTC'
  });
}
