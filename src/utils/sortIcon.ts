export function sortIcon(sortingMode: boolean | null): string {
  if (sortingMode === null) {
    return ''
  } else if (sortingMode) {
    return '⬇'
  } else {
    return '⬆'
  }
}
