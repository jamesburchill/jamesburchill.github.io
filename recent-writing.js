// Keep the three HTML links intact until the entire replacement is ready.
async function refreshRecentWriting() {
  const links = document.querySelectorAll('#writing .about-copy > p > a');
  if (links.length !== 3) return;

  const response = await fetch('https://vault.jamesburchill.com/feeds/rss.xml', {
    signal: AbortSignal.timeout(8000)
  });
  if (!response.ok) return;

  const feed = new DOMParser().parseFromString(await response.text(), 'application/xml');
  if (feed.querySelector('parsererror')) return;

  const items = feed.querySelectorAll('rss > channel > item');
  const articles = [];
  for (const item of items) {
    const title = item.querySelector(':scope > title')?.textContent.trim();
    const href = item.querySelector(':scope > link')?.textContent.trim();
    if (!title || !href?.startsWith('https://vault.jamesburchill.com/content/')) continue;

    const url = new URL(href);
    if (!/^\/content\/\d{4}\/\d{2}\/[^/]+\/?$/.test(url.pathname)) continue;
    if (articles.some(article => article.path === url.pathname)) continue;
    articles.push({ title, href, path: url.pathname });
    if (articles.length === links.length) break;
  }

  if (articles.length !== links.length) return;
  links.forEach((link, index) => {
    link.textContent = articles[index].title;
    link.href = articles[index].href;
  });
}

refreshRecentWriting().catch(() => {
  // Offline, timed out or unsupported browser. The original links still work.
});
