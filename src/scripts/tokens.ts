const root = document.documentElement;

export const token = (name: string) => getComputedStyle(root).getPropertyValue(name).trim();

// The build may write a duration as `.72s` or `720ms`.
export const ms = (name: string) => {
  const raw = token(name);
  return parseFloat(raw) * (raw.endsWith('ms') ? 1 : 1000);
};
