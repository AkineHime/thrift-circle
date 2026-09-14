import sanitizeHtml from 'sanitize-html';

export function cleanText(value) {
  if (value === null || value === undefined) return value;
  return sanitizeHtml(String(value), { allowedTags: [], allowedAttributes: {} }).trim();
}
