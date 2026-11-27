export const isSafeUrl = (urlString) => {
  if (!urlString || typeof urlString !== 'string') return true;
  try {
    const parsed = new URL(urlString.trim());
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch (e) {
    return false;
  }
};
