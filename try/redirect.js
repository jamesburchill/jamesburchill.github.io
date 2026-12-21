(() => {
  const link = document.getElementById('partner');
  const source = new URLSearchParams(location.search).get('src')?.toLowerCase();
  // Only use destinations explicitly configured on this product's link.
  if (source && /^[a-z0-9-]+$/.test(source)) {
    const destination = link.getAttribute('data-src-' + source);
    if (destination) link.href = destination;
  }
  location.replace(link.href);
})();
