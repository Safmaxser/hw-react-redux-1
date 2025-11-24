export const getHighlightedParts: (
  text: string,
  searchPhrase: string
) => {
  text: string,
  highlight: boolean
}[] = (text, searchPhrase) => {
  if (!searchPhrase) {
    return [{ text, highlight: false }];
  }
  const regex = new RegExp(`(${searchPhrase})`, 'gi');
  const parts = text.split(regex);
  return parts.map(part => ({
    text: part,
    highlight: regex.test(part)
  }));
};
