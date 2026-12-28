export function nextPage(photos, index, size) {
  const next = (index + 1) * size;
  return next <= photos.length ? index + 1 : null;
}
