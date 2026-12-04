export function getInitials(name: string) {
  const words = name.trim().split(/\s+/).filter(Boolean);

  if (words.length === 0) {
    return '';
  }

  const firstChar = (word: string) => Array.from(word)[0];

  if (words.length === 1) {
    return Array.from(words[0]).slice(0, 2).join('').toUpperCase();
  }

  return `${firstChar(words[0])}${firstChar(words[words.length - 1])}`.toUpperCase();
}
